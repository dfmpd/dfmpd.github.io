<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Documentation audit

Reviewed 2026-12-30–31. The [source register](sources) tracks original documents.
This is a maintenance record, not an operating guide.

## Confirmed inconsistencies

| Old statement | Evidence / current behavior | New location |
| --- | --- | --- |
| Queue persistence unimplemented | `queue.md` and `persistence_test.go`: optional persistence restores stopped | Queue explanation, configuration |
| Navigation only while Playing | `queue.prepare` and `TestPausedAndStoppedNavigation`: paused/stopped navigation | Queue explanation |
| MPRIS Loop/Shuffle unsupported | `bridge.go` and `modes_test.go`: writable modes and observed updates | Desktop how-to |
| No setup wizard | `setup-flow.md`, CLI help and tests: wizard and inline registration | Account how-to |
| New SDK unpublished | Published SDK `df96cfdf902a`; this pass pins all six consumers and removes replaces | Installation and plugin guide |
| No Chapters or credential updates | Later Quickshell appendices, Metadata/credential contracts and IPC handlers provide them | API and Metadata references |
| Only queue entries retain Source references | Current playback can outlive removal of its entry | Queue and configuration |
| FileMetadata has no GitHub repository | `dfmpd-metadata-file` is now public | Source register |

Old milestone descriptions and acceptance records are historical evidence, not
current guarantees. Site prose has been rewritten; originals have not been deleted.

## Duplication

Playback semantics now have an explanation; command lookup has a reference.
Account tasks link to the exact transaction/recovery contract instead of copying
it wholesale. READMEs retain repository entry/build guidance, TODOs track work and
validation records retain dated evidence. Existing Markdown was not imported as-is.

## Unresolved gaps

| Area | Treatment |
| --- | --- |
| Packaged installation and distro dependencies | No distribution/update specification; installation is labeled for the modified source tree |
| Compatible Core/SDK/plugin releases | SDK is pinned, but no stable release-compatibility policy exists |
| Minimum Navidrome release / full Lyrics matrix | Extension detection exists; a minimum server version is not established by source docs |
| Account editing/removal and automatic snapshot cleanup | Unimplemented; do not invent deletion instructions |
| Recording-match scores and cross-release timeline merging | Future design, separate from original-file inspection |
| MA/HA, CD, other OSes and mobile | Planned or unimplemented, not documented as working |

## Checks in this pass

All six SDK consumers passed normal/race/vet/build checks in temporary copies
without sibling SDK directories, under `GOWORK=off`. Module resolution points to
the published SDK cache. SDK source was not modified.

The three installation TOML blocks passed `dfmpd -check` after substituting only
temporary executable paths. A private daemon/socket and generated silent WAV with
real mpv null output passed add/play/pause/resume/stop/start and shutdown socket cleanup.
No personal daemon, account or systemd unit was changed.

All 24 Japanese and 24 English pages passed generated-language, internal-link,
heading-anchor and translation-path checks. Development/production browser checks
covered Mermaid, theme/locale switches and 320–1440px home layouts.
Build and REUSE lint for all eight repositories passed. The existing large
Mermaid JavaScript chunk warning remains.

Earlier server/listening/soak tests are not reused as new evidence. Live account
registration, normal systemd installation, other OSes and fresh packaged
installation were not revalidated in this documentation pass.
