/*
 * A calendar: a month's days in a grid, a day a small control, under a heading of the month and
 * weekday names in the mono label face, the weekdays in the overline style at the two smallest
 * sizes and in the caption, small label and label styles at the three above. Its arrows are
 * buttons, which the button's theme draws. The days keep Nuxt UI's sizes, 24 to 40 px, which a
 * grid of seven needs to fit a phone, in the system's text styles.
 *
 * A day under the pointer or the arrow keys is on the raised color, as a menu item is, said in
 * each variant's compound variants, where Nuxt UI says its own, which they replace. A chosen
 * day is by its variant and color, as the other components mark a choice: solid on the color's
 * fill, soft on its tint under its text color, outline in an edge of its color, subtle in both.
 * Today, when it is not chosen, is in the color's text color and underlined, so that it is not
 * marked by color alone. A day outside the month is in the secondary text color, and one that
 * is disabled is faint, and one that is unavailable is faint and struck through.
 *
 * Every day has a thin edge, in no color but a chosen outline's, so that the days are one size
 * whether chosen or not; in forced colors a day's edge is in the page color, and a chosen one is
 * in the selection's colors, kept as they are, which tells it from the others without a color
 * too. The focus is the system's ring, two pixels, three out from the day, as everywhere: it
 * reaches a pixel into the next day, which a ring inside a chosen day, in the color of its fill,
 * would not.
 *
 * Every class is written out whole, for Tailwind, which reads the compiled theme as text.
 */

const sizeType = (heading: string, head: string, cell: string) => ({
  headingLabel: heading,
  headCell: head,
  headCellWeek: head,
  cell,
  cellWeek: cell,
})

export default {
  slots: {
    headingLabel: 'font-mono font-normal text-text',
    headCell: 'font-mono font-normal uppercase text-text-secondary',
    headCellWeek: 'font-mono font-normal uppercase text-text-secondary',
    cell: 'font-mono',
    cellWeek: 'font-mono text-text-secondary',
    cellTrigger:
      'border-(length:--ws-border-width-thin) border-transparent forced-colors:border-[Canvas] outline-interactive focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-3 data-disabled:text-text-faint data-unavailable:text-text-faint data-today:font-semibold data-today:underline data-today:decoration-1 data-today:underline-offset-[0.2em] transition-none forced-colors:data-selected:forced-color-adjust-none forced-colors:data-selected:bg-[Highlight] forced-colors:data-selected:border-[Highlight] forced-colors:data-selected:text-[HighlightText] forced-colors:data-disabled:text-[GrayText] forced-colors:data-unavailable:text-[GrayText]',
  },
  variants: {
    color: {
      primary: { headCell: 'text-text-secondary', cellTrigger: 'outline-interactive' },
      success: { headCell: 'text-text-secondary', cellTrigger: 'outline-interactive' },
      info: { headCell: 'text-text-secondary', cellTrigger: 'outline-interactive' },
      warning: { headCell: 'text-text-secondary', cellTrigger: 'outline-interactive' },
      error: { headCell: 'text-text-secondary', cellTrigger: 'outline-interactive' },
      neutral: { headCell: 'text-text-secondary', cellTrigger: 'outline-interactive' },
    },
    size: {
      xs: sizeType('text-caption', 'text-overline', 'text-caption'),
      sm: sizeType('text-label-sm', 'text-overline', 'text-caption'),
      md: sizeType('text-label', 'text-caption', 'text-label-sm'),
      lg: sizeType('text-label', 'text-label-sm', 'text-label'),
      xl: sizeType('text-body-sm', 'text-label', 'text-label'),
    },
    view: {
      day: { cellTrigger: 'rounded-(--ws-radius-full) data-outside-view:text-text-secondary' },
      month: { cellTrigger: 'rounded-(--ws-radius-sm)' },
      year: { cellTrigger: 'rounded-(--ws-radius-sm)' },
    },
  },
  compoundVariants: [
    // a week of xl days, 40 px and 2 px of room each side, is 308 px: wider than the 288 px column
    // of a phone 320 px wide, where they are the size below
    { size: 'xl', view: 'day', class: { cellTrigger: 'max-sm:size-9' } },
    // the header's four xl buttons, 48 px each, would also set the grid's width at 322 px
    { size: 'xl', class: { header: 'max-sm:[&>button]:size-9 max-sm:[&>button]:p-0' } },
    {
      color: 'primary',
      variant: 'solid',
      class: {
        cellTrigger:
          'data-selected:bg-interactive data-selected:other-fill data-selected:text-on-interactive hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill',
      },
    },
    {
      color: 'primary',
      variant: 'outline',
      class: {
        cellTrigger:
          'data-selected:border-interactive data-selected:text-interactive data-selected:bg-transparent hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill data-selected:ring-0',
      },
    },
    {
      color: 'primary',
      variant: 'soft',
      class: {
        cellTrigger:
          'data-selected:bg-tag-bg data-selected:text-tag-text data-selected:other-fill hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill',
      },
    },
    {
      color: 'primary',
      variant: 'subtle',
      class: {
        cellTrigger:
          'data-selected:bg-tag-bg data-selected:text-tag-text data-selected:other-fill data-selected:border-interactive hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill data-selected:ring-0',
      },
    },
    {
      color: 'success',
      variant: 'solid',
      class: {
        cellTrigger:
          'data-selected:bg-tip-text data-selected:other-fill data-selected:text-bg hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill',
      },
    },
    {
      color: 'success',
      variant: 'outline',
      class: {
        cellTrigger:
          'data-selected:border-tip data-selected:text-tip-text data-selected:bg-transparent hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill data-selected:ring-0',
      },
    },
    {
      color: 'success',
      variant: 'soft',
      class: {
        cellTrigger:
          'data-selected:bg-tip-tint data-selected:text-tip-text data-selected:other-fill hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill',
      },
    },
    {
      color: 'success',
      variant: 'subtle',
      class: {
        cellTrigger:
          'data-selected:bg-tip-tint data-selected:text-tip-text data-selected:other-fill data-selected:border-tip hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill data-selected:ring-0',
      },
    },
    {
      color: 'info',
      variant: 'solid',
      class: {
        cellTrigger:
          'data-selected:bg-note-text data-selected:other-fill data-selected:text-bg hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill',
      },
    },
    {
      color: 'info',
      variant: 'outline',
      class: {
        cellTrigger:
          'data-selected:border-note data-selected:text-note-text data-selected:bg-transparent hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill data-selected:ring-0',
      },
    },
    {
      color: 'info',
      variant: 'soft',
      class: {
        cellTrigger:
          'data-selected:bg-note-tint data-selected:text-note-text data-selected:other-fill hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill',
      },
    },
    {
      color: 'info',
      variant: 'subtle',
      class: {
        cellTrigger:
          'data-selected:bg-note-tint data-selected:text-note-text data-selected:other-fill data-selected:border-note hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill data-selected:ring-0',
      },
    },
    {
      color: 'warning',
      variant: 'solid',
      class: {
        cellTrigger:
          'data-selected:bg-warning-text data-selected:other-fill data-selected:text-bg hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill',
      },
    },
    {
      color: 'warning',
      variant: 'outline',
      class: {
        cellTrigger:
          'data-selected:border-warning data-selected:text-warning-text data-selected:bg-transparent hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill data-selected:ring-0',
      },
    },
    {
      color: 'warning',
      variant: 'soft',
      class: {
        cellTrigger:
          'data-selected:bg-warning-tint data-selected:text-warning-text data-selected:other-fill hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill',
      },
    },
    {
      color: 'warning',
      variant: 'subtle',
      class: {
        cellTrigger:
          'data-selected:bg-warning-tint data-selected:text-warning-text data-selected:other-fill data-selected:border-warning hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill data-selected:ring-0',
      },
    },
    {
      color: 'error',
      variant: 'solid',
      class: {
        cellTrigger:
          'data-selected:bg-danger-text data-selected:other-fill data-selected:text-bg hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill',
      },
    },
    {
      color: 'error',
      variant: 'outline',
      class: {
        cellTrigger:
          'data-selected:border-danger data-selected:text-danger-text data-selected:bg-transparent hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill data-selected:ring-0',
      },
    },
    {
      color: 'error',
      variant: 'soft',
      class: {
        cellTrigger:
          'data-selected:bg-danger-tint data-selected:text-danger-text data-selected:other-fill hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill',
      },
    },
    {
      color: 'error',
      variant: 'subtle',
      class: {
        cellTrigger:
          'data-selected:bg-danger-tint data-selected:text-danger-text data-selected:other-fill data-selected:border-danger hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill data-selected:ring-0',
      },
    },
    {
      color: 'neutral',
      variant: 'solid',
      class: {
        cellTrigger:
          'data-selected:bg-text data-selected:other-fill data-selected:text-bg hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill',
      },
    },
    {
      color: 'neutral',
      variant: 'outline',
      class: {
        cellTrigger:
          'data-selected:border-field-border data-selected:text-text data-selected:bg-transparent hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill data-selected:ring-0',
      },
    },
    {
      color: 'neutral',
      variant: 'soft',
      class: {
        cellTrigger:
          'data-selected:bg-selection data-selected:text-text data-selected:other-fill hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill',
      },
    },
    {
      color: 'neutral',
      variant: 'subtle',
      class: {
        cellTrigger:
          'data-selected:bg-selection data-selected:text-text data-selected:other-fill data-selected:border-field-border hover:not-data-selected:bg-raised hover:not-data-selected:raised-fill data-highlighted:bg-raised data-highlighted:raised-fill data-selected:ring-0',
      },
    },
    { color: 'primary', class: { cellTrigger: 'data-today:not-data-selected:text-interactive' } },
    { color: 'success', class: { cellTrigger: 'data-today:not-data-selected:text-tip-text' } },
    { color: 'info', class: { cellTrigger: 'data-today:not-data-selected:text-note-text' } },
    { color: 'warning', class: { cellTrigger: 'data-today:not-data-selected:text-warning-text' } },
    { color: 'error', class: { cellTrigger: 'data-today:not-data-selected:text-danger-text' } },
    { color: 'neutral', class: { cellTrigger: 'data-today:not-data-selected:text-text' } },
  ],
}
