<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Client API reference

This is local Unix-socket DFMPD API version 1, separate from plugin stdio RPC and
mpv JSON IPC. See [client implementation](../how-to/clients) for the workflow.

## Framing and requests

The restricted JSON-RPC 2.0 profile uses one UTF-8 object per newline-delimited
frame. Limit: 64 KiB including LF, 16 connections, named/object parameters.
Batches are rejected in full. IDs correlate replies; they do not deduplicate
operations. Ordinary ID-less notifications get no reply; send setup as requests.

Each line below is an independent request:

```json
{"jsonrpc":"2.0","id":"info-1","method":"daemon.info","params":{}}
{"jsonrpc":"2.0","id":"state-1","method":"player.state","params":{}}
{"jsonrpc":"2.0","id":"queue-1","method":"queue.list","params":{"offset":0,"limit":20}}
```

## Method groups

| Group | Purpose |
| --- | --- |
| `player.start` / `player.toggle` | Start/resume selection / atomic PlayPause |
| `playback.pause` / `resume` / `stop` | Pause, resume a pause, stop |
| `player.seek_relative` / `player.set_position` | Relative/absolute seconds; optional state guards |
| `playback.volume` | `percent` from 0 to 100 |
| `queue.*` | Add/list/edit/configure/play queue entries |
| `source.list` / `connector.list` | Sources / all connectors and capabilities |
| `source.search` / `browse` / `children` / `import` | Discovery, hierarchy and single-URI references |
| `media.metadata` / `artwork` / `lyrics` / `chapters` | Current or explicitly scoped information |
| `setup.status` / `describe` / `add` | Saved state, forms and new registrations |
| `credentials.status` / `write` / `delete` | Credential administration; no read method |
| `player.instances` / `player.restart` | Managed Player health / explicit restart |
| `daemon.reload` / `source.select` | Reload connectors / select shared discovery default |

Legacy `playback.play {location}` and `playback.status` remain available.
New current-track clients should use `player.*` and information APIs.

## Snapshots and subscriptions

`player.state` returns boot ID, revision, generation, state, outcome, controls and
observation time. Unknown optional positions, durations and current items are
omitted, not replaced with zero. `session_active` tracks session lifetime rather
than selection. Information and Source registry revisions are separate from playback generation.

```json
{"jsonrpc":"2.0","id":"watch-1","method":"player.subscribe","params":{}}
```

The `{subscribed:true}` acknowledgement is followed by `player.changed`
notifications containing the initial snapshot and updates. Do not multiplex
ordinary calls on this connection. The subscription buffer holds 16 entries;
slow readers are disconnected. There is no notification-history replay.

Guard seeks using values from the displayed snapshot:

```json
{"jsonrpc":"2.0","id":"seek-1","method":"player.set_position","params":{"seconds":42,"boot_id":"ACTUAL_BOOT_ID","generation":123}}
```

## Queue revisions

An identity is `{source_id,item_id}`. Each occurrence has a separate `entry_id`.
Capacity is 1024; pages default to 20 and allow at most 100.
`expected_revision` rejects stale mutations before execution and detects changes
between listing pages.

`queue.add_collection {subject,expected_revision?}` validates an album/playlist
before adding its tracks. Addition and playback are separate; a play failure
does not roll back an added collection. Removing the current entry does not stop
it. An uncertain attempted entry cannot be removed.

## Errors and budgets

Use standard JSON-RPC codes and `error.data.kind`, not message matching. Handle
unknown kinds safely. Timeout/disconnection does not prove nonexecution; do not
replay mutations automatically.

Client budgets are 15 seconds normally, 35 for reload/collection expansion and
65 for setup. Subscription startup is bounded to 5 seconds; the caller controls
its later lifetime. Same-user socket clients are trusted. This is not a remote
or per-client authorization interface.

For parameter details, see the [Player](https://github.com/dfmpd/dfmpd/blob/main/docs/player-api.md),
[Queue](https://github.com/dfmpd/dfmpd/blob/main/docs/queue.md) and
[Setup](https://github.com/dfmpd/dfmpd/blob/main/docs/setup-flow.md) contracts.
