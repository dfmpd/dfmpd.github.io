<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Validate changes

Test the changed responsibility first, then its process boundaries.
A passing HTTP fixture or temporary socket test is different from audible output.

## Normal checks

Run in each Go module:

```sh
GOWORK=off go test ./...
GOWORK=off go test -race ./...
GOWORK=off go vet ./...
GOWORK=off go build ./...
git diff --check
```

Missing external tools may cause skips. Record them as skips, not confirmed media
compatibility. To verify published SDK dependencies, repeat in a temporary module
copy with no sibling SDK directory.

## External Playback integration

Build a separate plugin and pass its path explicitly to Core's tests. These tests
need mpv and FFmpeg and use null audio:

```sh
GOWORK=off go -C MPV build -o /tmp/dfmpd-playback-test ./cmd/dfmpd-playback-mpv
cd Core
GOWORK=off DFMPD_TEST_PLAYBACK_PLUGIN=/tmp/dfmpd-playback-test   go test -race ./cmd/dfmpd ./internal/playback/plugin   -run 'TestDaemonLifecycle|TestRealFLACQueue|TestRealMPVFailureRecovery' -count=1 -v
```

Check that Core and queue survive crashes/stalls and owned processes are collected.

## Real Navidrome and desktop acceptance

[Development E2E helpers](https://github.com/dfmpd/dfmpd/tree/main/contrib/development)
read an explicitly authorized test account from a shared-root 0600 `.env`.
Do not distribute it or use it for normal registration; use the
[account wizard](../../users/how-to/accounts) instead.

```sh
python3 Core/contrib/development/navidrome-e2e.py --race --managed-player --file-metadata
python3 Core/contrib/development/setup-e2e.py
```

Audio defaults to null. Opt into `--audio` or wallpaper output only when those
side effects are acceptable. E2E success does not establish normal login, keyring
unlock, subjective listening or Discord activity.

## Website checks

In Website, run `npm run docs:build` and `reuse --no-multiprocessing lint`.
After Mermaid changes, also check rendering and locale switching in
`npm run docs:dev`: production builds do not expose every development-mode
CommonJS interop failure.
