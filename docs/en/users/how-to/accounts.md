<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Add or switch Navidrome accounts

Give each server/account a distinct instance ID. This keeps its track IDs and
queued media separate, even when two accounts use the same plugin binary.

The daemon must be reachable and the Navidrome implementation registered as
`library`. Unlock the Linux Secret Service keyring through your desktop first.
The [minimal installation](install) includes the implementation registration.

## Register interactively

```sh
dfmpc setup
```

Choose the implementation, a new instance ID, authentication method and server.
Passwords use a hidden prompt and are stored by the daemon in the keyring.
Do not put them in command-line arguments.

After connection validation, saving and activation, check both views:

```sh
dfmpc setup status
dfmpc instances
```

The first shows saved configuration; the second shows active connection health.
Adding an account does not require a daemon restart.

## Supply public fields inline

```sh
dfmpc setup add library --id home   --set server=https://music.example.invalid --set username=alice --default
```

Replace the URL and username. A separate hidden prompt requests the password.
`--default` saves this account as the default Source. For automation, use
`--secret-stdin`; see `dfmpc setup add --help`.

## Add another account and select it

Use a new ID, such as `office`. Do not reuse `home` for a different account:
queued items retain the meaning of that ID.

```sh
dfmpc use office
dfmpc search "track title"
```

`use` changes the temporary default Source shared by all clients. It does not
change the account of the current track or existing queue entries.
For one query, specify the account explicitly: `dfmpc search home "track title"`.

## Recover a saved but inactive account

Saving and activation are reported separately. If `saved=true, applied=false`,
do not register again. Check the server, keyring and diagnostics, then run
`dfmpc reload`. If the reply was lost, inspect `setup status` and `instances`
first: the change may already have executed.

Account editing/removal wizards are not implemented. See the
[configuration reference](../../dev/reference/configuration) and
[troubleshooting](troubleshooting) for advanced changes and recovery.
