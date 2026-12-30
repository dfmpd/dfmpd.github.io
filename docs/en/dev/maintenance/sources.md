<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Source register

The review covers all 31 tracked Markdown files across the seven code repositories,
plus three shared-root files. The prior site consisted of its README and the
Japanese/English landing pages; those entry points are retained and reorganized.
License texts are kept verbatim and are not operating guides.

Source links below are pinned to the pre-edit commit, not a moving main branch.
This pass adds consumer dependency/documentation updates on top of that baseline.
The mapping identifies where material was rewritten or retained as a reference;
it does not imply every original line is current or every future goal is implemented.

## Repository sources

| Original document | Use in the new structure |
| --- | --- |
| [Core/AGENTS/TODO.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/AGENTS/TODO.md) | [Scope and audit](/en/dev/maintenance/audit); keep the original work log |
| [Core/README.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/README.md) | [Get Started](/en/users/) |
| [Core/cmd/dfmpc/README.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/cmd/dfmpc/README.md) | [CLI reference](/en/users/reference/commands) |
| [Core/cmd/dfmpd/README.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/cmd/dfmpd/README.md) | [Client API reference](/en/dev/reference/client-api) |
| [Core/docs/configuration.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/configuration.md) | [Configuration reference](/en/dev/reference/configuration) |
| [Core/docs/connector.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/connector.md) | [Responsibilities from discovery to playback](/en/dev/explanation/architecture) |
| [Core/docs/credentials.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/credentials.md) | [Add or switch Navidrome accounts](/en/users/how-to/accounts) |
| [Core/docs/daily-use-validation.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/daily-use-validation.md) | [Support and validation scope](/en/dev/reference/compatibility) |
| [Core/docs/daily-use.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/daily-use.md) | [Support and validation scope](/en/dev/reference/compatibility) |
| [Core/docs/development-setup.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/development-setup.md) | [Install on Linux](/en/users/how-to/install) |
| [Core/docs/metadata.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/metadata.md) | [Metadata, artwork, lyrics and chapters](/en/dev/reference/metadata) |
| [Core/docs/playback-plugin.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/playback-plugin.md) | [Plugin protocol reference](/en/dev/reference/plugin-protocol) |
| [Core/docs/player-api.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/player-api.md) | [Client API reference](/en/dev/reference/client-api) |
| [Core/docs/queue.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/queue.md) | [Playback and queue concepts](/en/users/explanation/playback) |
| [Core/docs/quickshell-client.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/quickshell-client.md) | [Connect a Player client](/en/dev/how-to/clients) |
| [Core/docs/setup-flow.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/setup-flow.md) | [Add or switch Navidrome accounts](/en/users/how-to/accounts) |
| [SDK/README.md](https://github.com/dfmpd/dfmpd-sdk/blob/df96cfdf902a2850624124b770d18ec00b2d4c6c/README.md) | [Add a plugin](/en/dev/how-to/plugins) |
| [SDK/TODO.md](https://github.com/dfmpd/dfmpd-sdk/blob/df96cfdf902a2850624124b770d18ec00b2d4c6c/TODO.md) | [Scope and audit](/en/dev/maintenance/audit); keep the original work log |
| [SDK/protocol/README.md](https://github.com/dfmpd/dfmpd-sdk/blob/df96cfdf902a2850624124b770d18ec00b2d4c6c/protocol/README.md) | [Plugin protocol reference](/en/dev/reference/plugin-protocol) |
| [MPV/README.md](https://github.com/dfmpd/dfmpd-playback-mpv/blob/b607f29ae9067adaabcc00cc110568b52deace91/README.md) | [Configuration reference](/en/dev/reference/configuration) |
| [MPV/TODO.md](https://github.com/dfmpd/dfmpd-playback-mpv/blob/b607f29ae9067adaabcc00cc110568b52deace91/TODO.md) | [Scope and audit](/en/dev/maintenance/audit); keep the original work log |
| [MPV/cmd/mpv-probe/README.md](https://github.com/dfmpd/dfmpd-playback-mpv/blob/b607f29ae9067adaabcc00cc110568b52deace91/cmd/mpv-probe/README.md) | [Validate changes](/en/dev/how-to/testing) |
| [Navidrome/README.md](https://github.com/dfmpd/dfmpd-navidrome/blob/e62f18e21b648a2f15043eed852906252c5824fc/README.md) | [Play tracks, albums and URLs](/en/users/how-to/library) |
| [Navidrome/TODO.md](https://github.com/dfmpd/dfmpd-navidrome/blob/e62f18e21b648a2f15043eed852906252c5824fc/TODO.md) | [Scope and audit](/en/dev/maintenance/audit); keep the original work log |
| [MPRIS/README.md](https://github.com/dfmpd/dfmpd-mpris/blob/d419fac08909f44df32292245cdf4c521ed226ab/README.md) | [Use desktop media controls](/en/users/how-to/desktop) |
| [MPRIS/TODO.md](https://github.com/dfmpd/dfmpd-mpris/blob/d419fac08909f44df32292245cdf4c521ed226ab/TODO.md) | [Scope and audit](/en/dev/maintenance/audit); keep the original work log |
| [MPRIS/contrib/music-presence/README.md](https://github.com/dfmpd/dfmpd-mpris/blob/d419fac08909f44df32292245cdf4c521ed226ab/contrib/music-presence/README.md) | [Use desktop media controls](/en/users/how-to/desktop) |
| [YTDLP/README.md](https://github.com/dfmpd/dfmpd-source-ytdlp/blob/00c21f669bbd5499805389b97f840d212378b95a/README.md) | [Play tracks, albums and URLs](/en/users/how-to/library) |
| [YTDLP/TODO.md](https://github.com/dfmpd/dfmpd-source-ytdlp/blob/00c21f669bbd5499805389b97f840d212378b95a/TODO.md) | [Scope and audit](/en/dev/maintenance/audit); keep the original work log |
| [FileMetadata/README.md](https://github.com/dfmpd/dfmpd-metadata-file/blob/033f8a9dc2e81039947cc5328d27e465c5ffdfa0/README.md) | [Metadata, artwork, lyrics and chapters](/en/dev/reference/metadata) |
| [FileMetadata/TODO.md](https://github.com/dfmpd/dfmpd-metadata-file/blob/033f8a9dc2e81039947cc5328d27e465c5ffdfa0/TODO.md) | [Scope and audit](/en/dev/maintenance/audit); keep the original work log |

## Shared root (not published)

| File | Treatment |
| --- | --- |
| `PLAN.md` | Design decisions feed the architecture explanation; tentative plans remain separate |
| `SETUP.md` | Separate normal user setup from development fixtures and machine-local history |
| `PENDING.md` | Keep user-specific approvals/acceptance outside public procedures |

These files are not tracked by a repository. No local account details, `.env`,
installed configuration or credential values are imported into the site.

## Maintained sources of truth

The site contains human guides and explanations. Exact DTO/wire definitions stay
in the SDK and implementation repositories. TODOs and dated test records are
retained as project history. Use the [audit](audit) for contradictions and gaps,
and the [writing policy](writing) before adding a second copy of a specification.
