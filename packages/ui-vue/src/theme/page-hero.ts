import { headline } from './shared.ts'

/*
 * A page's hero: the first block of a landing page, its name in the system's display style, the
 * handle on a home page, in mono, and the line under it in the tagline, as under the display
 * name. Below 64rem both take their compact sizes. The headline over the title is the overline
 * in the brand's text color. Its buttons are the system's, at Nuxt UI's size.
 */
export default {
  slots: {
    title:
      'font-mono text-display-compact sm:text-display-compact lg:text-display font-(--ws-text-display-compact-font-weight) lg:font-(--ws-text-display-font-weight) tracking-(--ws-text-display-compact-letter-spacing) lg:tracking-(--ws-text-display-letter-spacing) text-text',
    description:
      'font-sans text-tagline-compact sm:text-tagline-compact lg:text-tagline text-text-secondary',
  },
  variants: {
    headline: {
      true: { headline: `${headline} gap-(--ws-space-6)` },
    },
  },
}
