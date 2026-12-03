/*
 * A pagination: a row of the system's buttons, which the button's theme draws, its arrows and its
 * places each a secondary button, an outline around a mono label, square at the control height of
 * its size. Nuxt UI draws the current page as a primary button, where the system allows one
 * primary a view: here it is a secondary button too, through the props Nuxt UI reads from the
 * theme, and marks where you are as the system does, its edge in brand and twice as wide, its
 * number in the text color. The current page of a disabled pagination keeps its wider edge, in
 * the faint color of the rest. The mark is the secondary button's: an app that gives the current
 * page another active color or variant has that button there, as the button draws it.
 *
 * In forced colors every button keeps its edge, the button border, and the current page's is in
 * the selection color and twice as wide, whichever button it is, so it differs from the others
 * without its color too.
 *
 * On a narrow screen, below the small breakpoint, a row with its arrows keeps them and only the
 * current page of its places, so that it fits a phone at every size: the arrows step to the pages
 * the places would show. A row without them keeps every place, and wraps where they do not fit.
 */

/**
 * The current page, by the attributes Reka gives its place: the secondary button's edge, which it
 * reads from the tier by name, in brand at rest, under the pointer and pressed, and twice as wide.
 * The secondary button draws its number in the text color already.
 */
const current =
  'data-selected:[--ws-button-secondary-border-rest:var(--ws-color-brand)] data-selected:[--ws-button-secondary-border-hover:var(--ws-color-brand)] data-selected:[--ws-button-secondary-border-active:var(--ws-color-brand)] data-selected:[--button-secondary-edge-width:var(--ws-border-width-medium)] forced-colors:data-selected:border-(length:--ws-border-width-medium) forced-colors:data-selected:border-[Highlight] forced-colors:data-selected:disabled:border-[GrayText]'

export default {
  slots: {
    list: 'flex-wrap gap-(--ws-space-4)',
    // the places but the current one go on a narrow screen, where the row has its arrows
    item: `${current} max-sm:in-[[data-slot=list]:has(>[data-slot=prev]~[data-slot=next])]:not-data-selected:hidden`,
    // the ellipsis is no button: no edge, in forced colors too, and gone with the places
    ellipsis:
      'border-transparent text-text-secondary forced-colors:border-[Canvas] max-sm:in-[[data-slot=list]:has(>[data-slot=prev]~[data-slot=next])]:hidden',
  },
  /*
   * Props, not variants: Nuxt UI reads a component's props from the defaults of its theme, where
   * the app does not pass them.
   */
  defaultVariants: {
    activeColor: 'neutral',
    activeVariant: 'outline',
  },
}
