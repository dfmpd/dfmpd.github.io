<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Install on Linux

Build the executables and create a daemon that can play local files.
Register Navidrome credentials later through the wizard; no test `.env` is needed.

There is no distribution package or one-command installer yet. These steps target
the updated source tree with a pinned public SDK. Older commits retain sibling
replaces. Check that the checkout uses public SDK
`v0.0.0-20261230133754-df96cfdf902a` in `go.mod`.

## Requirements

Use a Linux user session, Go 1.27.2 or newer, and mpv. Account setup needs a
Secret Service keyring and `systemd-ask-password`. The service installer needs
Python 3. Install yt-dlp or mpvpaper separately if you use them.
Distribution-specific package names have not yet been documented.

## 1. Build executables

Place the [repositories](../../dev/maintenance/sources) alongside each other as
`Core/`, `MPV/`, `Navidrome/` and `MPRIS/`. From their parent directory:

```sh
mkdir -p "$HOME/.local/bin"
GOWORK=off go -C Core build -o "$HOME/.local/bin/dfmpd" ./cmd/dfmpd
GOWORK=off go -C Core build -o "$HOME/.local/bin/dfmpc" ./cmd/dfmpc
GOWORK=off go -C Core build -o "$HOME/.local/bin/dfmpd-configlang-toml" ./cmd/dfmpd-configlang-toml
GOWORK=off go -C MPV build -o "$HOME/.local/bin/dfmpd-playback-mpv" ./cmd/dfmpd-playback-mpv
GOWORK=off go -C Navidrome build -o "$HOME/.local/bin/dfmpd-navidrome" ./cmd/dfmpd-navidrome
GOWORK=off go -C MPRIS build -o "$HOME/.local/bin/dfmpd-mpris" ./cmd/dfmpd-mpris
```

The pinned public SDK removes the need for a sibling SDK checkout. Add
`$HOME/.local/bin` to your shell's PATH. Building new binaries does not replace a
running daemon; plan an idle moment to restart an existing service.

## 2. Create initial configuration

Do not overwrite an existing `boot.toml`; consult the
[configuration reference](../../dev/reference/configuration) instead.
For a new installation:

```sh
config_dir="${XDG_CONFIG_HOME:-$HOME/.config}/dfmpd"
install -d -m 700 "$config_dir"
```

Create the following three files in that directory and set mode 0600.
Replace `/home/you` with your absolute path. Configuration does not expand `$HOME` or `~`.

`boot.toml` selects the parser and input files:

```toml
version = 1
[configlang]
executable = "/home/you/.local/bin/dfmpd-configlang-toml"
[files]
plugins = "plugins.toml"
daemon = "dfmpd.toml"
```

`plugins.toml` registers implementations. Registering `library` makes it available
to the account wizard; it does not start an account yet.

```toml
[implementations.mpv]
kind = "playback"
executable = "/home/you/.local/bin/dfmpd-playback-mpv"
expected_name = "dfmpd-playback-mpv"
[instances.output]
implementation = "mpv"
args = []

[implementations.library]
kind = "connector"
executable = "/home/you/.local/bin/dfmpd-navidrome"
expected_name = "dfmpd-navidrome"
[implementations.library.categories]
source = 1
metadata = 1
```

`dfmpd.toml` selects active instances and persistence. The built-in Local Source
does not need a connector registration.

```toml
connectors = []
[playback]
instance = "output"
[queue]
persist = true
```

```sh
chmod 600 "$config_dir/boot.toml" "$config_dir/plugins.toml" "$config_dir/dfmpd.toml"
dfmpd -check
```

A successful check validates configuration, not audio output or server connectivity.

## 3. Start the daemon

Try foreground operation first:

```sh
dfmpd
```

Run `dfmpc doctor` in another terminal. `XDG_RUNTIME_DIR` must be a real,
user-owned 0700 directory provided by your login session. Do not replace it with
an unrestricted shared `/tmp` location.

To install the user service, stop the foreground daemon with Ctrl-C. From the
shared source root, run this installer, which registers and starts the service:

```sh
python3 Core/contrib/development/install-user-service.py   --boot "$config_dir/boot.toml" --bin-dir "$HOME/.local/bin" --enable
systemctl --user status dfmpd.service
dfmpc doctor
```

The installer refuses to overwrite a different existing unit.
Continue with [your first track](../tutorials/first-playback), then
[account registration](accounts). Add [desktop integration](desktop) separately.
