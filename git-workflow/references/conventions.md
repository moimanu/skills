# Git Conventions

Reference for branch naming, Conventional Commits, and message formatting.

## Branch Naming

Format: `<type>/<scope-or-ticket>-<kebab-case-summary>` (lowercase, alphanumeric and hyphens only, max 4-5 words).

- `feat/`: new feature or capability
- `fix/`: bug fix
- `hotfix/`: urgent production fix branched from `main`
- `refactor/`: code restructuring without behavior change
- `docs/`: documentation-only changes
- `test/`: test additions or updates
- `chore/`: maintenance, dependencies, or tooling
- `ci/`: CI/CD pipeline or workflow changes

Examples:

- Good: `feat/auth-jwt-refresh`
- Good: `fix/cart-null-total`
- Bad: `FixBug`, `feature/new_login_page`, `moises/wip`

## Commit Types

Format: `<type>(<scope>): <subject>` (`scope` optional; append `!` before `:` for breaking changes).

- `feat`: new user-facing feature (correlates with MINOR)
- `fix`: bug fix (correlates with PATCH)
- `refactor`: code change that neither fixes a bug nor adds a feature
- `perf`: performance improvement
- `docs`: documentation changes only
- `test`: adding or correcting tests
- `build`: build system or external dependency changes
- `ci`: CI configuration and scripts
- `chore`: routine maintenance not modifying `src` or `test`
- `style`: formatting, whitespace, or semicolons with no logic change
- `revert`: reverts a previous commit

## Message Anatomy

- Subject: English, imperative mood (`add`, `fix`, `remove`, not `added`/`fixes`), lowercase, no trailing period, max 50 chars.
- Body: separated by one blank line; explain what changed and why, not how; wrap lines at 72 chars.
- Footer: `BREAKING CHANGE: <description>` for major API changes; `Closes #<issue>` or `Refs #<issue>` for issue links.

Examples:

- Good: `feat(auth): add refresh token rotation`
- Good: `fix(api)!: return 422 on invalid payload`
- Bad: `Updated files`, `fix: Fixed the login bug.`, `wip`

