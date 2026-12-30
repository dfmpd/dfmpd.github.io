<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Responsibilities from discovery to playback

Finding a track on Navidrome and producing sound through mpv are different jobs.
DFMPD assigns them to Source and Playback; Core owns the queue and shared playback state between them.

## Follow one track

A client requests a search through Core's connector path. The Source returns an
instance-scoped reference and display information, not a public playback URL.

Adding the result stores its Media Identity in Core's queue. Only when playback
is requested does the Source resolve a private Descriptor. It may contain a
location and authentication headers, so its lifetime and visibility differ from
the identity. HTTP delivery goes through Core's loopback relay to Playback.

Playback reads the input, decodes it and produces output. The mpv plugin uses mpv
JSON IPC internally. Clients use Core's commands and shared state rather than
connecting to mpv directly.

```mermaid
flowchart LR
    accTitle: Connections from discovery to playback
    accDescr: Player sends commands to Core; Core queries Source and Metadata and passes input to Playback.
    player[Player: CLI / MPRIS / UI] -->|Client IPC| core[Core: queue and state]
    core -->|Connector v2| source[Source]
    core -->|Connector v2| metadata[Metadata]
    core -->|Playback v1| playback[Playback]
    playback -->|mpv JSON IPC| mpv[mpv / mpvpaper]
```

## Capabilities do not imply separate processes

Navidrome provides Source and Metadata, including artwork and lyrics. Category
proxies share one connector session rather than launching the service once per capability.

Different accounts use different instances. Even with one executable, `home` and
`office` have separate credentials, caches and item-ID namespaces.
`use office` changes discovery; it does not rewrite existing `home` queue entries.

## Retrieval and adoption are separate

Metadata results are observations. Core checks the subject and provenance before
adopting them. Identity, playback generation and Source registry revision prevent
a slow result from overwriting a newer track. Full artwork and lyrics use separate
information APIs rather than the state stream.

Supplementation currently supports inspection of the same original resource.
It does not automatically equate recordings on different services based on similar titles.

## Keep failures away from queue ownership

An external plugin crash does not erase Core's queue. Waiting calls have finite
bounds and mutations are never replayed automatically. A lost response may mean
an operation executed; unknown outcomes must not be presented as success or stopped playback.

See the [plugin protocol](../reference/plugin-protocol) for deadlines and process cleanup limits.
