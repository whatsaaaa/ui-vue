import { headline } from './shared.ts'

/*
 * A page's header: the page's title in the system's h1 in mono, its compact size below 64rem,
 * and the lead under it, over a line of the border color. The headline over the title is the
 * overline in the brand's text color. Its buttons are the system's.
 */
export default {
  slots: {
    root: 'border-b-thin border-border',
    headline: `${headline} gap-(--ws-space-6)`,
    title:
      'font-mono text-h1-compact sm:text-h1-compact lg:text-h1 font-(--ws-text-h1-compact-font-weight) lg:font-(--ws-text-h1-font-weight) text-text',
    description: 'font-sans text-lead text-text-secondary',
  },
}
