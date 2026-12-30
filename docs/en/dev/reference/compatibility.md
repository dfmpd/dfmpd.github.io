<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Support and validation scope

Use this table to distinguish implemented behavior from plans. An unchecked item
in an old TODO is not sufficient evidence of current support.

| Area | Current scope |
| --- | --- |
| OS | Linux; other process supervision and credential backends are unimplemented |
| Source | Built-in Local, Navidrome and explicit-URL yt-dlp |
| Playback | Independent mpv plugin: audio, normal video or selected mpvpaper backend |
| Queue | Editing, duplicates, repeat/shuffle, natural advancement and optional persistence |
| Navidrome | Multiple instances, search, hierarchy, read-only playlists and information |
| Metadata | Source preference plus original-FLAC supplementation; no automatic recording matching |
| Player | CLI and MPRIS; Quickshell has a contract but no UI implementation here |
| Configuration | TOML bootstrap, independent ConfigLang, new-account setup, explicit reload |
| Unimplemented | Generic plugin discovery/installation/hot reload, GUI configuration, MA/HA and CD Source |

Consumers now pin the published SDK `v0.0.0-20261230133754-df96cfdf902a`.
This pseudo-version is not a stable-API tag. Consumers pin it in `go.mod`;
older consumer revisions still contain sibling replaces.

## Separate past records from this review

The [historical validation record](https://github.com/dfmpd/dfmpd/blob/main/docs/daily-use-validation.md)
records real Navidrome/mpv, original FLAC chapters, YouTube, isolated Secret Service
items and transient systemd checks. Editing these docs does not rerun those tests.

Null output, private D-Bus, fixtures and normal desktop listening/login/Discord
acceptance are different evidence. Multiple instances of one real account do not
establish distinct-server/account acceptance. This review's checks are recorded
in the [audit](../maintenance/audit).
