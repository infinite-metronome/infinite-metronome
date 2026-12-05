# Infinite Metronome — Licenses

[فارسی](README.md)

This repository only hosts the **signed license files** for the Infinite Metronome Android app.

- Each device has one file: `licenses/<id>.txt` (id = first 32 hex chars of SHA-256 of the device code).
- Files are signed with the owner's private key and verified by the app with its built-in public key; edited or copied files will not work on another device.
- Files are published and removed automatically by GitHub Actions; please do not edit them by hand.
- Removing a device's file revokes its license.

No personal user data is stored here.

## Activation
1. In the app, copy the device code from the license screen and send it to support.
2. After the license is issued, tap "Check license" in the app (internet required).
3. The app checks once a day that the file still exists; it locks if it cannot reach GitHub for 7 days.

© Infinite Metronome — All rights reserved.
