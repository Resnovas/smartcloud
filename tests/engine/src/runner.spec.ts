/**
 * @file tests/engine/src/runner.spec.ts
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

import { describe, expect, it } from '@effect/vitest'
import { Effect, Exit, Fiber, Metric, Option, TestClock } from 'effect'
import type { Subject } from '@resnovas/conditions'
import type { SmartcloudConfig } from '@resnovas/config'
import { type Feature, featureDuration, findingsCounter, loadFacets, Report, runFeatures } from '@resnovas/engine'
import { GitHubMemory, makeMemoryGitHub } from '@resnovas/integrations.github'
import { Forbidden, GitHub, PrivilegedGitHub } from '@resnovas/integrations.github'
import { issuePayload, pullRequestPayload } from './fixtures.js'
import { carried, observe, spanNamed } from './observe.js'

const config: SmartcloudConfig = { version: 2 }

const feature = (name: string, overrides: Partial<Feature> = {}): Feature => ({
  name,
  handles: ['pullRequest', 'issue', 'repository'],
  run: () =>
    Report.pipe(
      Effect.flatMap((report) => report.add({ feature: name, rule: `${name}.rule`, level: 'notice', message: 'ran' })),
    ),
  ...overrides,
})

const memory = () =>
  makeMemoryGitHub({
    pulls: new Map([
      [
        7,
        {
          commits: [
            {
              sha: 'a',
              message: 'feat: x',
              authorName: 'Jane',
              authorEmail: 'jane@example.com',
              parents: 1,
              verified: true,
            },
          ],
          files: ['src/a.ts'],
          reviews: [{ author: 'ann', state: 'APPROVED' }],
          requestedReviewers: ['bo'],
          submittedReviews: [],
        },
      ],
    ]),
  })

describe('runFeatures', () => {
  it.effect('runs a privileged feature through the privileged service when the run has one', () =>
    Effect.gen(function* () {
      const inRepository = makeMemoryGitHub()
      const privileged = makeMemoryGitHub()
      const seen: Array<string> = []
      const probe = (name: string, flag: boolean) =>
        feature(name, {
          privileged: flag,
          run: () =>
            Effect.flatMap(GitHub, (github) =>
              Effect.sync(() => seen.push(`${name}:${github === privileged.service ? 'privileged' : 'repository'}`)),
            ),
        })
      const features = [probe('settings', true), probe('labels', false)]
      yield* runFeatures({ config, event: 'schedule', payload: {}, features, concurrency: 1 }).pipe(
        Effect.provideService(GitHub, inRepository.service),
        Effect.provideService(PrivilegedGitHub, privileged.service),
      )
      yield* runFeatures({ config, event: 'schedule', payload: {}, features, concurrency: 1 }).pipe(
        Effect.provideService(GitHub, inRepository.service),
      )
      expect(seen).toStrictEqual([
        'settings:privileged',
        'labels:repository',
        'settings:repository',
        'labels:repository',
      ])
    }),
  )

  it.effect('runs the features that handle the event, in the order given, whatever order they finish in', () =>
    Effect.gen(function* () {
      const slow = feature('slow', {
        run: () => Effect.zipRight(Effect.sleep('2 seconds'), feature('slow').run(undefined as never)),
      })
      const fiber = yield* Effect.fork(
        runFeatures({ config, event: 'pull_request', payload: pullRequestPayload, features: [slow, feature('fast')] }),
      )
      yield* TestClock.adjust('2 seconds')
      const result = yield* Fiber.join(fiber)
      expect(result.ran).toStrictEqual(['slow', 'fast'])
      expect(result.findings.map((finding) => finding.feature)).toStrictEqual(['fast', 'slow'])
      // Each feature's own duration, measured on the clock the run used.
      expect(result.durations).toStrictEqual({ slow: 2000, fast: 0 })
      expect(result.envelope.kind).toBe('pullRequest')
    }).pipe(Effect.provide(GitHubMemory())),
  )

  it.effect('isolates a failing feature: the others still run, and the failure is recorded', () =>
    Effect.gen(function* () {
      // @effect-diagnostics-next-line globalErrorInEffectFailure:off - a plain Error on purpose: any failure must be handled
      const broken = feature('broken', { run: () => Effect.fail(new Error('boom')) })
      const result = yield* runFeatures({
        config,
        event: 'issues',
        payload: issuePayload,
        features: [broken, feature('ok')],
      })
      expect(result.ran).toStrictEqual(['ok'])
      expect(result.failed).toHaveLength(1)
      expect(result.failed[0]).toMatchObject({ feature: 'broken', message: expect.stringContaining('boom') })
      expect(Object.keys(result.durations).sort()).toStrictEqual(['broken', 'ok'])
    }).pipe(Effect.provide(GitHubMemory())),
  )

  it.effect('observes policy completion once without shortening the aggregate wait', () =>
    Effect.gen(function* () {
      const previews: Array<ReadonlyArray<string>> = []
      const gate = feature('aggregate', {
        needsCheckRun: true,
        run: () => Effect.sleep('15 seconds'),
      })
      const fiber = yield* runFeatures({
        config,
        event: 'pull_request',
        payload: pullRequestPayload,
        checkRunId: 1,
        features: [feature('policy'), gate],
        onPolicyComplete: (result) => Effect.sync(() => void previews.push(result.ran)),
      }).pipe(Effect.fork)
      yield* TestClock.adjust('1 second')
      expect(previews).toStrictEqual([['policy']])
      expect(Option.isNone(yield* Fiber.poll(fiber))).toBe(true)
      yield* TestClock.adjust('14 seconds')
      expect((yield* Fiber.join(fiber)).ran).toStrictEqual(['policy', 'aggregate'])
      expect(previews).toHaveLength(1)
    }).pipe(Effect.provide(GitHubMemory())),
  )

  it.effect('finishes the run even if the advisory publisher stalls', () =>
    Effect.gen(function* () {
      const gate = feature('aggregate', { needsCheckRun: true, run: () => Effect.sleep('15 seconds') })
      const fiber = yield* runFeatures({
        config,
        event: 'pull_request',
        payload: pullRequestPayload,
        checkRunId: 1,
        features: [feature('policy'), gate],
        onPolicyComplete: () => Effect.never,
      }).pipe(Effect.fork)
      yield* TestClock.adjust('15 seconds')
      expect(Option.isSome(yield* Fiber.poll(fiber))).toBe(true)
      expect((yield* Fiber.join(fiber)).ran).toStrictEqual(['policy', 'aggregate'])
    }).pipe(Effect.provide(GitHubMemory())),
  )

  it.effect('a facet GitHub cannot serve fails only the features that need it', () =>
    Effect.gen(function* () {
      const { service } = memory()
      const github = {
        ...service,
        listReviews: () => Effect.fail(new Forbidden({ operation: 'listReviews', detail: 'no access' })),
      }
      const seen: Array<unknown> = []
      const needsReviews = feature('reviews', { facets: () => new Set(['reviews', 'files'] as const) })
      const needsFiles = feature('files', {
        facets: () => new Set(['files'] as const),
        run: (context) => Effect.sync(() => void seen.push(context.subject)),
      })
      const result = yield* runFeatures({
        config,
        event: 'pull_request',
        payload: pullRequestPayload,
        features: [needsReviews, needsFiles, feature('plain')],
      }).pipe(Effect.provideService(GitHub, github))
      expect(result.ran).toStrictEqual(['files', 'plain'])
      expect(result.failed).toStrictEqual([
        {
          feature: 'reviews',
          message: expect.stringContaining('could not load reviews: Forbidden: listReviews: forbidden (no access)'),
        },
      ])
      expect(seen[0]).toMatchObject({ files: ['src/a.ts'] })
      expect(seen[0]).not.toHaveProperty('reviews')
    }),
  )

  it.effect('interrupting the run interrupts the features instead of recording them as failed', () =>
    Effect.gen(function* () {
      let cleanedUp = false
      const endless = feature('endless', {
        run: () => Effect.never.pipe(Effect.ensuring(Effect.sync(() => void (cleanedUp = true)))),
      })
      const fiber = yield* Effect.fork(
        runFeatures({ config, event: 'issues', payload: issuePayload, features: [endless] }),
      )
      yield* TestClock.adjust('1 second')
      const exit = yield* Fiber.interrupt(fiber)
      expect(Exit.isInterrupted(exit)).toBe(true)
      expect(cleanedUp).toBe(true)
    }).pipe(Effect.provide(GitHubMemory())),
  )

  it.effect('a feature that interrupts itself stops the run rather than passing as a failure', () =>
    Effect.gen(function* () {
      const quits = feature('quits', { run: () => Effect.interrupt })
      const exit = yield* Effect.exit(
        runFeatures({ config, event: 'issues', payload: issuePayload, features: [quits, feature('ok')] }),
      )
      expect(Exit.isInterrupted(exit)).toBe(true)
    }).pipe(Effect.provide(GitHubMemory())),
  )

  it.effect('skips features for other kinds of event and features the config does not enable, saying why', () =>
    Effect.gen(function* () {
      const result = yield* runFeatures({
        config,
        event: 'schedule',
        payload: {},
        features: [
          feature('pr-only', { handles: ['pullRequest'] }),
          feature('off', { enabled: () => false }),
          feature('on', { enabled: () => true }),
          feature('queue-only', { acceptsEvent: ({ event }) => event === 'merge_group', needsCheckRun: true }),
          feature('schedule-only', { acceptsEvent: ({ event }) => event === 'schedule' }),
        ],
        checkRunRequired: true,
      })
      expect(result.ran).toStrictEqual(['on', 'schedule-only'])
      expect(result.skipped).toStrictEqual([
        { feature: 'pr-only', reason: 'does not handle repository events' },
        { feature: 'off', reason: 'not configured' },
        { feature: 'queue-only', reason: 'does not handle schedule events' },
      ])
      expect(result.findings.map(({ rule }) => rule)).toStrictEqual(['on.rule', 'schedule-only.rule'])
    }).pipe(Effect.provide(GitHubMemory())),
  )

  it.effect('skips a feature turned off from outside the config, whatever it handles, saying why', () =>
    Effect.gen(function* () {
      const result = yield* runFeatures({
        config,
        event: 'schedule',
        payload: {},
        features: [feature('flagged', { handles: ['pullRequest'] }), feature('on')],
        turnedOff: new Map([['flagged', 'turned off by feature flag smartcloud-flagged']]),
      })
      expect(result.ran).toStrictEqual(['on'])
      expect(result.skipped).toStrictEqual([
        { feature: 'flagged', reason: 'turned off by feature flag smartcloud-flagged' },
      ])
    }).pipe(Effect.provide(GitHubMemory())),
  )

  it.effect('runs a feature that needs the job check run only when given one, and hands it the id', () =>
    Effect.gen(function* () {
      const seen: Array<number | undefined> = []
      const waits = feature('waits', {
        needsCheckRun: true,
        run: (context) => Effect.sync(() => void seen.push(context.checkRunId)),
      })
      const without = yield* runFeatures({ config, event: 'schedule', payload: {}, features: [waits, feature('on')] })
      expect(without.ran).toStrictEqual(['on'])
      expect(without.skipped).toStrictEqual([{ feature: 'waits', reason: 'runs only in a job that passes checkRunId' }])
      expect(without.findings.filter((finding) => finding.rule.endsWith('check-run-missing'))).toStrictEqual([])
      const required = yield* runFeatures({
        config,
        event: 'schedule',
        payload: {},
        features: [waits],
        checkRunRequired: true,
      })
      expect(required.findings.map((finding) => [finding.rule, finding.level])).toStrictEqual([
        ['waits.check-run-missing', 'error'],
      ])
      const given = yield* runFeatures({ config, event: 'schedule', payload: {}, features: [waits], checkRunId: 42 })
      expect(given.ran).toStrictEqual(['waits'])
      expect(seen).toStrictEqual([42])
    }).pipe(Effect.provide(GitHubMemory())),
  )

  it.effect('loads only the facets the features ask for, and hands features the loaded subject', () =>
    Effect.gen(function* () {
      const seen: Array<unknown> = []
      const needsFiles = feature('files', {
        facets: () => new Set(['files', 'commits'] as const),
        run: (context) => Effect.sync(() => void seen.push(context.subject)),
      })
      yield* runFeatures({ config, event: 'pull_request', payload: pullRequestPayload, features: [needsFiles] })
      expect(seen[0]).toMatchObject({ files: ['src/a.ts'], commits: [{ sha: 'a' }] })
      expect(seen[0]).not.toHaveProperty('reviews')
    }).pipe(Effect.provideService(GitHub, memory().service)),
  )

  it.effect('shares related facet reads across features and orders reviewer snapshots', () =>
    Effect.gen(function* () {
      const { service, state } = memory()
      const seen: Array<Subject | undefined> = []
      const from = (name: string, facets: NonNullable<Feature['facets']>) =>
        feature(name, { facets, run: (context) => Effect.sync(() => void seen.push(context.subject)) })
      const result = yield* runFeatures({
        config,
        event: 'pull_request',
        payload: pullRequestPayload,
        features: [
          from('files', () => new Set(['files', 'pendingReviewers'])),
          from('changed', () => new Set(['changedFiles', 'requestedReviewers'])),
          from('reviews', () => new Set(['reviews'])),
        ],
      }).pipe(Effect.provideService(GitHub, service))
      expect(result.ran).toStrictEqual(['files', 'changed', 'reviews'])
      expect(state.calls.filter((call) => call === 'listFiles' || call === 'listChangedFiles')).toStrictEqual([
        'listChangedFiles',
      ])
      expect(state.calls.filter((call) => call === 'listRequestedReviewers' || call === 'listReviews')).toStrictEqual([
        'listRequestedReviewers',
        'listReviews',
      ])
      expect(seen).toHaveLength(3)
      for (const subject of seen)
        expect(subject).toMatchObject({
          files: ['src/a.ts'],
          changedFiles: [{ path: 'src/a.ts' }],
          requestedReviewers: ['bo'],
          pendingReviewers: 1,
          reviews: [{ author: 'ann' }],
        })
    }),
  )

  it.effect('keeps paths and submitted reviews available when the related reads fail', () =>
    Effect.gen(function* () {
      const { service } = memory()
      const github = {
        ...service,
        listChangedFiles: () => Effect.fail(new Forbidden({ operation: 'listChangedFiles', detail: 'no access' })),
        listRequestedReviewers: () =>
          Effect.fail(new Forbidden({ operation: 'listRequestedReviewers', detail: 'no access' })),
      }
      const result = yield* runFeatures({
        config,
        event: 'pull_request',
        payload: pullRequestPayload,
        features: [
          feature('all', { facets: () => new Set(['changedFiles', 'pendingReviewers', 'requestedReviewers']) }),
          feature('independent', { facets: () => new Set(['files', 'reviews']) }),
        ],
      }).pipe(Effect.provideService(GitHub, github))
      expect(result.ran).toStrictEqual(['independent'])
      expect(result.failed).toHaveLength(1)
      expect(result.failed[0]?.message).toEqual(expect.stringContaining('could not load changedFiles'))
      expect(result.failed[0]?.message).toEqual(expect.stringContaining('could not load pendingReviewers'))
      expect(result.failed[0]?.message).toEqual(expect.stringContaining('could not load requestedReviewers'))
    }),
  )

  it.effect('an unsupported event is a notice and runs nothing', () =>
    Effect.gen(function* () {
      const result = yield* runFeatures({ config, event: 'release', payload: {}, features: [feature('any')] })
      expect(result.ran).toStrictEqual([])
      expect(result.durations).toStrictEqual({})
      expect(result.findings).toStrictEqual([
        {
          feature: 'engine',
          rule: 'unsupported-event',
          level: 'notice',
          message: 'smartcloud does not act on release events',
        },
      ])
    }).pipe(Effect.provide(GitHubMemory())),
  )

  it.effect('records changes as well as findings', () =>
    Effect.gen(function* () {
      const changer = feature('changer', {
        run: () =>
          Report.pipe(
            Effect.flatMap((report) => report.change({ feature: 'changer', description: 'added label bug' })),
          ),
      })
      const result = yield* runFeatures({ config, event: 'issues', payload: issuePayload, features: [changer] })
      expect(result.changes).toStrictEqual([{ feature: 'changer', description: 'added label bug' }])
    }).pipe(Effect.provide(GitHubMemory())),
  )
})

describe('loadFacets', () => {
  it.effect('loads every facet concurrently onto a pull request', () =>
    Effect.gen(function* () {
      const { service } = memory()
      const subject = yield* loadFacets(
        {
          kind: 'pullRequest',
          number: 7,
          title: 't',
          body: '',
          author: 'a',
          open: true,
          locked: false,
          labels: [],
          updatedAt: new Date(0),
        },
        new Set([
          'files',
          'changedFiles',
          'reviews',
          'pendingReviewers',
          'requestedReviewers',
          'commits',
          'mergeable',
          'checks',
          'codeowners',
          'comments',
          'reactions',
        ] as const),
      ).pipe(Effect.provideService(GitHub, service))
      expect(subject).toMatchObject({
        files: ['src/a.ts'],
        changedFiles: [{ path: 'src/a.ts', status: 'modified', binary: false }],
        reviews: [{ author: 'ann' }],
        pendingReviewers: 1,
        requestedReviewers: ['bo'],
        commits: [{ sha: 'a' }],
        mergeable: 'MERGEABLE',
        checks: [],
        codeowners: '',
        comments: [],
        reactions: { '+1': 0, eyes: 0 },
      })
    }),
  )

  it.effect('loads only comments and reactions onto an issue', () =>
    Effect.gen(function* () {
      const { service, state } = memory()
      const comment = { id: 1, body: 'me too', author: 'sam', bot: false }
      const reactions = { '+1': 4, '-1': 0, laugh: 0, hooray: 0, confused: 0, heart: 1, rocket: 0, eyes: 0 }
      state.issues.set(3, { labels: [], comments: [comment], open: true, reactions })
      const issue = {
        kind: 'issue' as const,
        number: 3,
        title: 't',
        body: '',
        author: 'a',
        open: true,
        locked: false,
        labels: [],
        updatedAt: new Date(0),
      }
      const subject = yield* loadFacets(issue, new Set(['files', 'comments', 'reactions'] as const)).pipe(
        Effect.provideService(GitHub, service),
      )
      expect(subject.files).toBeUndefined()
      expect(subject.comments).toStrictEqual([comment])
      expect(subject.reactions).toStrictEqual(reactions)
    }),
  )

  it.effect('does not read a facet the subject already carries', () =>
    Effect.gen(function* () {
      const { service } = memory()
      const github = { ...service, getReactions: () => Effect.die('reactions were read again') }
      const reactions = { '+1': 2, '-1': 0, laugh: 0, hooray: 0, confused: 0, heart: 0, rocket: 0, eyes: 0 }
      const issue = {
        kind: 'issue' as const,
        number: 3,
        title: 't',
        body: '',
        author: 'a',
        open: true,
        locked: false,
        labels: [],
        updatedAt: new Date(0),
        reactions,
      }
      expect(
        yield* loadFacets(issue, new Set(['reactions'] as const)).pipe(Effect.provideService(GitHub, github)),
      ).toBe(issue)
    }),
  )

  it.effect("reads the first CODEOWNERS file GitHub would, on the pull request's base branch", () =>
    Effect.gen(function* () {
      const { service, state } = memory()
      state.files.set('Resnovas/example/CODEOWNERS@main', '* @org/core')
      state.files.set('Resnovas/example/docs/CODEOWNERS@main', '* @org/docs')
      state.files.set('Resnovas/example/.github/CODEOWNERS@', '* @org/default')
      const pr = {
        kind: 'pullRequest' as const,
        number: 7,
        title: 't',
        body: '',
        author: 'a',
        open: true,
        locked: false,
        labels: [],
        updatedAt: new Date(0),
      }
      const load = (subject: Subject) =>
        Effect.map(loadFacets(subject, new Set(['codeowners'] as const)), (loaded) => loaded.codeowners).pipe(
          Effect.provideService(GitHub, service),
        )
      expect(yield* load({ ...pr, baseBranch: 'main' })).toBe('* @org/core')
      // A sweep's listing has no base branch, so the default branch is read.
      expect(yield* load(pr)).toBe('* @org/default')
    }),
  )

  it.effect('fails the CODEOWNERS facet on an error other than a missing file', () =>
    Effect.gen(function* () {
      const { service } = memory()
      const github = {
        ...service,
        getFile: () => Effect.fail(new Forbidden({ operation: 'getFile', detail: 'no access' })),
      }
      const pr = {
        kind: 'pullRequest' as const,
        number: 7,
        title: 't',
        body: '',
        author: 'a',
        open: true,
        locked: false,
        labels: [],
        updatedAt: new Date(0),
      }
      const exit = yield* Effect.exit(
        loadFacets(pr, new Set(['codeowners'] as const)).pipe(Effect.provideService(GitHub, github)),
      )
      expect(exit._tag).toBe('Failure')
    }),
  )

  it.effect('leaves issues and empty requests alone', () =>
    Effect.gen(function* () {
      const issue = {
        kind: 'issue' as const,
        number: 3,
        title: 't',
        body: '',
        author: 'a',
        open: true,
        locked: false,
        labels: [],
        updatedAt: new Date(0),
      }
      expect(yield* loadFacets(issue, new Set(['files'] as const))).toBe(issue)
      const pr = { ...issue, kind: 'pullRequest' as const }
      expect(yield* loadFacets(pr, new Set())).toBe(pr)
    }).pipe(Effect.provide(GitHubMemory())),
  )
})

const findings = (level: string, feature: string) =>
  Effect.map(
    Metric.value(Metric.tagged(Metric.tagged(findingsCounter, 'level', level), 'feature', feature)),
    (state) => state.count,
  )

const durations = (feature: string, outcome: string) =>
  Effect.map(
    Metric.value(Metric.tagged(Metric.tagged(featureDuration, 'feature', feature), 'outcome', outcome)),
    (state) => state.count,
  )

const noting: Feature = {
  name: 'noting',
  handles: ['pullRequest'],
  run: () =>
    Effect.flatMap(Report, (report) =>
      Effect.zipRight(
        report.add({
          feature: 'noting',
          rule: 'noting.rule',
          level: 'warning',
          message: 'jane broke "feat(labels): sync labels"',
        }),
        report.change({ feature: 'noting', description: 'labelled #7' }),
      ),
    ),
}
// @effect-diagnostics-next-line globalErrorInEffectFailure:off - a plain Error on purpose: any failure must be handled
const broken: Feature = {
  name: 'broken',
  handles: ['pullRequest'],
  run: () => Effect.fail(new Error('boom in Resnovas/example')),
}
const issuesOnly: Feature = { name: 'issues-only', handles: ['issue'], run: () => Effect.void }

describe('engine telemetry', () => {
  it.effect('traces the run and each feature, with outcomes and counts only', () =>
    Effect.gen(function* () {
      const warningsBefore = yield* findings('warning', 'noting')
      const successBefore = yield* durations('noting', 'success')
      const failureBefore = yield* durations('broken', 'failure')
      const observed = yield* observe(
        runFeatures({
          config,
          event: 'pull_request',
          payload: pullRequestPayload,
          features: [noting, broken, issuesOnly],
        }),
      )

      const run = spanNamed(observed, 'smartcloud.engine.runFeatures')
      expect(Object.fromEntries(run.attributes)).toMatchObject({
        github_event: 'pull_request',
        'event.kind': 'pullRequest',
        ran: 1,
        skipped: 1,
        failed: 1,
        findings: 1,
      })
      const ok = spanNamed(observed, 'smartcloud.feature.noting')
      expect(Object.fromEntries(ok.attributes)).toMatchObject({
        feature: 'noting',
        'event.kind': 'pullRequest',
        outcome: 'success',
        findings: 1,
        changes: 1,
      })
      expect(Option.map(ok.parent, (parent) => parent.spanId)).toStrictEqual(Option.some(run.spanId))
      expect(spanNamed(observed, 'smartcloud.feature.broken').attributes.get('outcome')).toBe('failure')

      expect(yield* findings('warning', 'noting')).toBe(warningsBefore + 1)
      expect(yield* durations('noting', 'success')).toBe(successBefore + 1)
      expect(yield* durations('broken', 'failure')).toBe(failureBefore + 1)

      expect(observed.logs).toContainEqual({
        message: 'noting: finding noting.rule',
        level: 'DEBUG',
        annotations: expect.objectContaining({
          feature: 'noting',
          rule: 'noting.rule',
          level: 'warning',
          github_event: 'pull_request',
        }),
      })
      expect(observed.logs).toContainEqual(
        expect.objectContaining({
          message: 'noting: success in 0 ms, 1 finding(s), 1 change(s)',
          level: 'INFO',
          annotations: expect.objectContaining({ feature: 'noting' }),
        }),
      )
      expect(observed.logs).toContainEqual(
        expect.objectContaining({
          message: 'broken: failure in 0 ms, 0 finding(s), 0 change(s)',
          level: 'WARN',
          annotations: expect.objectContaining({ feature: 'broken', outcome: 'failure' }),
        }),
      )
      expect(observed.logs).toContainEqual(
        expect.objectContaining({
          message: 'issues-only: skipped, does not handle pullRequest events',
          level: 'DEBUG',
        }),
      )
      expect(observed.logs).toContainEqual(
        expect.objectContaining({ message: 'engine: 1 ran, 1 skipped, 1 failed, 1 finding(s)', level: 'INFO' }),
      )

      // Messages, titles, logins and failure reasons stay out of spans and logs.
      for (const value of carried(observed)) {
        for (const secret of ['jane', 'feat(labels)', 'Resnovas', 'boom', 'labelled #7'])
          expect(value).not.toContain(secret)
      }
    }).pipe(Effect.provide(GitHubMemory())),
  )

  it.effect('traces loading facets with the facets asked for', () =>
    Effect.gen(function* () {
      const memory = makeMemoryGitHub({
        pulls: new Map([
          [7, { commits: [], files: ['src/a.ts'], reviews: [], requestedReviewers: [], submittedReviews: [] }],
        ]),
      })
      const subject: Subject = {
        kind: 'pullRequest',
        number: 7,
        title: 't',
        body: '',
        author: 'jane',
        open: true,
        locked: false,
        labels: [],
        updatedAt: new Date(0),
      }
      const observed = yield* observe(loadFacets(subject, new Set(['files'] as const))).pipe(
        Effect.provideService(GitHub, memory.service),
      )
      expect(observed.value).toMatchObject({ files: ['src/a.ts'] })
      expect(Object.fromEntries(spanNamed(observed, 'smartcloud.engine.loadFacets').attributes)).toStrictEqual({
        'subject.kind': 'pullRequest',
        facets: ['files'],
      })
    }),
  )
})

describe('loadFacets, shared reads', () => {
  it.effect('returns a standalone read failure without waiting on another facet', () =>
    Effect.gen(function* () {
      const { service } = memory()
      const github = {
        ...service,
        listFiles: () => Effect.fail(new Forbidden({ operation: 'listFiles', detail: 'no access' })),
        listReviews: () => Effect.never,
      }
      const subject: Subject = {
        kind: 'pullRequest',
        number: 7,
        title: 't',
        body: '',
        author: 'a',
        open: true,
        locked: false,
        labels: [],
        updatedAt: new Date(0),
      }
      const fiber = yield* loadFacets(subject, new Set(['files', 'reviews'])).pipe(
        Effect.provideService(GitHub, github),
        Effect.exit,
        Effect.fork,
      )
      yield* TestClock.adjust('1 second')
      expect(Option.isSome(yield* Fiber.poll(fiber))).toBe(true)
      expect(Exit.isFailure(yield* Fiber.join(fiber))).toBe(true)
    }),
  )

  it.effect('reads the requested reviewers once, before the reviews', () =>
    Effect.gen(function* () {
      const { service } = memory()
      const calls: Array<string> = []
      const record =
        <A, E>(name: string, read: (number: number) => Effect.Effect<A, E>) =>
        (number: number) =>
          Effect.zipRight(
            Effect.sync(() => calls.push(name)),
            read(number),
          )
      const recorded = {
        ...service,
        listReviews: record('reviews', service.listReviews),
        countRequestedReviewers: record('count', service.countRequestedReviewers),
        listRequestedReviewers: record('requested', service.listRequestedReviewers),
      }
      const subject = yield* loadFacets(
        {
          kind: 'pullRequest',
          number: 7,
          title: 't',
          body: '',
          author: 'a',
          open: true,
          locked: false,
          labels: [],
          updatedAt: new Date(0),
        },
        new Set(['reviews', 'pendingReviewers', 'requestedReviewers'] as const),
      ).pipe(Effect.provideService(GitHub, recorded))
      expect(subject).toMatchObject({ reviews: [{ author: 'ann' }], pendingReviewers: 1, requestedReviewers: ['bo'] })
      expect(calls).toStrictEqual(['requested', 'reviews'])
    }),
  )

  it.effect('lists the files once for both the paths and the changed files', () =>
    Effect.gen(function* () {
      const { service } = memory()
      const calls: Array<string> = []
      const recorded = {
        ...service,
        listFiles: (number: number) =>
          Effect.zipRight(
            Effect.sync(() => calls.push('files')),
            service.listFiles(number),
          ),
        listChangedFiles: (number: number) =>
          Effect.zipRight(
            Effect.sync(() => calls.push('changed')),
            service.listChangedFiles(number),
          ),
      }
      const subject = yield* loadFacets(
        {
          kind: 'pullRequest',
          number: 7,
          title: 't',
          body: '',
          author: 'a',
          open: true,
          locked: false,
          labels: [],
          updatedAt: new Date(0),
        },
        new Set(['files', 'changedFiles'] as const),
      ).pipe(Effect.provideService(GitHub, recorded))
      expect(subject).toMatchObject({
        files: ['src/a.ts'],
        changedFiles: [{ path: 'src/a.ts', status: 'modified', binary: false }],
      })
      expect(calls).toStrictEqual(['changed'])
    }),
  )
})
