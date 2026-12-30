<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Configuration reference

Use [installation](../../users/how-to/install) for a first setup and
[account registration](../../users/how-to/accounts) for accounts.
This page describes file roles, limits and activation behavior.

## Files and paths

| Item | Default or rule |
| --- | --- |
| Bootstrap | `$XDG_CONFIG_HOME/dfmpd/boot.toml`, falling back to `$HOME/.config/dfmpd/boot.toml` |
| Client socket | `$XDG_RUNTIME_DIR/dfmpd/control.sock` |
| Persistent queue | `$XDG_STATE_HOME/dfmpd/queue.json`, falling back to `$HOME/.local/state/dfmpd/queue.json` |
| Boot references | Relative to the boot file |
| Registered executable/settings | Relative to the registry file |
| CLI executable override | Relative to the caller's working directory |

Nonempty XDG paths must be absolute. Arguments are literal arrays: no shell,
environment or tilde expansion, and no guessing which arguments are paths.

Only bootstrap is fixed TOML. The selected ConfigLang parses other files;
extensions do not choose a parser. The first-party parser supports TOML.
Each configuration file, request and response is limited to 64 KiB.

## Registration and activation

Implementations own kind, executable, expected name and required category
versions. Instances own an implementation reference, arguments, settings and credential references.

| Setting | Meaning / bound |
| --- | --- |
| `[playback] instance` | One selected Playback instance |
| `connectors` | Up to 16 active connector IDs; do not include built-in `local` |
| `players` | Up to 8 Player processes owned by Core |
| `source_instance` | Persisted default Source, separate from runtime `use` |
| `metadata_providers` | Ordered supplemental providers; at most 8 |
| `allow_unavailable_connectors` | Retain unavailable configured accounts at startup; default false |
| `[queue] persist` | Persist identities, selection and modes; default false unless configured |
| `[queue] state_file` | Explicit state file, optionally relative to daemon configuration |

Registration does not start a process. Categories of one connector instance
share a session. Playback and Player settings transfer is not supported in the
current contract; use literal instance arguments.

## yt-dlp, video and supplemental Metadata

Register yt-dlp as a connector named `dfmpd-source-ytdlp`, requiring `source=1`
and `metadata=1`. Its 0600 settings accept `executable="yt-dlp"` and optional
`allowed_hosts` / `cookie_file`. See its
[README](https://github.com/dfmpd/dfmpd-source-ytdlp/blob/main/README.md).

mpv Playback arguments are `[]` for audio only, `["-video"]` for a video window,
or for example `["-backend", "mpvpaper", "-output", "DP-1"]` for wallpaper.
Choose your actual output name and install mpvpaper separately. One Playback owns
both audio and video. Changing Playback requires a daemon restart.

Register FileMetadata as a `metadata=1` connector, activate it and select its
instance in `metadata_providers`. See the [information contract](metadata).

## Credentials and saving

Private connector settings must be regular 0600 files.
Bindings such as `password="login"` under `[instances.ID.credentials]` refer to
keyring `(instance_id, ref)` entries, not literal passwords. A reference and a
plaintext value for the same field conflict. Linux uses Secret Service; no public
API reads credentials back.

Setup creates private `.managed/setup-*/` snapshots and atomically switches boot
references. `dfmpc setup status` shows active paths. Saving and activation have
separate outcomes; new snapshots do not preserve original comments/formatting.
See the [persistence and recovery contract](https://github.com/dfmpd/dfmpd/blob/main/docs/setup-flow.md#persistence-and-recovery).

## Reload and overrides

Reload uses the original boot path and explicit CLI overrides. It stages new,
changed or unhealthy connectors before applying them; failure preserves the old
registry. Queue/current-track references prevent account replacement or removal.
Playback/Player registrations, queue state paths and unavailable-connector policy
require a restart.

Only explicitly supplied CLI fields override configuration. Repeated
`-playback-plugin-arg=value` replaces the complete argument array;
`-playback-plugin-args-clear` empties it. Overrides do not bypass configuration loading.
