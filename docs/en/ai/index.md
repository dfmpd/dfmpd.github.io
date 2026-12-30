<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# For Agents

Check the requested scope, repository instructions and Git state before editing.
Use the following documents rather than duplicating human guides or contracts here.

## Where to look

| Change | Read | Main code/tests |
| --- | --- | --- |
| Playback / Queue | [Semantics](../users/explanation/playback), [API](../dev/reference/client-api) | Core `internal/core`, `internal/ipc` |
| Accounts / config | [Configuration](../dev/reference/configuration), [setup](../users/how-to/accounts) | Core `internal/config`, `internal/setup`, `internal/keyring` |
| Connectors / SDK | [Protocol](../dev/reference/plugin-protocol), [plugin guide](../dev/how-to/plugins) | SDK `protocol`, Core `internal/connector` |
| Metadata / lyrics | [Information contract](../dev/reference/metadata) | SDK DTOs, Core `internal/library`, Navidrome, FileMetadata |
| Players / Quickshell | [Client guide](../dev/how-to/clients) | SDK `control`, Core `internal/ipc`, MPRIS |

## Before revising a contract

The [source register](../dev/maintenance/sources) maps existing documents.
The [audit](../dev/maintenance/audit) records contradictions and contract gaps.
Do not infer current support from an early milestone or old TODO alone.
Shared-root PLAN is untracked; report if it is unavailable.

## Validate and hand off

Use the [validation guide](../dev/how-to/testing). Distinguish executed commands,
results, skips and unverified acceptance. Consumers now use the published SDK;
do not reintroduce sibling replaces as an assumed build requirement.
Preserve existing changes and keep credentials/private data out of code and logs.
Commit, push and publish only within the requested scope.
