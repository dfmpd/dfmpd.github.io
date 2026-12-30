<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Play tracks, albums and URLs

[Register an account](accounts) before using Navidrome. The examples use `home`;
check your actual instance IDs with `dfmpc sources`.

## Add a search result

```sh
dfmpc search home "track title"
dfmpc queue add home ITEM_ID
dfmpc queue
```

`ITEM_ID` identifies the Source track. The new `ENTRY_ID` identifies its occurrence
in the queue. Play that occurrence with `dfmpc queue play ENTRY_ID`.
Duplicates remain independently selectable and removable.

## Play an album or playlist

```sh
dfmpc albums home
dfmpc playlists home
dfmpc play album home ALBUM_ID
dfmpc play playlist home PLAYLIST_ID
```

Use an ID from the list. These commands append the collection and play its first
new entry. To append without interrupting playback, use `queue` instead of `play`:

```sh
dfmpc queue album home ALBUM_ID
dfmpc queue playlist home PLAYLIST_ID
```

Playlist support is read-only; these commands do not edit playlists on Navidrome.
For more results, use the `--offset` shown by the CLI.

## Edit the queue and playback order

```sh
dfmpc queue move ENTRY_ID BEFORE_ENTRY_ID
dfmpc queue remove ENTRY_ID
dfmpc repeat queue
dfmpc shuffle on
```

Shuffle changes the traversal order, not the displayed registration order.
`repeat track` repeats on natural end; Next still advances.
`queue clear` removes entries but does not stop the current track. Use `stop` to stop.

## Play a YouTube URL

This requires a configured yt-dlp Source; see the
[configuration reference](../../dev/reference/configuration).

```sh
dfmpc play-url videos 'https://www.youtube.com/watch?v=VIDEO_ID'
```

Replace the instance ID and URL. If exactly one Source supports the URL,
`dfmpc play URL` can select it. Specify the instance when selection is ambiguous.

The current implementation accepts a single explicit URL. Text search and remote
playlist expansion through yt-dlp are not supported. Browser cookies are not imported automatically.

## Inspect the current track

```sh
dfmpc metadata
dfmpc lyrics
dfmpc artwork save /tmp/dfmpd-cover.png
dfmpc chapters
dfmpc chapter 2
```

Artwork save refuses to overwrite an existing file. Chapter numbers start at one.
Use `dfmpc metadata --refresh` to refresh observations without reloading playback.
