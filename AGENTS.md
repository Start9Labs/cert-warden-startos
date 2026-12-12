# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Don't move the password reset onto Cert Warden's API.** Its `changepassword`
  endpoint needs the password being replaced, so a reset has to write the bcrypt
  hash into `appdata.db` itself, as text, the way the app's own password change
  writes it.
- **Don't add TLS inside the container to enable API-key downloads.** Upstream's
  `config.example.yaml` says they are off over plain HTTP, but the download routes
  are registered unconditionally.
