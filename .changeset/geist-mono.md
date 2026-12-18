---
"@graftwork/tokens": minor
"@graftwork/ui": minor
---

Code and other monospace text now use Geist Mono, loaded from `@fontsource-variable/geist-mono` like Geist itself, so it looks the same on every platform and matches Figma. It was the system monospace font, which differs between macOS, Windows and Linux. The system fonts stay in `font.family.mono` as fallbacks.
