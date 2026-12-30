<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Start Development

Before extending DFMPD, identify which process owns the behavior.
Core owns the queue and shared state; separate implementations handle service
connections and playback engines. These guides assume basic Go knowledge and
working CLI playback.

## Understand the design

[Architecture](explanation/architecture) follows a track from discovery through
queueing to playback resolution. [Playback and queue concepts](../users/explanation/playback)
explain the same behavior from the user's perspective.

## Build and verify

- [Add a plugin](how-to/plugins): choose Playback or the composite connector boundary
- [Connect a Player client](how-to/clients): initial state, subscriptions and stale operations
- [Validate changes](how-to/testing): separate normal tests from real-environment acceptance

## Look up contracts

Use the [configuration](reference/configuration), [client API](reference/client-api),
[plugin protocol](reference/plugin-protocol) and [Metadata](reference/metadata)
references for exact contracts and limits. [Compatibility](reference/compatibility)
separates implemented behavior from future plans.

For documentation changes, read the [writing policy](maintenance/writing).
The [source register](maintenance/sources) and [documentation audit](maintenance/audit)
record source locations and confirmed inconsistencies.
