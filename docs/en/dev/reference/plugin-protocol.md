<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Plugin protocol reference

Playback v1 and Connector v2 are separate coexisting contracts, not an automatic
version upgrade. Players use public client IPC. ConfigLang uses a one-shot
configuration conversion contract.

## Common framing

Use child stdin/stdout with LF-delimited UTF-8 JSON, at most 65536 bytes including LF.
No batches, notifications or events are supported. Requests require `jsonrpc`, a
unique positive decimal string ID, method, object params and `deadline_unix_ms`.
Replies echo the ID and contain exactly one result or error.

Additive fields within a supported version are tolerated; missing/null required
values and invalid types/values are rejected. Deadlines use the same host's clock,
not a remote clock-synchronization contract.

## Playback v1

Initialize with `plugin.initialize {protocol_version:1}`. The host validates
implementation name, kind, operations and inputs. Required operations are
play/pause/resume/stop/seek/status; local-file is required. HTTP, volume and paused
loading are optional capabilities.

Calls serialize. Cancellation/timeout after transmission retires the session;
late replies cannot satisfy later calls. No automatic replay occurs.
Initialization is bounded to 5 seconds; calls and normal shutdown requests to 3.
The [SDK Playback package](https://github.com/dfmpd/dfmpd-sdk/tree/main/playback) defines DTOs.

## Connector v2

Initialize with `plugin.initialize {protocol_version:2,settings:{...}}`.
A session declares several category capabilities. Private settings must not leak
into public state, capabilities, errors or arguments.

Concurrent handlers and host admissions are bounded to 8 each. Operations have a
10-second ceiling, initialization 5 seconds, shutdown and Close 3 seconds each.
IDs correlate out-of-order replies. Cooperative provider failures are request-local;
EOF and invalid responses retire the session.

There is no explicit cancellation message. A locally canceled call retains its
original remote deadline. If no response arrives during the host's 2-second grace,
the whole session can be retired, affecting other categories too.

`plugin.describe_setup {version:1}` is a one-shot pre-initialization form exchange.
It must not create/authenticate a backend or start Playback.

## Cleanup and limits

Normal shutdown checks actual child exit after the RPC. Failure invokes Linux
process-group TERM/KILL and reaps the direct child. The daemon cannot directly
Wait for orphaned grandchildren. Daemon SIGKILL, escaped groups, changed signal
permissions and uninterruptible kernel work remain outside the guarantee.

The published SDK revision is `v0.0.0-20261230133754-df96cfdf902a`.
Contracts remain experimental. See the [exact Connector limits](https://github.com/dfmpd/dfmpd-sdk/blob/main/protocol/README.md)
and [host cleanup details](https://github.com/dfmpd/dfmpd/blob/main/docs/playback-plugin.md).
