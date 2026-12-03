import { headline, markIcon, sectionDescription, sectionTitle } from './shared.ts'

/*
 * A section of a landing page: its title is a section heading, h2, in mono, its compact size
 * below 64rem, and the lead under it. The headline over the title is the overline in the
 * brand's text color, and the icon over it a graphic in brand at the system's large icon size.
 * Its features are page features, and its buttons the system's.
 */
export default {
  slots: {
    leadingIcon: markIcon,
    title: sectionTitle,
    description: sectionDescription,
  },
  variants: {
    headline: {
      true: { headline: `${headline} gap-(--ws-space-6)` },
    },
  },
}
