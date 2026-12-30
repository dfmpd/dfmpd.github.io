<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Use desktop media controls

The MPRIS Player exposes daemon playback to media keys and `playerctl`.
It is an independent client, not the daemon. These steps let Core own its process lifecycle.

## Register the Player

Build `dfmpd-mpris` as described in [installation](install).
Use `dfmpc setup status` to find the active configuration files. Add this to the
active plugin registry, replacing the executable path:

```toml
[implementations.mpris]
kind = "player"
executable = "/home/you/.local/bin/dfmpd-mpris"
expected_name = "dfmpd-mpris"
[instances.desktop]
implementation = "mpris"
args = []
```

Add the following at the top level of daemon configuration, before tables such as `[playback]`:

```toml
players = ["desktop"]
```

Player registration changes require a daemon restart. Wait until playback may stop:

```sh
dfmpd -check
systemctl --user restart dfmpd.service
dfmpc players
```

Stop and disable any separate `dfmpd-mpris.service` before switching to Core
management. Do not publish the same playback twice.

## Start playback and check

```sh
dfmpc play
playerctl -p dfmpd status
playerctl -p dfmpd play-pause
```

If no track is selected, [add and play one](../tutorials/first-playback) first.
MPRIS is published only during an active playback session. It remains while
paused, but disappears after Stop, final EOF, failure or daemon disconnect.
To start again while unpublished, use the CLI or another DFMPD client.

Volume uses 0–1 in `playerctl` and 0–100 in `dfmpc`.
LoopStatus and Shuffle are supported. TrackList, OpenUri, Raise and Quit are not.

## Use Music Presence

Run Music Presence in the same desktop session, start DFMPD playback and select
DFMPD from its player menu. Choose sharing in Music Presence; DFMPD does not
automatically enable Discord sharing or upload artwork.

Working MPRIS does not establish vendor recognition or Discord activity.
If DFMPD is not recognized, consult the
[upstream integration notes](https://github.com/dfmpd/dfmpd-mpris/blob/main/contrib/music-presence/README.md).
