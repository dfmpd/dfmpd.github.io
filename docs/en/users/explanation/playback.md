<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Playback and queue concepts

The daemon keeps playing when a terminal closes. The CLI only sends commands;
multiple terminals share the same queue and current track.

## Registering media is separate from playing it

The queue records what to play later. A Source instance and item ID identify the
media; each registration gets its own Entry ID so duplicates can coexist.
The queue does not store temporary stream URLs. The Source resolves one just
before playback, so an expired delivery URL does not replace the track identity.

The current track can outlive its queue entry. Removing it, or clearing the queue,
leaves playback running. Stop is the operation that stops playback.

## Play, Resume and Queue Play

Pause preserves a continuation. Stop ends that playback session.
`resume` only resumes a pause; it cannot start playback after Stop.
`play` continues a paused track or restarts the selected stopped track from the beginning.

`queue play` without an ID starts again from the first queue entry, regardless of
the previous selection. Pass an Entry ID to start a particular occurrence.

Next/Previous play the adjacent entry while playing and only change selection
while stopped. While paused, navigation requires paused-load support from the
Playback plugin. An unsupported backend reports an error rather than briefly playing audio.

## Restarts and uncertain commands

Optional persistence restores queue identities, selection and modes. It does not
restore the playback position or a playing flag: restoration is always stopped.
Without persistence, the queue is held only in memory.

A lost connection does not prove the command failed to execute. Before repeating
an add or play command, inspect `dfmpc state` and `dfmpc queue`.
