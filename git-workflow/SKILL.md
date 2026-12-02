---
name: git-workflow
description: Enforces GitHub Flow branching, Conventional Commits in English, linear history via rebase, and repository safety guardrails. Use when creating branches, staging changes, writing commit messages, pulling, pushing, rebasing, or preparing pull requests.
---

# Git Workflow

Enforce GitHub Flow, Conventional Commits, and linear history hygiene.

## Scope

Apply to all Git operations: branching, staging, committing, syncing (`pull`/`push`), rebasing, and PR preparation.

## Workflow

1. Inspect state: run `git status` and `git diff` to verify working tree state and modified files.
2. Ensure branch: switch to or create a named branch off updated `main`; never commit directly to `main` or `master` unless explicitly instructed.
3. Stage selectively: stage intended files only; inspect untracked files and exclude secrets (`.env`, keys, tokens) and build artifacts.
4. Commit atomically: group one logical change per commit using Conventional Commits in English (`type(scope): imperative summary`).
5. Sync linearly: run `git pull --rebase origin <branch>` before pushing; resolve conflicts per commit and continue with `git rebase --continue`.
6. Push and verify: run `git push -u origin <branch>` (or `git push --force-with-lease` only after local rebase on own branch) and confirm clean `git status`.

## Rules

- Follow GitHub Flow: keep `main` deployable, use short-lived branches, and merge via PR.
- Never run `git push --force` on shared branches (`main`, `master`, `develop`) or branches with collaborators.
- Never pass `--no-verify` to bypass hooks unless explicitly requested by the user.
- Never run `git add -A` or `git add .` without first verifying `git status` shows no secrets or unrelated files.
- Never amend or rebase commits already pushed to a shared branch.
- Load [conventions.md](references/conventions.md) for branch prefixes, commit types, message anatomy, and examples.

