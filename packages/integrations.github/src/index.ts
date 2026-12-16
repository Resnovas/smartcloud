/**
 * @file packages/integrations.github/src/index.ts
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

export {
  Forbidden,
  fromGraphqlErrors,
  fromStatus,
  NotFound,
  RateLimited,
  Unavailable,
  ValidationFailed,
} from './errors.js'
export type { GitHubError } from './errors.js'
export { isTrustedComment } from './comments.js'
export { autoMergeRefusal, disableAutoMerge, enableAutoMerge, MERGE_METHODS, readAutoMerge } from './auto-merge.js'
export type { AutoMergeState, MergeMethod } from './auto-merge.js'
export { GitHub } from './service.js'
export type {
  AccountType,
  Annotation,
  ArchiveEntry,
  ArchiveLocation,
  BackportRequest,
  BackportResult,
  ChangeProposal,
  CheckRun,
  CheckRunFields,
  ClosedIssueSummary,
  Comment,
  CommitCheck,
  CommitIdentity,
  DirectoryEntry,
  FileChange,
  FileLocation,
  GitCommit,
  GitHubService,
  IssueSummary,
  Label,
  LockReason,
  NewReview,
  ProposalResult,
  PullRequestSummary,
  RefLocation,
  Repository,
  RepositoryCoordinates,
  RepositoryRequest,
} from './service.js'
export { DEFAULT_ARCHIVE_LIMIT } from './archive.js'
export {
  CHECK_RUN_EXTERNAL_ID,
  POLICY_FEEDBACK_CHECK,
  DEFAULT_COMMITTER,
  GitHubLive,
  makeLiveGitHub,
  signOff,
} from './live.js'
export type { LiveOptions } from './live.js'
export { DryRun, DryRunLog, dryRunGitHub } from './dry-run.js'
export { Restricted, restrictedGitHub, SkippedWrites } from './restricted.js'
// The app or access token's service, beside the workflow token's `GitHub`.
export { PrivilegedGitHub } from './service.js'
export {
  githubDuration,
  githubRateLimitRemaining,
  githubRequests,
  githubSpanName,
  githubUsage,
  type GitHubUsage,
} from './telemetry.js'
export type { RecordedWrite } from './dry-run.js'
export { fileKey, GitHubMemory, makeMemoryGitHub, refKey } from './memory.js'
export type { MemoryBackport, MemoryIssue, MemoryProposal, MemoryPullRequest, MemoryState } from './memory.js'
export { reviewAssignmentSnapshot, requestOwnerReviews, previouslyRequestedTeams } from './reviewers.js'
export type { ReviewAssignmentSnapshot } from './reviewers.js'
