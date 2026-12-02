# Git Conventions

Repository-specific branch naming and commit message conventions.

## Branch Naming

Format: `<type>/<scope-or-ticket>-<kebab-case-summary>` (lowercase alphanumeric and hyphens only, max 4-5 words).

- Prefixes: `feat/`, `fix/`, `hotfix/`, `refactor/`, `docs/`, `test/`, `chore/`, `ci/`
- Good: `feat/auth-jwt-refresh`, `fix/cart-null-total`
- Bad: `FixBug`, `feature/new_login_page`, `moises/wip`

## Commit Messages

Format: `<type>(<scope>): <subject>` (`scope` optional; append `!` before `:` for breaking changes).

- Language: English only, imperative mood (`add`, `fix`, `remove`), lowercase subject, no trailing period.
- Body: explain what changed and why, not how; separate from subject with one blank line.
- Length caps: enforce 50-char subject and 72-char body wrap via `scripts/validate_commit_msg.py`.
- Good: `feat(auth): add refresh token rotation`
- Good: `fix(api)!: return 422 on invalid payload`
- Bad: `Updated files`, `fix: Fixed the login bug.`, `wip`
