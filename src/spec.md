# Specification

## Summary
**Goal:** Play a short intro sound when the user starts a Guided Session.

**Planned changes:**
- Add an intro sound file as a static frontend asset referenced via a stable path.
- Update the Guided Session player start flow so the intro sound plays once on Start (before/at the beginning of playback) and does not replay on pause/resume.
- Ensure the sound is triggered directly by the Start button user gesture to avoid autoplay blocking, and requires no backend or login changes.

**User-visible outcome:** When a user selects a guided session and presses Start, they hear a one-time intro sound at the beginning of the session; starting the session again from the list plays the intro sound again.
