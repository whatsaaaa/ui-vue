/*
 * A pagination: a row of the system's buttons, which the button's theme draws, its arrows and its
 * places each a secondary button, an outline around a mono label, square at the control height of
 * its size. Nuxt UI draws the current page as a primary button, where the system allows one
 * primary a view: here it is a secondary button too, through the props Nuxt UI reads from the
 * theme, and marks where you are as the system does, its edge in brand and twice as wide, its
 * number in the text color. The current page of a disabled pagination keeps its wider edge, in
 * the faint color of the rest.
 *
 * In forced colors every button keeps its edge, the button border, and the current page's is in
 * the selection color and twice as wide, so it differs from the others without its color too.
 *
 * On a narrow screen, below the small breakpoint, the row keeps its four arrows and only the
 * current page of its places, so that it fits a phone at every size: the arrows step to the pages
 * the places would show.
 */

/** The current page: the attributes Reka gives its place. */
const current =
  'data-selected:border-(length:--ws-border-width-medium) data-selected:border-brand data-selected:hover:border-brand data-selected:active:border-brand data-selected:text-text forced-colors:data-selected:border-[Highlight] data-selected:disabled:border-(--ws-button-border-disabled) data-selected:disabled:text-(--ws-button-text-disabled) forced-colors:data-selected:disabled:border-[GrayText]'

export default {
  slots: {
    list: 'gap-(--ws-space-4)',
    item: `${current} max-sm:not-data-selected:hidden`,
    // the ellipsis is no button: no edge, in forced colors too, and gone with the places
    ellipsis: 'border-transparent text-text-secondary forced-colors:border-[Canvas] max-sm:hidden',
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
