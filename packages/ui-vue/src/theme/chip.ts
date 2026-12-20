import { byColor, solid } from './shared.ts'

/*
 * A chip: a dot on a corner of what it marks, or standing alone, in the color of a status solid:
 * the fill of a status is its text color, and the page color reads on it, as on every solid of the
 * themes. Its nine sizes are Nuxt UI's, a dot from 4 to 12 px.
 *
 * With a count in it a chip grows to hold the text, which the system sets in its smallest text
 * style in mono, so the dot's size is the least it is: its height and its padding-inline, and a
 * count of two figures is wider.
 *
 * The chip is cut out of what it lies on by a rim in the page color, an outline: Nuxt UI draws a
 * ring, a box shadow, which forced colors take away. In forced colors the fill is gone too, so the
 * chip is painted in the text color and its count in the page's, kept as they are, which keeps it
 * a dot over what it marks, apart by its rim in the page color.
 */

/** Nuxt UI's nine sizes. */
const sizes = ['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']

export default {
  slots: {
    base: 'ring-0 outline-solid outline-(length:--ws-border-width-medium) outline-bg font-mono font-normal leading-none not-empty:min-h-(--ws-space-16) not-empty:min-w-(--ws-space-16) not-empty:px-(--ws-space-4) forced-colors:forced-color-adjust-none forced-colors:bg-[CanvasText] forced-colors:text-[Canvas] forced-colors:outline-[Canvas]',
  },
  compoundVariants: [
    // Nuxt UI sets the type of each size in pixels, in its sizes, which a compound variant, merged
    // after them, replaces at every size
    { size: sizes, class: { base: 'text-caption' } },
    ...byColor(solid, {}, 'base'),
  ],
}
