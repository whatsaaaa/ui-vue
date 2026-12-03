import { transition } from './shared.ts'

/*
 * A version of a changelog: its date, its badge, a title and what changed, along a line of dots
 * from 64rem up, where the date stands beside the dot at the start of the line. Its title is a
 * subsection heading in mono, what changed the body's text in the secondary color, and its date
 * a caption in the same color. The line between the version's words and its authors is a border
 * of the border color, which forced colors keep.
 *
 * Nuxt UI centres the version's words in the width it has and draws the date over the start of
 * it, so in less than some 58rem the badge lies over the date. Here the words take the width past
 * the date and a gap, and are centred in that.
 *
 * Its dot has an edge of the border color, a border where Nuxt UI rings it, round a dot of the
 * interactive color, which forced colors paint in the text color, as they would otherwise lose
 * it with its fill. A version that is a link underlines its title under the pointer, and the
 * focus ring is the system's, around the title and around its image, which is a link too; its
 * image grows a little under the pointer or the focus, only for a reader who has not asked for
 * less motion, so the ring shows the image's focus with or without it.
 */

/** The system's focus ring around a part, as the link inside it has the focus. */
const ringed =
  'outline-interactive has-focus-visible:outline-2 has-focus-visible:outline-solid has-focus-visible:outline-offset-3'

/** An image that grows under the pointer or the focus, only with motion. */
const grows =
  'duration-(--ws-motion-duration-slow) ease-standard group-hover/changelog-version-image:scale-100 group-has-focus-visible/changelog-version-image:scale-100 motion-safe:group-hover/changelog-version-image:scale-105 motion-safe:group-has-focus-visible/changelog-version-image:scale-105'

export default {
  slots: {
    // the words start past the date, which is as wide as Nuxt UI's indicator, w-32, and a gap
    root: 'lg:has-[>[data-slot=indicator]]:ps-[calc(var(--spacing)*32+var(--ws-space-32))]',
    meta: 'gap-(--ws-space-12) mb-(--ws-space-8)',
    date: 'font-mono text-caption text-text-secondary',
    title: 'font-mono text-h3 font-(--ws-text-h3-font-weight) text-text',
    description: 'mt-(--ws-space-4) font-sans text-body text-text-secondary',
    imageWrapper: 'mt-(--ws-space-20)',
    authors: 'gap-x-(--ws-space-16) gap-y-(--ws-space-6)',
    footer: 'border-t-thin border-border pt-(--ws-space-20)',
    indicator: 'gap-(--ws-space-12)',
    dot: 'bg-bg ring-0 border-thin border-border my-(--ws-space-4)',
    dotInner: 'bg-interactive forced-colors:forced-color-adjust-none forced-colors:bg-[CanvasText]',
  },
  variants: {
    body: {
      false: { footer: 'mt-(--ws-space-20)' },
    },
    to: {
      true: {
        title: `${ringed} hover:underline ${transition}`,
        imageWrapper: ringed,
        image: grows,
      },
    },
  },
}
