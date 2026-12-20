/*
 * The design system's toggle, as the toggle group spec draws a toggle of its segmented control,
 * specs/toggle-group.spec.json, without the row: a mono label after its icon in the secondary
 * text color, edged in the field border. Pressed, it is raised, in the text color, with an edge
 * of the interactive color twice as thick: its border and an inset shadow of the same width, so
 * its label keeps its place. Under the pointer it is raised with an edge of the secondary text
 * color; disabled, its edge and its label are faint. The spec has no toggle apart from a group:
 * this is the toggle group's toggle on its own, and toggle-group.ts takes its look from here.
 *
 * A toggle is a UButton, which the button's theme sizes: its height, gap and icon are the
 * toggle's at each size. Its own padding and type come from variables the button's sizes set,
 * --toggle-padding-inline and the others, which the toggle reads here. The rest of the button's
 * look, its kind and its pressed kind, is drawn over: these classes are the button's last.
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

/** What draws a toggle, alone or in a toggle group. */
export const toggleLook = `${toggle} ${hover} ${pressed} ${disabled} ${forcedPressed}`

export default {
  base: toggleLook,
}
