/**
 * @file packages/engine/src/runner.ts
 *
 * Copyright 2026 Jonathan Stevens trading as Resnovas. All rights reserved.
 * Licensed under the Fair Core License, Version 1.0, MIT Future License
 * (FCL-1.0-MIT); see LICENSE. You may not move, change, disable or circumvent
 * the licence key functionality, or modify any part of the software that the
 * licence key protects.
 *
 * Contributions are made under the Developer Certificate of Origin (DCO.md) and
 * the Contributing Guidelines (CONTRIBUTING.md), subject to the Code of Conduct
 * (CODE_OF_CONDUCT.md) and the Cooperation Commitment (COOPERATION_COMMITMENT.md).
 *
 * DELETING THIS NOTICE AUTOMATICALLY VOIDS YOUR LICENSE.
 */

import type { Facet, Subject } from '@resnovas/conditions'
import type { SmartcloudConfig } from '@resnovas/config'
import { GitHub, type GitHubError, type GitHubService, PrivilegedGitHub } from '@resnovas/integrations.github'
import {
  Cause,
  type Context,
  Deferred,
  Duration,
  Effect,
  Exit,
  Fiber,
  LogLevel,
  Metric,
  MetricBoundaries,
  Option,
  Ref,
} from 'effect'
import {
  type CommentEnvelope,
  decodeEvent,
  type Envelope,
  type EventDecodeError,
  type IssueEnvelope,
  type PullRequestEnvelope,
  type RepositoryEnvelope,
} from './events.js'
import { makeReport, Report, type ReportSnapshot } from './report.js'

/** The events a feature can act on. */
export type SupportedEnvelope = PullRequestEnvelope | IssueEnvelope | CommentEnvelope | RepositoryEnvelope
/** The kinds of event a feature can declare it handles. */
export type EnvelopeKind = SupportedEnvelope['kind']

/** What a feature is given to act on. */
export interface FeatureContext {
  readonly config: SmartcloudConfig
  readonly envelope: SupportedEnvelope
  /** The pull request or issue, with every facet the run's features asked for that could be loaded. */
  readonly subject?: Subject
  /** The check run of the Actions job running smartcloud, when the workflow passes it, so features reading a commit's checks can leave it out. */
  readonly checkRunId?: number
}

/**
 * A unit of smartcloud behaviour, such as labels or conventions.
 *
 * @remarks
 * A feature declares the events it handles and the facets its conditions
 * need, then records what it finds and changes through {@link Report}. It
 * must never throw: failures are typed errors, and the runner isolates them.
 */
export interface Feature {
  readonly name: string
  readonly handles: ReadonlyArray<EnvelopeKind>
  /** Narrows handled kinds to specific events or actions, before the check-run requirement is evaluated. Defaults to accepting every handled event. */
  readonly acceptsEvent?: (envelope: SupportedEnvelope) => boolean
  /** Whether the config asks for this feature at all. Defaults to always. */
  readonly enabled?: (config: SmartcloudConfig) => boolean
  /**
   * Runs only when the run was given the check run of the Actions job
   * running smartcloud, as a feature that waits on a commit's other checks
   * must be; skipped otherwise, such as in a CLI dry run.
   */
  readonly needsCheckRun?: boolean
  /**
   * Acts through the privileged GitHub service (`PrivilegedGitHub`) when the
   * run provides one, rather than the workflow token's: for features that
   * change settings, push workflow files or open pull requests that must
   * start other workflows. Without one it acts through `GitHub` as usual.
   */
  readonly privileged?: boolean
  /** Facets the feature needs loaded on the subject. */
  readonly facets?: (config: SmartcloudConfig) => ReadonlySet<Facet>
  readonly run: (context: FeatureContext) => Effect.Effect<void, unknown, GitHub | Report>
}

/** The outcome of a run. */
export interface RunResult extends ReportSnapshot {
  readonly envelope: Envelope
  readonly ran: ReadonlyArray<string>
  readonly skipped: ReadonlyArray<{ readonly feature: string; readonly reason: string }>
  readonly failed: ReadonlyArray<{ readonly feature: string; readonly message: string }>
  /** How long each feature that ran or failed took, in milliseconds. */
  readonly durations: Readonly<Record<string, number>>
  /** What a restricted run left out of the config, as `ResolvedConfig.skipped` lists it; absent when nothing was. */
  readonly configSkipped?: ReadonlyArray<string>
}

/**
 * How long each feature takes, in milliseconds, tagged by `feature` and
 * `outcome` (`success` or `failure`).
 *
 * @example
 * ```ts
 * import { featureDuration } from '@resnovas/engine'
 * import { Effect, Metric } from 'effect'
 *
 * const runs = Effect.map(Metric.value(Metric.tagged(featureDuration, 'feature', 'labels')), (state) => state.count)
 * ```
 */
export const featureDuration = Metric.histogram(
  'smartcloud.feature.duration_ms',
  MetricBoundaries.exponential({ start: 10, factor: 2, count: 12 }),
  'How long each smartcloud feature takes, in milliseconds, by feature and outcome',
)

// GitHub reads the first CODEOWNERS file it finds in these places.
const CODEOWNERS = ['.github/CODEOWNERS', 'CODEOWNERS', 'docs/CODEOWNERS']

// The CODEOWNERS file on the pull request's base branch (the default branch
// when a sweep's listing does not say), or an empty string when there is none.
const readCodeowners = (github: GitHubService, ref: string | undefined): Effect.Effect<string, GitHubError> =>
  Effect.reduce(CODEOWNERS, undefined as string | undefined, (found, path) =>
    found === undefined
      ? github
          .getFile({ ...github.coordinates, path, ...(ref === undefined ? {} : { ref }) })
          .pipe(Effect.catchTag('NotFound', () => Effect.succeed(undefined)))
      : Effect.succeed(found),
  ).pipe(Effect.map((text) => text ?? ''))

// The facets an issue has; the others only exist on pull requests.
const ISSUE_FACETS: ReadonlySet<Facet> = new Set(['comments', 'reactions'])

type FacetLoad = {
  readonly facet: Facet
  readonly result: Exit.Exit<Partial<Subject>, GitHubError>
}

// Stage each distinct read once. Keep its exit so an unavailable input
// only blocks the features that need it.
const loadFacetResults = <E>(
  subject: Subject,
  facets: ReadonlySet<Facet>,
  capture: <A>(read: Effect.Effect<A, GitHubError>) => Effect.Effect<Exit.Exit<A, GitHubError>, E>,
  concurrency: number | 'unbounded',
) =>
  Effect.gen(function* () {
    const wanted = [...facets].filter(
      (facet) => subject[facet] === undefined && (subject.kind === 'pullRequest' || ISSUE_FACETS.has(facet)),
    )
    if (wanted.length === 0) return []
    const github = yield* GitHub
    const number = subject.number
    const part = <A>(facet: Facet, result: Exit.Exit<A, GitHubError>): FacetLoad => ({
      facet,
      result: Exit.map(result, (value) => ({ [facet]: value })),
    })
    const load = <A>(facet: Facet, read: (number: number) => Effect.Effect<A, GitHubError>) =>
      wanted.includes(facet) ? Effect.map(capture(read(number)), (result) => [part(facet, result)]) : Effect.succeed([])

    const parts = yield* Effect.all(
      [
        Effect.gen(function* () {
          const changed = yield* load('changedFiles', github.listChangedFiles)
          const result = changed[0]?.result
          const paths = yield* load('files', (number) => {
            const shared = result !== undefined && Exit.isSuccess(result) ? result.value.changedFiles : undefined
            return shared === undefined ? github.listFiles(number) : Effect.succeed(shared.map((file) => file.path))
          })
          return [...changed, ...paths]
        }),
        // A submitted review removes a requested reviewer. Take the
        // requested snapshot first so a reviewer cannot fall between reads.
        Effect.gen(function* () {
          const requested = yield* Effect.cached(github.listRequestedReviewers(number))
          const pending = yield* load('pendingReviewers', () => Effect.map(requested, (logins) => logins.length))
          const listed = yield* load('requestedReviewers', () => requested)
          const reviews = yield* load('reviews', github.listReviews)
          return [...pending, ...listed, ...reviews]
        }),
        load('commits', github.listCommits),
        load('mergeable', github.getMergeable),
        load('checks', github.listChecks),
        load('codeowners', () => readCodeowners(github, subject.baseBranch)),
        load('comments', github.listComments),
        load('reactions', github.getReactions),
      ],
      { concurrency },
    )
    return parts.flat()
  }).pipe(
    Effect.withSpan('smartcloud.engine.loadFacets', {
      captureStackTrace: false,
      attributes: { 'subject.kind': subject.kind, facets: [...facets] },
    }),
  )

/**
 * Loads the facets a run needs onto a subject, concurrently.
 *
 * @remarks
 * An issue gets only `comments` and `reactions`; every other facet is a pull
 * request's. A facet the subject already carries, such as reactions from the
 * event payload, is not read again.
 *
 * Traced as `smartcloud.engine.loadFacets`, with the subject's kind and the
 * facets asked for.
 *
 * @example
 * ```ts
 * import type { Subject } from '@resnovas/conditions'
 * import { loadFacets } from '@resnovas/engine'
 *
 * declare const pullRequest: Subject
 * const withFiles = loadFacets(pullRequest, new Set(['files', 'reviews'] as const))
 * ```
 *
 * @param subject - The issue or pull request.
 * @param facets - The facets to load.
 * @returns The subject with those facets filled in.
 */
export const loadFacets = (subject: Subject, facets: ReadonlySet<Facet>): Effect.Effect<Subject, GitHubError, GitHub> =>
  Effect.gen(function* () {
    const loads = yield* loadFacetResults(subject, facets, (read) => Effect.map(read, Exit.succeed), 'unbounded')
    const parts = yield* Effect.forEach(loads, ({ result }) => result)
    return parts.length === 0 ? subject : Object.assign({}, subject, ...parts)
  })

type Outcome = { readonly feature: string; readonly failure: string | undefined; readonly duration: number }

// One span per feature, with its duration recorded and its outcome logged.
// Failure reasons can quote repository names, so only the outcome is recorded.
const instrument = <R>(
  feature: Feature,
  kind: EnvelopeKind,
  report: Context.Tag.Service<Report>,
  attempt: Effect.Effect<Omit<Outcome, 'duration'>, never, R>,
): Effect.Effect<Outcome, never, R> =>
  attempt.pipe(
    Effect.timed,
    Effect.tap(([elapsed, outcome]) =>
      Effect.gen(function* () {
        const result = outcome.failure === undefined ? 'success' : 'failure'
        const milliseconds = Math.round(Duration.toMillis(elapsed))
        const { findings, changes } = yield* report.snapshot
        const found = findings.filter((finding) => finding.feature === feature.name).length
        const changed = changes.filter((change) => change.feature === feature.name).length
        yield* Effect.annotateCurrentSpan({ outcome: result, findings: found, changes: changed })
        yield* Metric.update(
          Metric.tagged(Metric.tagged(featureDuration, 'feature', feature.name), 'outcome', result),
          milliseconds,
        )
        yield* Effect.logWithLevel(
          result === 'success' ? LogLevel.Info : LogLevel.Warning,
          `${feature.name}: ${result} in ${milliseconds} ms, ${found} finding(s), ${changed} change(s)`,
        ).pipe(Effect.annotateLogs({ outcome: result, findings: found, changes: changed, duration_ms: milliseconds }))
      }),
    ),
    Effect.map(([elapsed, outcome]) => ({ ...outcome, duration: Math.round(Duration.toMillis(elapsed)) })),
    Effect.annotateLogs({ feature: feature.name }),
    Effect.withSpan(`smartcloud.feature.${feature.name}`, {
      captureStackTrace: false,
      attributes: { feature: feature.name, 'event.kind': kind },
    }),
  )

/**
 * Runs every applicable feature against one GitHub event.
 *
 * @remarks
 * Features that are not turned off, handle the event's kind, are enabled by the config and,
 * when they need it, were given the job's check run, run
 * with bounded concurrency, each isolated: one feature failing is recorded
 * and does not stop the others. Related facets share reads. A facet GitHub
 * cannot serve fails only the features that need it, which are
 * recorded as failed without running. Interrupting the run interrupts the
 * features rather than recording them as failed. A feature marked `privileged` acts
 * through the `PrivilegedGitHub` service when one is provided; every other
 * feature, and every facet, uses `GitHub`. Results are listed in the order the
 * features were given, whatever order they finished in. An unsupported
 * event is a clean no-op with a notice.
 *
 * The run is traced as `smartcloud.engine.runFeatures` and each feature as
 * `smartcloud.feature.<name>`, with its duration in
 * {@link featureDuration}. Spans and logs carry only feature names, the
 * event, counts and outcomes, never what the event is about.
 *
 * @example
 * ```ts
 * import { type Feature, runFeatures } from '@resnovas/engine'
 * import { Effect } from 'effect'
 *
 * declare const features: ReadonlyArray<Feature>
 * const errors = runFeatures({ config: { version: 2 }, event: 'schedule', payload: {}, features }).pipe(
 *   Effect.map((result) => result.findings.filter((finding) => finding.level === 'error')),
 * )
 * ```
 *
 * @param options - The config, the event and the features to run.
 * @returns What ran, what was skipped and why, what failed, and the report.
 */
export const runFeatures = (options: {
  readonly config: SmartcloudConfig
  readonly event: string
  readonly payload: unknown
  readonly features: ReadonlyArray<Feature>
  readonly concurrency?: number
  /** Features switched off from outside the config, such as by a feature flag, and why. */
  readonly turnedOff?: ReadonlyMap<string, string>
  /** The check run of the Actions job running smartcloud, passed on to the features. */
  readonly checkRunId?: number | undefined
  /**
   * Whether a feature that needs the job's check run fails the run without
   * one, as in an Actions job whose workflow does not pass it, rather than
   * being skipped, as in a CLI dry run.
   */
  readonly checkRunRequired?: boolean | undefined
  /** Observes policy outcomes once while an aggregate is running. It cannot decide the aggregate result. */
  readonly onPolicyComplete?: ((result: RunResult) => Effect.Effect<void, never, GitHub>) | undefined
}): Effect.Effect<RunResult, EventDecodeError, GitHub> =>
  Effect.gen(function* () {
    const envelope = yield* decodeEvent(options.event, options.payload)
    yield* Effect.annotateCurrentSpan('event.kind', envelope.kind)
    const report = yield* makeReport
    if (envelope.kind === 'unsupported') {
      yield* report.add({ feature: 'engine', rule: 'unsupported-event', level: 'notice', message: envelope.reason })
      return { envelope, ran: [], skipped: [], failed: [], durations: {}, ...(yield* report.snapshot) }
    }

    const skipped: Array<{ feature: string; reason: string }> = []
    const missingCheckRun: Array<string> = []
    const applicable = options.features.filter((feature) => {
      const turnedOff = options.turnedOff?.get(feature.name)
      if (turnedOff !== undefined) {
        skipped.push({ feature: feature.name, reason: turnedOff })
        return false
      }
      if (!feature.handles.includes(envelope.kind)) {
        skipped.push({ feature: feature.name, reason: `does not handle ${envelope.kind} events` })
        return false
      }
      if (feature.acceptsEvent !== undefined && !feature.acceptsEvent(envelope)) {
        skipped.push({ feature: feature.name, reason: `does not handle ${envelope.event} events` })
        return false
      }
      if (feature.enabled !== undefined && !feature.enabled(options.config)) {
        skipped.push({ feature: feature.name, reason: 'not configured' })
        return false
      }
      if (feature.needsCheckRun === true && options.checkRunId === undefined) {
        skipped.push({ feature: feature.name, reason: 'runs only in a job that passes checkRunId' })
        if (options.checkRunRequired === true) missingCheckRun.push(feature.name)
        return false
      }
      return true
    })
    // A configured feature the workflow cannot run fails closed, so its check never passes unchecked.
    for (const feature of missingCheckRun) {
      yield* report.add({
        feature,
        rule: `${feature}.check-run-missing`,
        level: 'error',
        message: `${feature} is configured but the workflow does not pass checkRunId: \${{ job.check_run_id }}, so it could not run. Update the workflow.`,
      })
    }
    for (const skip of skipped)
      yield* Effect.logDebug(`${skip.feature}: skipped, ${skip.reason}`).pipe(
        Effect.annotateLogs({ feature: skip.feature }),
      )

    const needs = (feature: Feature) => feature.facets?.(options.config) ?? new Set<Facet>()
    const facets = [...new Set(applicable.flatMap((feature) => [...needs(feature)]))]
    const base = envelope.kind === 'repository' ? undefined : envelope.subject
    const loads = base === undefined ? [] : yield* loadFacetResults(base, new Set(facets), Effect.exit, 4)
    const unavailable = new Map<Facet, string>()
    const loaded: Array<Partial<Subject>> = []
    for (const { facet, result } of loads) {
      if (Exit.isSuccess(result)) loaded.push(result.value)
      else unavailable.set(facet, Cause.pretty(result.cause))
    }
    const subject = base === undefined ? undefined : Object.assign({}, base, ...loaded)
    const privileged = yield* Effect.serviceOption(PrivilegedGitHub)
    const runFeature = (feature: Feature): Effect.Effect<void, unknown, GitHub | Report> =>
      feature.privileged === true && Option.isSome(privileged)
        ? Effect.provideService(feature.run(context), GitHub, privileged.value)
        : feature.run(context)
    const context: FeatureContext = {
      config: options.config,
      envelope,
      ...(subject === undefined ? {} : { subject }),
      ...(options.checkRunId === undefined ? {} : { checkRunId: options.checkRunId }),
    }

    const policy = options.onPolicyComplete
    const policyFeatures = applicable.filter((feature) => feature.needsCheckRun !== true)
    const policyNames = new Set(policyFeatures.map(({ name }) => name))
    const progress =
      policy === undefined || policyNames.size === 0 || !applicable.some((feature) => feature.needsCheckRun === true)
        ? undefined
        : yield* Effect.all({
            outcomes: Ref.make<ReadonlyArray<Outcome>>([]),
            ready: Deferred.make<ReadonlyArray<Outcome>>(),
          })
    const describe = (outcomes: ReadonlyArray<Outcome>) => ({
      ran: outcomes.filter(({ failure }) => failure === undefined).map(({ feature }) => feature),
      failed: outcomes.flatMap(({ feature, failure }) =>
        failure === undefined ? [] : [{ feature, message: failure }],
      ),
      durations: Object.fromEntries(outcomes.map(({ feature, duration }) => [feature, duration])),
    })
    // The observer uses no feature worker and cannot move the aggregate's first look.
    const observer =
      policy === undefined || progress === undefined
        ? undefined
        : yield* Effect.fork(
            Effect.gen(function* () {
              const outcomes = yield* progress.ready
              const snapshot = yield* report.snapshot
              yield* policy({
                envelope,
                skipped: [],
                ...describe(outcomes),
                findings: snapshot.findings.filter(({ feature }) => policyNames.has(feature)),
                changes: snapshot.changes.filter(({ feature }) => policyNames.has(feature)),
                facts: snapshot.facts.filter(({ feature }) => policyNames.has(feature)),
              })
            }),
          )

    const outcomes = yield* Effect.forEach(
      applicable,
      (feature) => {
        const missing = [...needs(feature)].flatMap((facet) => {
          const reason = unavailable.get(facet)
          return reason === undefined ? [] : [`could not load ${facet}: ${reason}`]
        })
        // Effect.exit would turn an interruption into an ordinary failure, so
        // only failures and defects are caught; interrupting the run stops it.
        const attempt: Effect.Effect<Omit<Outcome, 'duration'>, never, GitHub> = missing.length > 0
          ? Effect.succeed({ feature: feature.name, failure: missing.join('\n') })
          : runFeature(feature).pipe(
              Effect.provideService(Report, report),
              Effect.as({ feature: feature.name, failure: undefined }),
              Effect.catchAllCause((cause) =>
                Cause.isInterruptedOnly(cause)
                  ? Effect.interrupt
                  : Effect.succeed({ feature: feature.name, failure: Cause.pretty(cause) }),
              ),
            )
        const observed = instrument(feature, envelope.kind, report, attempt)
        if (progress === undefined || feature.needsCheckRun === true) return observed
        return observed.pipe(
          Effect.tap((outcome) =>
            Ref.updateAndGet(progress.outcomes, (existing) => [...existing, outcome]).pipe(
              Effect.flatMap((completed) =>
                completed.length === policyFeatures.length ? Deferred.succeed(progress.ready, completed) : Effect.void,
              ),
            ),
          ),
        )
      },
      { concurrency: options.concurrency ?? 4 },
    )
    // The advisory write cannot delay the final report when the gate is done.
    if (observer !== undefined) yield* Fiber.interrupt(observer)
    const { ran, failed, durations } = describe(outcomes)
    const snapshot = yield* report.snapshot
    const counts = {
      ran: ran.length,
      skipped: skipped.length,
      failed: failed.length,
      findings: snapshot.findings.length,
    }
    yield* Effect.annotateCurrentSpan(counts)
    yield* Effect.logInfo(
      `engine: ${counts.ran} ran, ${counts.skipped} skipped, ${counts.failed} failed, ${counts.findings} finding(s)`,
    ).pipe(Effect.annotateLogs(counts))
    return { envelope, ran, skipped, failed, durations, ...snapshot }
  }).pipe(
    Effect.annotateLogs({ github_event: options.event }),
    Effect.withSpan('smartcloud.engine.runFeatures', {
      captureStackTrace: false,
      attributes: { github_event: options.event },
    }),
  )
