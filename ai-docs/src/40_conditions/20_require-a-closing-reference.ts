/**
 * @file ai-docs/src/40_conditions/20_require-a-closing-reference.ts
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

/**
 * @title Requiring a closing reference, with bot authors exempt
 *
 * The house `closing-reference` convention: a pull request passes when its
 * author is a trusted bot or `linksIssue` finds the work item it closes. The
 * exemption reads the author's reserved `[bot]` login, never a label or the
 * title, so a person cannot opt out by naming a branch like Dependabot does.
 */
import { evaluate, type ConditionGroup, type Subject } from '@resnovas/conditions'
import { Effect } from 'effect'

const closingReference: ConditionGroup = {
  requires: 1,
  condition: [
    { type: 'creatorMatches', condition: '/^(dependabot|renovate|github-actions|resnovas-smartcloud)\\[bot\\]$/i' },
    { type: 'linksIssue', condition: true },
  ],
}

const opened = (author: string, body: string): Subject => ({
  kind: 'pullRequest',
  number: 7,
  title: 'chore(deps): bump effect',
  body,
  author,
  open: true,
  locked: false,
  labels: [],
  updatedAt: new Date(0),
  draft: false,
  headBranch: 'dependabot/npm/effect',
})

export const example = Effect.gen(function* () {
  const human = yield* evaluate(closingReference, opened('jane', 'Bumps effect.'))
  const linked = yield* evaluate(closingReference, opened('jane', 'Closes: EVE-330'))
  const dependabot = yield* evaluate(closingReference, opened('dependabot[bot]', 'Bumps effect.'))
  // false, true, true: only a closing reference or a trusted bot author passes.
  return [human.passed, linked.passed, dependabot.passed]
}).pipe(Effect.catchTag('MissingFacet', (error) => Effect.die(error)))
