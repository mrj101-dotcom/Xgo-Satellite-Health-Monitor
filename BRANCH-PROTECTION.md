# Branch Protection — Xgo Satellite Health Monitor

Recommended settings for the main branch, to be applied by moelzy if this
project is ever published to a hosted repository. This local preview has
not been published.

- Require a pull request before merging (no direct pushes to main).
- Require at least one approval, from moelzy as code owner.
- Dismiss stale approvals when new commits are pushed.
- Require the local test suite (`node test.js`) to pass before merging.
- Block force pushes and branch deletion on main.
- moelzy merges all pull requests himself.
- Contributors ask first before starting any work (see `CONTRIBUTING.md`).
