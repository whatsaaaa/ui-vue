---
'@whatsaaaa/ui-vue': minor
---

`UAvatar`, `UAvatarGroup`, `UChip`, `UUser`, `UTimeline` and `UCalendar` are on the design system's tiers (level 2), each with a gallery section, a stored screenshot and a check for axe in both themes, forced colors, keys and a phone 320 px wide.

- An avatar's initials, a chip's count and a calendar's days are in the system's text styles, not Nuxt UI's pixel sizes, and the colors are the roles' and tags': a chip is a tag's solid dot, a chosen day is by its variant and color, and an event done or under way is an avatar on the timeline's solid.
- A group's avatars are cut out of each other by a rim in the page color, and a user is an avatar over a name in the label style and a description in the secondary text color.
- In forced colors an avatar has an edge in the text color, a chip is the text color with its count in the page color, the events done or under way and a chosen day are in the selection colors, and the line ahead of an event is gray.
- At 320 px a timeline's words wrap and a calendar of the largest size has smaller days and arrows, so that neither goes beyond the column.
