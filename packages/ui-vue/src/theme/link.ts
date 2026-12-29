import { focusRing, transition } from './shared.ts'

/*
 * A link, as the design system draws one: in the interactive color and underlined, the line a
 * pixel thick, set off by a fifth of the type, and twice as thick under the pointer, with the
 * system's focus ring. It takes the type of the text it is in. Where what it is in sets
 * --link-text, as a chosen row of a table does, it is in that color instead: on the selection
 * color the interactive color reads at 4.41:1 in the light theme, button.ts says more.
 *
 * The link to the page it is on marks where you are, as the system does: its words in the text
 * color over a line of the brand color, twice as thick. In forced colors the line takes the
 * selection color, and stays twice as thick, so that the link differs from the others without
 * its color too. In a chosen row of a table, which is Highlight there, the line is the row's
 * HighlightText instead, table.ts says more.
 *
 * A disabled link is faint and has no line, as a disabled quiet button: gray in forced colors.
 */
export default {
  base: `underline decoration-1 underline-offset-[0.2em] ${focusRing}`,
  variants: {
    active: {
      true: 'text-text decoration-brand decoration-2 forced-colors:decoration-[Highlight]',
      false: 'text-(--link-text,var(--ws-color-interactive))',
    },
    disabled: {
      true: 'cursor-not-allowed opacity-100 text-text-faint no-underline forced-colors:text-[GrayText]',
    },
  },
  compoundVariants: [
    // Nuxt UI turns a link to the text color under the pointer: it keeps its color, and its line
    // thickens.
    {
      active: false,
      disabled: false,
      class: `hover:text-(--link-text,var(--ws-color-interactive)) hover:decoration-2 ${transition}`,
    },
  ],
}
