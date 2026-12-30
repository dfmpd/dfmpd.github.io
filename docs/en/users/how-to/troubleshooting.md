<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Troubleshoot connections, accounts and playback

Find the failing layer first. Diagnosis should not require clearing the queue or
repeating an uncertain add command.

## Cannot connect to the daemon {#connection}

```sh
systemctl --user status dfmpd.service
dfmpc doctor
journalctl --user -u dfmpd.service -n 50
```

If the service is missing, follow [installation](install). Do not run a foreground
daemon and a service on the same socket. Check `XDG_RUNTIME_DIR` ownership and
permissions, and any custom socket selection. Do not delete a socket without
checking whether a process owns it.

## Cannot connect to an account

```sh
dfmpc instances
dfmpc setup status
```

Unlock a locked keyring through your desktop, then run `dfmpc reload`.
The daemon does not unlock it or fall back to plaintext storage.

For a saved but inactive registration, diagnose and reload rather than register
again. Saving a credential does not prove an active session uses it.
Fix certificate trust at the system level; do not disable TLS validation.

## Playback does not start, or there is no sound {#no-audio}

```sh
dfmpc state
dfmpc queue
dfmpc doctor
```

Check selection, unknown outcomes and Playback health. Resume does not start after
Stop: use `play`, or `queue play` to restart from the first queue entry.

If the state is Playing but there is no sound, check volume, mute, output devices
and the mpv environment. `-check` and accepted commands do not establish decoding
or audible output. There is no generic automatic Playback recovery. Before
restarting, check queue persistence and the effect on current playback.

## Configuration changes do not take effect

Account setup saves a snapshot under `.managed/setup-*/` and switches the
references in `boot.toml`. Use `dfmpc setup status` to locate the active files;
you may be editing an older registry. Do not delete `.managed` wholesale.

Connector changes use `reload`. Playback/Player registrations and queue state
path changes require a daemon restart. Accounts referenced by the queue or current
track cannot be replaced; give a different account a new ID.

## A command timed out

The operation may already have executed. Inspect `state`, `queue`, `setup status`
or another relevant read before acting again. Automatic mutation retries can
create duplicates or restart playback unexpectedly.

## Report a problem

Include the command, expected result, actual error and software revisions.
Remove credential-bearing URLs, tokens, passwords, cookies and lyrics from logs.
Do not attach private configuration or `.env` files.
