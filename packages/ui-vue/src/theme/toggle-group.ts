import { toggleLook } from './toggle.ts'

/*
 * The design system's segmented control, ws-segmented, as the toggle group spec draws it,
 * specs/toggle-group.spec.json: toggles in a row that share their edges, each a mono label after
 * its icon in the secondary text color, edged in the field border. The pressed toggle is raised,
 * in the text color, with an edge of the interactive color twice as thick: its border and an
 * inset shadow of the same width, so its label keeps its place. Under the pointer a toggle is
 * raised with an edge of the secondary text color; disabled, its edge and its label are faint.
 *
 * Each toggle is drawn as the toggle is, toggle.ts: its look is shared, and the toggle group adds
 * the row, in which the toggles share their edges.
 *
 * The spec's look is a row of attached toggles, `attached`: two share the line between them,
 * and the one under the pointer, pressed or with the focus draws it over its neighbor. Toggles
 * apart, and toggles in a column, keep working outside the spec.
 */

/**
 * Which toggle draws the line two share: the one under the pointer over its neighbors, the
 * pressed one over it, and the one with the focus over all, so its ring shows whole. Nuxt UI
 * raises the pressed one by its data-state, which these replace.
 */
const over =
  'hover:z-1 data-[state=on]:z-2 focus-visible:z-3 data-[state=on]:focus-visible:z-3 disabled:z-0'

export default {
  slots: {
    item: toggleLook,
  },
  variants: {
    fieldGroup: {
      horizontal: { item: over },
      vertical: { item: over },
    },
  },
  // Attached, each toggle after the first starts an edge's width back, over the one before. A
  // compound variant, so that it comes after the orientation's gap: merged with this theme, the
  // variants of Nuxt UI's come after those named here, and its own gap-0 before that gap.
  compoundVariants: [
    { fieldGroup: 'horizontal', class: { root: 'gap-0 -space-x-(--ws-border-width-thin)' } },
    { fieldGroup: 'vertical', class: { root: 'gap-0 -space-y-(--ws-border-width-thin)' } },
  ],
}
