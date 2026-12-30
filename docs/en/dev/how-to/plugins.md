<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Add a plugin

Choose the boundary using the [architecture explanation](../explanation/architecture).
Use Playback for decoding/output and a connector for service discovery or information.
A Player such as a CLI or MPRIS bridge uses public client IPC, not connector initialization.

## Depend on the SDK

Create an independent Go module and use a compatible published SDK revision:

```sh
go get github.com/dfmpd/dfmpd-sdk@v0.0.0-20261230133754-df96cfdf902a
```

Do not import daemon `internal/...` packages. Host process supervision and
provider-specific HTTP implementations do not belong in the SDK.

## Choose the entry point

Playback implements `playback.Backend` and runs `playback.Serve`. Optional HTTP
input, volume and paused loading require interfaces and explicit capabilities.
See the [mpv entry point](https://github.com/dfmpd/dfmpd-playback-mpv/blob/main/cmd/dfmpd-playback-mpv/main.go).

Connectors register capabilities and handlers in `protocol.Backend` and run
`protocol.Serve`. [Navidrome](https://github.com/dfmpd/dfmpd-navidrome/blob/main/cmd/dfmpd-navidrome/main.go)
uses `ServeDescribed` to expose setup forms too. Advertise only implemented
operations with their versions; callers must not infer support from a name.

## Handle settings and cleanup

Receive canonical private settings and validate provider-specific meaning.
Plugins do not parse daemon TOML or access Core's keyring directly.
Reserve stdout for RPC. Do not print raw credential-bearing HTTP errors to stderr.

Honor handler deadlines and make cleanup idempotent. The initialization context
does not own the instance lifetime. The executable must exit when `Serve` returns
and clean up its own child processes.

## Register and test

Register the explicit executable and expected name in [configuration](../reference/configuration).
There is no discovery or automatic installation. [Test](testing) EOF, malformed
responses, deadlines, late replies and requests during shutdown, not just successful
initialization. See the [protocol reference](../reference/plugin-protocol) for exact contracts.
