<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Connect a Player client

Quickshell and GUI clients read shared daemon state. Direct Source login or mpv
control would create competing state. Keep UI themes and rendering in the client;
send playback and queue decisions to Core.

## Connect and obtain initial state

Use `$XDG_RUNTIME_DIR/dfmpd/control.sock`. Keep ordinary calls separate from the
subscription connection. Go clients can use SDK `control.Call` and `control.Watch`.
Other languages must collect complete newline-delimited frames, enforce 64 KiB
and validate response IDs.

Check `daemon.info`, then send `player.subscribe` on a dedicated connection.
The acknowledgement is followed by an initial snapshot and ordered updates on
the same path. A separate state read followed by subscription is not a gap-free history.

## Send operations

Use `player.toggle` for play/pause. A client-side read-then-pause/resume decision
can race another client. Guard seeks with the displayed snapshot's `boot_id` and
`generation`; do not replay a rejected old-track seek against the new track.
Use queue revisions for editing. See [API examples](../reference/client-api).

## Handle disconnections and late results

Disable controls while disconnected. Reconnect with bounded backoff and resync
from the initial snapshot. Disconnection does not mean playback stopped, and
reconnection must not replay Play. Separate read retries from mutation replay.

Compare metadata/artwork/lyrics results with the requested subject and currently
displayed track. Client request generations help reject stale results.
Lyrics cue ranges use UTF-8 bytes, not QML/JavaScript string indices.

## Validate the UI

Test stale seeks, subscription reconnects, slow consumers, duplicate queue entries
and edits between pages. Unknown duration and missing artwork must remain
representable without substituting zero or another track's image.
The [Quickshell handoff](https://github.com/dfmpd/dfmpd/blob/main/docs/quickshell-client.md)
contains detailed acceptance cases; consult the [audit](../maintenance/audit)
for older deferred-feature statements superseded by its appendices.
