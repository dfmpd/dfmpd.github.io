<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Play your first track

Add one local audio file to the queue, then play, pause and stop it.
This tutorial does not register an account or change configuration.

You need `dfmpc` in PATH and a running daemon with a Playback plugin.
If necessary, complete [installation](../how-to/install) first.
Use an audio file you already have.

## 1. Connect to the daemon

```sh
dfmpc doctor
```

If the connection fails, follow [connection troubleshooting](../how-to/troubleshooting).
The CLI does not start the daemon.

## 2. Add a file

Replace the example path with your audio file. Quote paths that contain spaces.

```sh
dfmpc queue add "$HOME/Music/example.flac"
dfmpc queue
```

The list shows the new track and its Entry ID. Adding it does not start playback.
Repeated additions of the same file receive different IDs.

## 3. Play the new entry

Replace `ENTRY_ID` with the ID shown for the entry you just added.

```sh
dfmpc queue play ENTRY_ID
dfmpc state
```

Check that the state becomes `playing` and the position advances. An accepted
command does not prove audible output; check the sound on your device too.
See [playback troubleshooting](../how-to/troubleshooting) if it does not play.

## 4. Pause and resume

```sh
dfmpc pause
dfmpc state
dfmpc resume
```

Pause keeps the position. Resume continues from that point.

## 5. Stop

```sh
dfmpc stop
dfmpc state
```

The queue entry remains. Resume does not start a stopped track.
Use `dfmpc play` to start the selected track again from the beginning.

You have now separated adding media from playing it.
Next, [choose tracks from a library](../how-to/library) or
[register a Navidrome account](../how-to/accounts).
