<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# CLI reference

`dfmpc` connects to an existing daemon. Use systemd or another process supervisor
to manage the daemon. Put global flags before the command.

```sh
dfmpc --lang en status
dfmpc --json queue list
dfmpc --socket /absolute/private/control.sock state
```

| Command | Meaning |
| --- | --- |
| `play [FILE\|URL]` | Start/resume the selection, or play the specified input |
| `pause` / `resume` / `stop` | Pause / resume a pause / stop |
| `toggle` | Atomic play/pause decision in Core |
| `seek SECONDS` | Seek to a nonnegative absolute position in seconds |
| `volume PERCENT` | Set volume from 0 to 100% |
| `next` / `previous` | Navigate while preserving the playback mode |
| `queue [list]` | List entries; default 20, maximum 100 per page |
| `queue add FILE` / `queue add INSTANCE ITEM_ID` | Append local or Source media |
| `queue play [ENTRY_ID]` | Play the entry, or restart from the first entry when omitted |
| `queue remove ENTRY_ID` / `queue clear` | Remove entries without stopping the current track |
| `queue move ENTRY_ID [BEFORE_ID]` | Move before another entry; omit the target to move to the end |
| `repeat off\|track\|queue` / `shuffle on\|off` | Configure playback order |
| `search [INSTANCE] QUERY` | Search tracks; default 20, maximum 50 per page |
| `albums` / `artists` / `playlists` | List collections; accept an optional instance and pagination |
| `state` / `status` / `watch` | Current-item state / Playback observations / continuous updates |
| `metadata` / `lyrics` / `artwork` / `chapters` | Read current-track information |
| `chapter NUMBER` | Seek to a one-based chapter number |
| `sources` / `instances` / `players` | Source / connector / managed Player health |
| `setup` / `setup status` | Interactive registration / saved configuration |
| `use INSTANCE` / `reload` | Select the runtime default / reload connectors |
| `doctor` | Diagnose connection and health |

See [library tasks](../how-to/library) for albums and playlists.
`dfmpc COMMAND --help` shows all options without contacting a daemon.

## Human output and JSON

Normal output uses tables and labeled fields. Pipes do not change the format.
Use `--json` for scripts; `--json watch` emits one snapshot per line.
Errors go to stderr with a nonzero exit status. Human text is not a stable parsing API.

## Timeouts and pagination

The client budget is 15 seconds for ordinary calls, 35 seconds for reload or
collection expansion, and 65 seconds for setup. Mutations are not retried automatically.

A response may contain fewer entries than requested to fit the frame budget.
Use the returned `next_offset`, not the number of items, for the next page.
