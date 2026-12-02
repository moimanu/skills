---
name: git-conventions
description: Stages atomic change sets, crafts Conventional Commits in English, names branches, and synthesizes pull requests from repository diffs with Git safety guardrails. Use when committing changes, splitting mixed diffs, creating branches, drafting pull requests, or running Git operations.
---

# Git Conventions

## Scope

Execute only the Git operation requested by the user; never impose branching workflows, merge or rebase strategies, or unprompted remote sync and push sequences.

## Definitions

- Allowed types: `feat`, `fix`, `refactor`, `perf`, `docs`, `test`, `build`, `ci`, `chore`, `style`, `revert`
- Commit and PR title pattern: `<type>(<scope>): <summary>` (`scope` optional; append `!` before `:` for breaking changes)
- Branch pattern: `<type>/<kebab-case-summary>` or `<type>/<ticket>-<kebab-case-summary>` (lowercase alphanumeric and hyphens only, <= 5 words)

## Workflow

1. Inspect state and repo conventions: run `git status --short`, `git diff`, `git diff --cached`, and `git log -n 5 --oneline` to inventory pending changes, infer established `<scope>` names from history, and detect untracked secrets or build artifacts.
2. Route and execute the requested operation:
   - Staging and committing: split unrelated changes (e.g., `refactor` vs `feat`, tooling vs behavior) into separate atomic commits; stage explicit paths via `git add <path>` (or patch hunks when mixed inside one file) and draft the commit message strictly from `git diff --cached`.
   - Branch naming: pick the primary `<type>` matching the work intent and format the name per `## Definitions`.
   - Pull request drafting: inspect `git log <base>..HEAD` and `git diff <base>...HEAD` to synthesize the full branch delta rather than only the tip commit, format the title per `## Definitions`, and summarize motivation, key changes, and verification.
3. Verify index hygiene and post-state: confirm staged paths exclude `.env`, keys, tokens, credentials, and build outputs before committing, and check `git status --short` afterward to verify expected working-tree state.

## Rules

- Subject phrasing: write commit and PR subjects in English using lowercase imperative mood (`add`, `fix`, `remove`), <= 8 words (~50 chars), with no trailing period.
- Body and footers: omit the commit body for self-explanatory diffs; when rationale is non-obvious, leave one blank line after the subject to explain what changed and why (not how), and declare breaking details in a `BREAKING CHANGE: <description>` footer.
- Command safety: never run blind `git add .` or `git add -A`; never pass `--no-verify` unless explicitly requested by the user; never run destructive history rewrites (`git push --force`, `git reset --hard`) on shared branches (`main`, `master`, `develop`); use `--force-with-lease` when asked to force-push an owned feature branch.

## Examples

- Commit: Good: `feat(auth): add refresh token rotation`, `fix(api)!: reject malformed webhook payloads` -> Bad: `Updated files`, `fix: Fixed login bug.`, `wip`
- Branch: Good: `feat/jwt-refresh-rotation`, `fix/142-cart-null-total` -> Bad: `FixBug`, `feature/new_login_page`, `hotfix/urgent`
