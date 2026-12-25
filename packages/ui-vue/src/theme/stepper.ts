/*
 * The stepper of the design system's spec, specs/stepper.spec.json: the steps of a form of
 * several pages in a row that wraps, each a number in a circle before its title in the mono label
 * face, with no line between them. The current step is on the brand fill, as the system marks
 * where you are, with a semibold title, and a done step shows a tick in place of its number. One
 * size and one look: Nuxt UI's sizes and colors all draw it. A column, orientation="vertical",
 * keeps working with the same circle, its steps joined by Nuxt UI's line, outside the spec.
 *
 * Nuxt UI's button around the circle, the trigger, draws nothing of its own: the circle is the
 * indicator in it, and the focus ring is drawn around the whole step, its circle and its title.
 * The tick is the system's check, the icon the spec names, drawn as a mask before the number, which
 * a done step pushes out of its circle: Nuxt UI draws a step's icon only where the app passes one
 * for it, whatever its state.
 *
 * In forced colors the circle's edge is a border, the current step's circle is in the selection
 * colors, kept as they are, an icon in it too, and a done step's tick is in the color of a
 * button's text.
 */

/** The look of every size: one circle, the tick at the icon size and the label style. */
const oneSize = {
  trigger: 'size-auto',
  icon: 'size-icon',
  title: 'text-label',
  description: 'text-body-sm',
  wrapper: 'mt-0',
}

/** The trigger takes no color of its own, whatever the stepper's color. */
const noColor = {
  trigger:
    'group-data-[state=completed]:bg-transparent group-data-[state=active]:bg-transparent outline-transparent',
}

export default {
  slots: {
    trigger: 'rounded-(--ws-radius-full) bg-transparent focus-visible:outline-none',
    icon: 'forced-colors:group-data-[state=active]:not-[svg]:bg-[HighlightText]',
    indicator: [
      'relative size-step shrink-0 overflow-hidden rounded-(--ws-radius-full) border-thin border-solid border-field-border bg-transparent text-text-secondary font-mono text-label-sm font-bold',
      // the pointer on a step that can be gone to, one that is not current
      'group-[:not([data-disabled])]:group-hover:group-data-[state=inactive]:text-text',
      // the current step on the brand fill, in the selection colors in forced colors
      'group-data-[state=active]:bg-brand-fill group-data-[state=active]:border-brand-fill group-data-[state=active]:text-on-brand',
      'forced-colors:group-data-[state=active]:forced-color-adjust-none forced-colors:group-data-[state=active]:bg-[Highlight] forced-colors:group-data-[state=active]:border-[Highlight] forced-colors:group-data-[state=active]:text-[HighlightText]',
      // a done step: the number out of the circle, the tick over it in the text color, in the
      // color of a button's text in forced colors
      'group-data-[state=completed]:text-text group-data-[state=completed]:justify-start group-data-[state=completed]:ps-[calc(var(--ws-size-step)-2*var(--ws-border-width-thin))]',
      "group-data-[state=completed]:before:content-[''] group-data-[state=completed]:before:absolute group-data-[state=completed]:before:inset-0 group-data-[state=completed]:before:m-auto group-data-[state=completed]:before:size-icon group-data-[state=completed]:before:bg-current group-data-[state=completed]:before:mask-(--ws-icon-check) group-data-[state=completed]:before:mask-center group-data-[state=completed]:before:mask-no-repeat group-data-[state=completed]:before:mask-size-(--ws-size-icon) forced-colors:group-data-[state=completed]:before:bg-[ButtonText]",
    ].join(' '),
    title: [
      'font-mono font-normal text-text-secondary',
      'group-[:not([data-disabled])]:group-hover:text-text',
      'group-data-[state=active]:text-text group-data-[state=active]:font-semibold',
    ].join(' '),
    description: 'font-sans text-text-secondary',
  },
  variants: {
    orientation: {
      horizontal: {
        header: 'flex-wrap gap-x-(--ws-space-24) gap-y-(--ws-space-12)',
        // the step with the focus ringed whole, its circle and its title
        item: 'flex w-auto items-center gap-x-(--ws-space-8) text-start rounded-xs outline-interactive has-focus-visible:outline-(length:--ws-border-width-medium) has-focus-visible:outline-solid has-focus-visible:outline-offset-3',
        container: 'block',
        separator: 'hidden',
        wrapper: 'mt-0',
      },
      vertical: {
        item: 'rounded-xs outline-interactive has-focus-visible:outline-(length:--ws-border-width-medium) has-focus-visible:outline-solid has-focus-visible:outline-offset-3',
      },
    },
    size: {
      xs: oneSize,
      sm: oneSize,
      md: oneSize,
      lg: oneSize,
      xl: oneSize,
    },
    color: {
      primary: noColor,
      success: noColor,
      info: noColor,
      warning: noColor,
      error: noColor,
      neutral: noColor,
    },
  },
  compoundVariants: [
    // the line of a column from under the circle, which is smaller than Nuxt UI's at every size
    {
      orientation: 'vertical',
      size: ['xs', 'sm', 'md', 'lg', 'xl'],
      class: { separator: 'top-[calc(var(--ws-size-step)+6px)]', item: 'gap-(--ws-space-8)' },
    },
  ],
}
