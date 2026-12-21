/*
 * A timeline: the events of a thing in a row or a column, each an indicator, a date in the
 * secondary text color, a title in the mono label face and a line of words, joined by a line. The
 * indicator is an avatar, the one avatar.ts draws: neutral on the raised color at rest, and, for
 * an event done or under way, on the solid of the timeline's color, a fill the avatar's own edge
 * stays off. The line between two events is the border color, and the timeline's color from the
 * first event to the one under way, or, reversed, from the last.
 *
 * Nuxt UI paints the indicator and the line by the state of the event alone, in fills, which
 * forced colors take away: there the indicator of an event done or under way is in the selection's
 * colors, kept as they are, and the line behind is in the selection color and the line ahead gray,
 * which tells the two apart without a color too.
 *
 * Every class is written out whole, for Tailwind, which reads the compiled theme as text.
 */

export default {
  slots: {
    indicator:
      'text-text-secondary forced-colors:group-data-[state=completed]:forced-color-adjust-none forced-colors:group-data-[state=completed]:bg-[Highlight] forced-colors:group-data-[state=completed]:text-[HighlightText] forced-colors:group-data-[state=active]:forced-color-adjust-none forced-colors:group-data-[state=active]:bg-[Highlight] forced-colors:group-data-[state=active]:text-[HighlightText]',
    separator:
      'bg-border forced-colors:forced-color-adjust-none forced-colors:bg-[GrayText] forced-colors:group-data-[state=completed]:bg-[Highlight]',
    // an event of a row shrinks below its words, which then wrap where a word is wider than it,
    // as a phone's width asks of three events side by side
    item: 'min-w-0',
    date: 'font-sans text-caption text-text-secondary wrap-anywhere',
    title: 'font-mono font-normal text-label text-text wrap-anywhere',
    description: 'font-sans text-body-sm text-text-secondary wrap-anywhere',
  },
  variants: {
    color: {
      primary: {
        indicator:
          'group-data-[state=completed]:bg-interactive group-data-[state=completed]:text-on-interactive group-data-[state=active]:bg-interactive group-data-[state=active]:text-on-interactive',
      },
      success: {
        indicator:
          'group-data-[state=completed]:bg-tip-text group-data-[state=completed]:text-bg group-data-[state=active]:bg-tip-text group-data-[state=active]:text-bg',
      },
      info: {
        indicator:
          'group-data-[state=completed]:bg-note-text group-data-[state=completed]:text-bg group-data-[state=active]:bg-note-text group-data-[state=active]:text-bg',
      },
      warning: {
        indicator:
          'group-data-[state=completed]:bg-warning-text group-data-[state=completed]:text-bg group-data-[state=active]:bg-warning-text group-data-[state=active]:text-bg',
      },
      error: {
        indicator:
          'group-data-[state=completed]:bg-danger-text group-data-[state=completed]:text-bg group-data-[state=active]:bg-danger-text group-data-[state=active]:text-bg',
      },
      neutral: {
        indicator:
          'group-data-[state=completed]:bg-text group-data-[state=completed]:text-bg group-data-[state=active]:bg-text group-data-[state=active]:text-bg',
      },
    },
  },
  compoundVariants: [
    {
      color: 'primary',
      reverse: false,
      class: { separator: 'group-data-[state=completed]:bg-interactive' },
    },
    {
      color: 'primary',
      reverse: true,
      class: {
        separator:
          'group-data-[state=active]:bg-interactive group-data-[state=completed]:bg-interactive forced-colors:group-data-[state=active]:bg-[Highlight]',
      },
    },
    {
      color: 'success',
      reverse: false,
      class: { separator: 'group-data-[state=completed]:bg-tip-text' },
    },
    {
      color: 'success',
      reverse: true,
      class: {
        separator:
          'group-data-[state=active]:bg-tip-text group-data-[state=completed]:bg-tip-text forced-colors:group-data-[state=active]:bg-[Highlight]',
      },
    },
    {
      color: 'info',
      reverse: false,
      class: { separator: 'group-data-[state=completed]:bg-note-text' },
    },
    {
      color: 'info',
      reverse: true,
      class: {
        separator:
          'group-data-[state=active]:bg-note-text group-data-[state=completed]:bg-note-text forced-colors:group-data-[state=active]:bg-[Highlight]',
      },
    },
    {
      color: 'warning',
      reverse: false,
      class: { separator: 'group-data-[state=completed]:bg-warning-text' },
    },
    {
      color: 'warning',
      reverse: true,
      class: {
        separator:
          'group-data-[state=active]:bg-warning-text group-data-[state=completed]:bg-warning-text forced-colors:group-data-[state=active]:bg-[Highlight]',
      },
    },
    {
      color: 'error',
      reverse: false,
      class: { separator: 'group-data-[state=completed]:bg-danger-text' },
    },
    {
      color: 'error',
      reverse: true,
      class: {
        separator:
          'group-data-[state=active]:bg-danger-text group-data-[state=completed]:bg-danger-text forced-colors:group-data-[state=active]:bg-[Highlight]',
      },
    },
    {
      color: 'neutral',
      reverse: false,
      class: { separator: 'group-data-[state=completed]:bg-text' },
    },
    {
      color: 'neutral',
      reverse: true,
      class: {
        separator:
          'group-data-[state=active]:bg-text group-data-[state=completed]:bg-text forced-colors:group-data-[state=active]:bg-[Highlight]',
      },
    },
  ],
}
