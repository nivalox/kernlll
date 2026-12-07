# Kernlll (patched Kernl)

Kernlll is a patched version of Kernl that removes unwanted layout clutter, restores deobfuscated readability, and adds a dedicated `kernlll` settings tab with live customization patches.

## Features

### Settings & UI
- **Dedicated `kernlll` Settings Tab:** Adds a new `kernlll` section and settings screen (`kernlll settings.`) directly inside the main Settings page, organized into **Application** and **Music** categories with a quick **Visit Github** link.
- **Bring Back Old Banner Toggle:** Removes the redundant top `kernl` header bar by default to fix header spacing, while giving you a live toggle in `kernlll` settings to restore it anytime without restarting.
- **Custom About Credits:** Adds `Patched By: nivalos` under the founder credits in the About screen.

### Music & Playback
- **Seek Bar Touch Area Slider:** Adds a live pixel slider (`3px` to `22px`, default `16px`) in the `Music` section of `kernlll` settings to customize the mini-player seek bar hit-target height and prevent accidental seeks when tapping playback controls.

### Integrations
- **Custom Discord RPC Branding:** Updates the Discord Rich Presence status text from `Playing on kernl` to `Playing on kernlll`.

## Releases & Changelog

### v1.0892-patched
- **Changed:**
  - Updated Discord RPC status text from `Playing on kernl` to `Playing on kernlll`.
- **Added:**
  - Added a `Music` section inside the `kernlll` settings tab.
  - Added the `Seek Bar touch area` slider inside the `kernlll` settings tab.

### v1.0891-patched
- **Changed:**
  - Updated base client to the latest version of Kernl (`V1.0891`).
- **Added:**
  - Added the `kernlll` section and tab in the `Settings` page.
  - Added the `Bring Back Old Banner` toggle.
  - Added `Patched By "nivalos"` in the `About` page.

### v1.0811-deobf
- **Added:**
  - Initial deobfuscated and runnable release of Kernl (`v1.0811`).

## Notes
- **VirusTotal False Positive:** Because the patched APK is re-signed with a custom/MT Manager signing key rather than the original developer certificate, a single antivirus scanner on VirusTotal may flag the release as a heuristic spyware false positive.
- 
