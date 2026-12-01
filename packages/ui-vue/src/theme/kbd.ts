/*
 * The key cap of the design system's spec, specs/kbd.spec.json: the system's ws-kbd as a
 * component, a mono character in the text color inside an edge of the strong border color, 18 px
 * tall at 11 px type, its height and its least width of its border box, so square for one
 * character. One size and one look, which do not grow with a control: Nuxt UI's sizes, variants
 * and colors, which its tooltips, menus and command palette pass their key caps, all draw it. The
 * text keeps its case, where Nuxt UI's is in capitals.
 *
 * The edge is a border, not Nuxt UI's ring, so that forced colors keep it, in the text color.
 */

/** The cap's height, least width and type, at each of Nuxt UI's sizes. */
const cap = 'h-[1.125rem] min-w-[1.125rem] text-(length:--ws-font-size-11)'

export default {
  base: 'box-border px-(--ws-space-4) rounded-xs border-thin border-solid border-border-strong font-mono font-normal leading-[1] normal-case',
  variants: {
    size: { sm: cap, md: cap, lg: cap },
  },
  compoundVariants: [
    // over every color and variant of Nuxt UI's: no fill and no ring, in the text color
    { class: 'bg-transparent text-text ring-0 [box-shadow:none]' },
  ],
}
