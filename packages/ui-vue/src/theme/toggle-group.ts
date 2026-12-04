/*
 * The design system's segmented control, ws-segmented, as the toggle group spec draws it,
 * specs/toggle-group.spec.json: toggles in a row that share their edges, each a mono label after
 * its icon in the secondary text color, edged in the field border. The pressed toggle is raised,
 * in the text color, with an edge of the interactive color twice as thick: its border and an
 * inset shadow of the same width, so its label keeps its place. Under the pointer a toggle is
 * raised with an edge of the secondary text color; disabled, its edge and its label are faint.
 *
 * Each toggle is a UButton, which the button's theme sizes: its height, gap and icon are the
 * toggle's at each size. The toggle group passes its theme no size, so the button's sizes also
 * give the toggle's own padding and type in variables, --toggle-padding-inline and the others,
 * which the toggle reads here. The rest of the button's look, its kind and its pressed kind, is
 * drawn over: these classes are the button's last.
 *
 * The spec's look is a row of attached toggles, `attached`: two share the line between them,
 * and the one under the pointer, pressed or with the focus draws it over its neighbor. Toggles
 * apart, and toggles in a column, keep working outside the spec.
 */

/**
 * A toggle: the mono label, its padding and type at its size, and its colors at rest, which
 * change at once, as the segmented control's do, where a button's fade.
 */
const toggle =
  'font-mono font-normal px-(--toggle-padding-inline) text-(length:--toggle-font-size) leading-(--toggle-line-height) bg-transparent no-fill border-field-border text-text-secondary transition-none'

/** Under the pointer, and pressed by it: raised, in the text color, edged in the secondary one. */
const hover =
  'hover:bg-raised hover:raised-fill hover:border-text-secondary hover:text-text active:bg-raised active:raised-fill active:border-text-secondary active:text-text'

/**
 * Pressed: raised, in the text color, with the interactive edge twice as thick, over the
 * pointer's. A disabled toggle is faint, pressed too, and keeps its inset edge, as ws-segmented's.
 */
const pressed =
  'aria-pressed:enabled:bg-raised aria-pressed:enabled:raised-fill aria-pressed:enabled:border-interactive aria-pressed:enabled:text-text aria-pressed:[box-shadow:inset_0_0_0_var(--ws-border-width-thin)_var(--ws-color-interactive)]'

const disabled =
  'disabled:bg-transparent disabled:no-fill disabled:border-text-faint disabled:text-text-faint'

/**
 * In forced colors the pressed toggle takes the selection's colors, kept as they are, its icon
 * too, and drops the inset shadow, which kept colors would keep: forced colors paint every fill
 * in the page color, and every toggle would look alike. A disabled one is gray, as a disabled
 * button is.
 */
const forcedPressed =
  'forced-colors:aria-pressed:enabled:bg-[Highlight] forced-colors:aria-pressed:enabled:border-[Highlight] forced-colors:aria-pressed:enabled:text-[HighlightText] forced-colors:aria-pressed:outline-[Highlight] forced-colors:aria-pressed:enabled:forced-color-adjust-none forced-colors:aria-pressed:[box-shadow:none] forced-colors:aria-pressed:enabled:[&>[data-slot=leadingIcon]:not(svg)]:bg-[HighlightText] forced-colors:aria-pressed:enabled:[&>[data-slot=trailingIcon]:not(svg)]:bg-[HighlightText]'

/**
 * Which toggle draws the line two share: the one under the pointer over its neighbors, the
 * pressed one over it, and the one with the focus over all, so its ring shows whole. Nuxt UI
 * raises the pressed one by its data-state, which these replace.
 */
const over =
  'hover:z-1 data-[state=on]:z-2 focus-visible:z-3 data-[state=on]:focus-visible:z-3 disabled:z-0'

export default {
  slots: {
    item: `${toggle} ${hover} ${pressed} ${disabled} ${forcedPressed}`,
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
