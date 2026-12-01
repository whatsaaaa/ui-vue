import { type ByColor, byColor } from './shared.ts'

/*
 * A separator: a rule in the border color, as decorative as the line between a card's parts,
 * and a word on it in the system's overline, as a divider's word is, in the secondary text: or,
 * Payment. Its icon is the system's icon size, in the same color.
 *
 * The rule is a border, which forced colors keep, in the text color, CanvasText: the line stays
 * where the fill of a part would be gone.
 *
 * The system has three border widths where Nuxt UI's separator has five sizes: xs is the thin
 * one, sm the medium one, and md, lg and xl the thick one. In another color than neutral the
 * rule takes that color's own, a status its hue.
 */

/** The rule in each color. */
const rule: ByColor = {
  primary: 'border-interactive',
  success: 'border-tip',
  info: 'border-note',
  warning: 'border-warning',
  error: 'border-danger',
  neutral: 'border-border',
}

/** Nuxt UI's five sizes, each as the system's border width it draws as. */
const widths = {
  xs: { horizontal: 'border-t-thin', vertical: 'border-s-thin' },
  sm: { horizontal: 'border-t-medium', vertical: 'border-s-medium' },
  md: { horizontal: 'border-t-thick', vertical: 'border-s-thick' },
  lg: { horizontal: 'border-t-thick', vertical: 'border-s-thick' },
  xl: { horizontal: 'border-t-thick', vertical: 'border-s-thick' },
}
const sizes = Object.keys(widths) as (keyof typeof widths)[]

export default {
  slots: {
    // the overline: mono, bold, in capitals and spaced out
    container: 'font-mono font-(--ws-text-overline-font-weight) uppercase text-text-secondary',
    icon: 'size-icon text-text-secondary',
    label: 'text-overline',
  },
  compoundVariants: [
    ...byColor(rule, {}, 'border'),
    { orientation: 'horizontal', position: 'start', class: { container: 'me-(--ws-space-12)' } },
    { orientation: 'horizontal', position: 'center', class: { container: 'mx-(--ws-space-12)' } },
    { orientation: 'horizontal', position: 'end', class: { container: 'ms-(--ws-space-12)' } },
    { orientation: 'vertical', position: 'start', class: { container: 'mb-(--ws-space-8)' } },
    { orientation: 'vertical', position: 'center', class: { container: 'my-(--ws-space-8)' } },
    { orientation: 'vertical', position: 'end', class: { container: 'mt-(--ws-space-8)' } },
    ...sizes.flatMap((size) => [
      { orientation: 'horizontal', size, class: { border: widths[size].horizontal } },
      { orientation: 'vertical', size, class: { border: widths[size].vertical } },
    ]),
  ],
}
