---
'@whatsaaaa/ui-vue': patch
---

The progress bar's status colors take the design system's status fills on a track, from `@whatsaaaa/design-system` 1.5.0: `success` is `color.tip-fill`, `info` `color.note-fill`, `warning` `color.warning-fill`, `error` `color.danger` and `neutral` `color.text`, each at 3:1 or more on the track. They differ from one another and from `primary` in both themes, where in the light theme they all drew in the text color, and in the dark theme `success` drew in the interactive color, as `primary` does. A toast's countdown, which Nuxt UI draws with the progress bar, takes its toast's fill the same way. In forced colors every fill stays the selection color, so a status is still given in text too.
