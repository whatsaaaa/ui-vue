import { type ByColor, forcedEdge, text } from './shared.ts'

/*
 * A progress bar: the range's track and fill, which a slider shares, with no thumb. The track
 * is the border color, as decorative as a divider, and the fill up to the value carries it, the
 * interactive color in primary and the system's status fill on a track in the others: the tip,
 * note and warning fills in success, info and warning, the danger color in error and the text
 * color in neutral. Each is at 3:1 or more on the track, and they differ from one another and
 * from primary in both themes: a status's text color is the text color in the light theme, and
 * the tip color the interactive color in both, so neither would. Both are as tall as the range's
 * track at each size, round at the ends. The figure over the bar and the names of the steps are
 * labels, in the mono face, the figure in the secondary text and a step in its color. They read
 * the component tier by name, --ws-range-*, so a change of the tier reaches them.
 *
 * Forced colors paint every background in the page color, so the fill would be gone. The track
 * is the page, Canvas, with an edge in the text color, CanvasText, and the fill is in Highlight,
 * which forced-color-adjust: none keeps. The slider's spec fills its track in CanvasText, where
 * its thumb marks the value: a progress bar has no thumb, and in some contrast themes Highlight
 * is close to CanvasText, where both stand apart from Canvas in every one.
 *
 * The fill moves to a new value at the base duration, and an indeterminate one slides across
 * the track, only for a reader who has not asked for less motion: Nuxt UI puts its slides in
 * motion-safe and turns the move off in motion-reduce. Asked for less, an indeterminate fill
 * fades in and out in place, a fade and not a movement, as an open list fades in place of
 * growing, so that it still differs from a full one.
 */

/** The fill up to the value, in each color. */
const fill: ByColor = {
  primary: 'bg-(--ws-range-fill-bg-rest)',
  success: 'bg-tip-fill',
  info: 'bg-note-fill',
  warning: 'bg-warning-fill',
  error: 'bg-danger',
  neutral: 'bg-text',
}

/**
 * Nuxt UI's seven sizes, each as the system size it draws as: the system has five, so 2xs draws
 * as xs and 2xl as xl, its track and its type alike.
 */
const drawnAs = {
  '2xs': 'xs',
  xs: 'xs',
  sm: 'sm',
  md: 'md',
  lg: 'lg',
  xl: 'xl',
  '2xl': 'xl',
} as const
const nuxtSizes = Object.keys(drawnAs) as (keyof typeof drawnAs)[]

/** The figure and the names of the steps at each size: a form field's label at that size. */
const labels = {
  xs: { status: 'text-label-sm', steps: 'text-label-sm' },
  sm: { status: 'text-label-sm', steps: 'text-label-sm' },
  md: { status: 'text-label', steps: 'text-label' },
  lg: { status: 'text-label', steps: 'text-label' },
  xl: { status: 'text-label', steps: 'text-label' },
}

/** The track's thickness at each size: its height along the line, its width up the page. */
const along = {
  xs: 'h-(--ws-range-track-height-xs)',
  sm: 'h-(--ws-range-track-height-sm)',
  md: 'h-(--ws-range-track-height-md)',
  lg: 'h-(--ws-range-track-height-lg)',
  xl: 'h-(--ws-range-track-height-xl)',
}
const up = {
  xs: 'w-(--ws-range-track-height-xs)',
  sm: 'w-(--ws-range-track-height-sm)',
  md: 'w-(--ws-range-track-height-md)',
  lg: 'w-(--ws-range-track-height-lg)',
  xl: 'w-(--ws-range-track-height-xl)',
}
const thickness = nuxtSizes.flatMap((size) => [
  { orientation: 'horizontal' as const, size, class: { base: along[drawnAs[size]] } },
  { orientation: 'vertical' as const, size, class: { base: up[drawnAs[size]] } },
])

export default {
  slots: {
    root: 'gap-(--ws-space-8)',
    base: `rounded-(--ws-radius-full) bg-(--ws-range-track-bg-rest) ${forcedEdge} forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none`,
    indicator:
      'rounded-(--ws-radius-full) duration-(--ws-motion-duration-base) ease-standard forced-colors:bg-[Highlight]',
    status: 'font-mono text-text-secondary duration-(--ws-motion-duration-base) ease-standard',
    steps: 'font-mono',
    step: 'ease-standard',
  },
  variants: {
    color: {
      primary: { indicator: fill.primary, steps: text.primary },
      success: { indicator: fill.success, steps: text.success },
      info: { indicator: fill.info, steps: text.info },
      warning: { indicator: fill.warning, steps: text.warning },
      error: { indicator: fill.error, steps: text.error },
      neutral: { indicator: fill.neutral, steps: text.neutral },
    },
    size: Object.fromEntries(nuxtSizes.map((size) => [size, labels[drawnAs[size]]])),
    step: {
      first: { step: 'text-text-secondary' },
    },
  },
  compoundVariants: thickness,
}
