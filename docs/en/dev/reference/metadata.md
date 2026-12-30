<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Metadata, artwork, lyrics and chapters

A Subject is `{instance_id,kind,id}`. Identical item IDs from different instances
are distinct subjects. Subjects are neither private playback Descriptors nor
external recording-match IDs.

## Capabilities and adoption

New first-party connectors advertise artwork/lyrics as optional Metadata operations.
DTO packages and existing public APIs remain compatible through explicit checks.

Core prefers Source information and supplements missing data using configured
providers. Artist/credit lists and chapter sets are adopted as units, not merged
point by point. Similar titles do not establish recording or timeline identity.
`field_providers` records provenance and `information_id` identifies the result.

## Original FLAC inspection

Navidrome `source.inspect` is separate from playback Resolve. Core grants an
inspector a request-bound, single-GET resource for at most the first 16 MiB.
Original URLs and credentials are not passed through. FileMetadata parses FLAC
headers and Vorbis comments independently of mpv.

Basic fields, credits and CHAPTER tags are supported. CUESHEET, embedded artwork,
other formats and fingerprint matching are not. Built-in Local Source does not
yet implement this external inspection contract.

## Limits

| Item | Bound / rule |
| --- | --- |
| Adopted Metadata | 48 KiB before framing; 16-subject, 5-minute cache |
| Artwork | 16 MiB per image; 32768 bytes per chunk; PNG/JPEG |
| Lyrics | 2 MiB per document; 32768 bytes per chunk |
| Chapters | At most 128; finite nonnegative increasing starts; nonoverlapping ends |
| Credits | At most 64 |

Artwork IDs and lyric document IDs identify immutable representations. Refetch
expired handles. Validate subject, ID, offset and total when assembling chunks.

## Lyrics and timing

main, pronunciation and translation are independent layers with potentially
different line counts, languages and timing. Agent information is retained.
Positive `offset_ms` means display earlier. Cue `byte_start` / `byte_end` are
inclusive UTF-8 byte offsets in the exact CueLine.value, not normalized text or
JavaScript UTF-16 indices. Missing server translations, readings or original TTML
features are not reconstructed.

## Current-track updates

Adoption requires matching identity, playback generation and Source registry
revision. It advances `information_revision`, not playback generation.
Refresh reads observations without starting, reloading or seeking media.

Chapter results distinguish `value`, `empty`, `unsupported` and `unavailable`.
Chapter navigation uses SetPosition guarded by the captured boot ID and generation.
See the [Metadata contract](https://github.com/dfmpd/dfmpd/blob/main/docs/metadata.md) for exact fields.
