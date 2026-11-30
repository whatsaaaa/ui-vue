import { type ByColor, focusRing } from './shared.ts'

/*
 * A thumb on a track and a fill, as the design system's slider spec draws them,
 * specs/slider.spec.json, on the range group of the component tier, --ws-range-*: the track in
 * the border color, the fill up to the value in the interactive color, and the thumb a circle on
 * the page color, as large as a checkbox's box of its size, with an edge of the interactive color
 * twice the thin width. Disabled, the fill and the edge are faint and the slider keeps its value.
 *
 * The thumb's edge is a border, not Nuxt UI's ring, so that forced colors keep it. There the
 * track and the fill keep their colors, the text color and the selection's, so that the slider
 * does not vanish, and both are gray when it is disabled.
 */

/** The fill and the thumb's edge, by the color. The spec's color is primary, which reads the tier. */
const range: ByColor = {
  primary: 'bg-(--ws-range-fill-bg-rest)',
  success: 'bg-tip-text',
  info: 'bg-note-text',
  warning: 'bg-warning-text',
  error: 'bg-danger-text',
  neutral: 'bg-text',
}
const edge: ByColor = {
  primary: 'border-(--ws-range-thumb-border-rest)',
  success: 'border-tip-text',
  info: 'border-note-text',
  warning: 'border-warning-text',
  error: 'border-danger-text',
  neutral: 'border-text',
}

/** The track's height at each size, along the line; across it for a slider in a column. */
const horizontal = {
  xs: 'h-(--ws-range-track-height-xs)',
  sm: 'h-(--ws-range-track-height-sm)',
  md: 'h-(--ws-range-track-height-md)',
  lg: 'h-(--ws-range-track-height-lg)',
  xl: 'h-(--ws-range-track-height-xl)',
}
const vertical = {
  xs: 'w-(--ws-range-track-height-xs)',
  sm: 'w-(--ws-range-track-height-sm)',
  md: 'w-(--ws-range-track-height-md)',
  lg: 'w-(--ws-range-track-height-lg)',
  xl: 'w-(--ws-range-track-height-xl)',
}

export default {
  slots: {
    track:
      'bg-(--ws-range-track-bg-rest) rounded-(--ws-radius-full) forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none',
    range:
      'rounded-(--ws-radius-full) forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none',
    thumb:
      'bg-(--ws-range-thumb-bg-rest) rounded-(--ws-radius-full) ring-0 border-(length:--ws-border-width-medium) border-solid',
  },
  variants: {
    color: {
      primary: { range: range.primary, thumb: edge.primary },
      success: { range: range.success, thumb: edge.success },
      info: { range: range.info, thumb: edge.info },
      warning: { range: range.warning, thumb: edge.warning },
      error: { range: range.error, thumb: edge.error },
      neutral: { range: range.neutral, thumb: edge.neutral },
    },
    size: {
      xs: { thumb: 'size-(--ws-range-thumb-size-xs)' },
      sm: { thumb: 'size-(--ws-range-thumb-size-sm)' },
      md: { thumb: 'size-(--ws-range-thumb-size-md)' },
      lg: { thumb: 'size-(--ws-range-thumb-size-lg)' },
      xl: { thumb: 'size-(--ws-range-thumb-size-xl)' },
    },
    disabled: {
      true: {
        root: 'opacity-100',
        track: 'forced-colors:bg-[GrayText]',
        range: 'forced-colors:bg-[GrayText]',
        thumb: 'forced-colors:border-[GrayText]',
      },
    },
  },
  compoundVariants: [
    ...(['xs', 'sm', 'md', 'lg', 'xl'] as const).flatMap((size) => [
      { orientation: 'horizontal', size, class: { track: horizontal[size] } },
      { orientation: 'vertical', size, class: { track: vertical[size] } },
    ]),
    // A disabled slider's fill and edge are faint, whatever its color: after the colors.
    {
      disabled: true,
      class: {
        range: 'bg-(--ws-range-fill-bg-disabled)',
        thumb: 'border-(--ws-range-thumb-border-disabled)',
      },
    },
    // Nuxt UI tints the focus outline with the color and widens it: the ring is the system's.
    { class: { thumb: focusRing } },
  ],
}
