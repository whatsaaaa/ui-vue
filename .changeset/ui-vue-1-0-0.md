---
'@whatsaaaa/ui-vue': major
---

ui-vue 1.0.0. Every component of Nuxt UI follows the design system at the level recorded for it in `levels.ts`, and each level is a test: level 1 inherits the system's colors, radius and fonts, level 2 restyles the component on the system's tiers, and level 3 holds it to the system's spec. None is below its target and none fails a level 1 check at it, the internal parts included: the dropdown menu's list and the toaster at level 3, and the context menu's list at level 2.

What the release promises:

- The Nuxt UI range is `~4.13.0`, one minor.
- The design system range is `^1.10.0`: its minors and patches, never a new major.
- Breaking is a change that makes an app need a change: a component dropped below its level, a removed export, theme prop or custom property, a peer range moved to a new major of the design system or a new minor of Nuxt UI, or a higher Node version. A component raised to a higher level is a minor, and a fix is a patch.
