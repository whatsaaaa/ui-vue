import { outlineTagEdge, outlineTagSizes } from './badge.ts'
import { focusRing, noPanelEdge, panelEdge, panelNoEdge, transition } from './shared.ts'

/*
 * A blog post: a panel of the system, as a card is, with an image over its title, a date and the
 * authors. Its variants are the card's panels: outline, the default, the surface in an edge of
 * the border color, subtle the raised color in the same edge, soft the raised color alone. Ghost
 * and naked have no panel, and their image has the edge of the border color where Nuxt UI lifts it
 * off the page with a shadow. Every edge is a border, not Nuxt UI's ring, so that forced colors
 * keep it. What draws none has one of the same width in no color, so that the edge takes the same
 * room in every variant: the soft panel's is in the text color in forced colors, where its fill is
 * gone, and the ghost and naked ones' in the page color, as they have no panel.
 *
 * Its title is a subsection heading in mono, its description the body's small text and its date
 * a caption, both in the secondary text. Its badge is the tag, a tint under its text, the badge's
 * subtle kind without its ring. On the subtle and soft panels, whose raised color is the neutral
 * tag's own tint, it has the outlined tag's edge, in the border color, and its room, at the
 * badge's default size, md, so that it still reads as a tag there: its fill and its words stay
 * the badge's, so a badge given a color keeps its tint. The outlined tag's room makes a subtle or
 * soft post a little taller than the others. A horizontal post on a panel keeps its words off the
 * panel's edge from 64rem up, where Nuxt UI runs them to it: at its end, and at its start where
 * it has no image. A post that is a link changes no color under the pointer: its title is
 * underlined, as a link's words are, and its image grows a little, only for a reader who has not
 * asked for less motion. The focus ring is the system's, around the post, and around an author's
 * picture that is a link.
 */

/** An image that grows under the pointer, only with motion: Nuxt UI grows it with or without. */
const grows =
  'duration-(--ws-motion-duration-slow) ease-standard group-hover/blog-post:scale-100 motion-safe:group-hover/blog-post:scale-110'

/** A badge's edge and room on a raised panel: the outlined tag's, at the badge's default size. */
const raisedBadge = `border-border ${outlineTagEdge} ${outlineTagSizes.md}`

/** The date and the description in the secondary text, where Nuxt UI's variants tone them. */
const secondary = { date: 'text-text-secondary', description: 'text-text-secondary' }

export default {
  slots: {
    title: 'font-mono text-h3 font-(--ws-text-h3-font-weight) text-text',
    description: 'mt-(--ws-space-4) font-sans text-body-sm',
    authors: 'pt-(--ws-space-16) gap-x-(--ws-space-12) gap-y-(--ws-space-6)',
    meta: 'gap-(--ws-space-8) mb-(--ws-space-8)',
    date: 'font-mono text-caption',
    badge: 'ring-0',
  },
  variants: {
    orientation: {
      horizontal: {
        root: 'gap-x-(--ws-space-32)',
        body: 'p-(--ws-space-16) sm:p-(--ws-space-16) lg:px-0 lg:py-(--ws-space-20)',
      },
      vertical: {
        body: 'p-(--ws-space-16) sm:p-(--ws-space-16) lg:p-(--ws-space-20)',
      },
    },
    variant: {
      outline: {
        root: `bg-surface ${panelEdge}`,
        ...secondary,
      },
      soft: {
        root: `bg-raised ${panelNoEdge}`,
        ...secondary,
        badge: raisedBadge,
      },
      subtle: {
        root: `bg-raised ${panelEdge}`,
        ...secondary,
        badge: raisedBadge,
      },
      ghost: {
        root: noPanelEdge,
        ...secondary,
        header: `rounded-lg ${panelEdge}`,
      },
      naked: {
        root: noPanelEdge,
        ...secondary,
        header: `rounded-lg ${panelEdge}`,
      },
    },
    to: {
      true: {
        root: `outline-interactive has-[>a:focus-visible]:outline-2 has-[>a:focus-visible]:outline-solid has-[>a:focus-visible]:outline-offset-3 ${transition}`,
        title: 'group-hover/blog-post:underline',
        image: grows,
        avatar: `${focusRing} duration-(--ws-motion-duration-fast) ease-standard hover:scale-100 motion-safe:hover:scale-115`,
      },
    },
  },
  compoundVariants: [
    {
      variant: ['outline', 'soft', 'subtle'],
      orientation: 'horizontal',
      class: { body: 'lg:pe-(--ws-space-20)' },
    },
    {
      variant: ['outline', 'soft', 'subtle'],
      orientation: 'horizontal',
      image: false,
      class: { body: 'lg:ps-(--ws-space-20)' },
    },
    // a link keeps its fill under the pointer
    { variant: 'outline', to: true, class: { root: 'hover:bg-surface' } },
    { variant: ['soft', 'subtle'], to: true, class: { root: 'hover:bg-raised' } },
    { variant: 'ghost', to: true, class: { root: 'hover:bg-transparent' } },
    // and its image its corners
    {
      variant: 'ghost',
      to: true,
      orientation: 'vertical',
      class: { header: 'group-hover/blog-post:rounded-b-lg' },
    },
    {
      variant: 'ghost',
      to: true,
      orientation: 'horizontal',
      class: { header: 'group-hover/blog-post:rounded-e-lg' },
    },
    {
      orientation: 'vertical',
      image: false,
      variant: 'naked',
      class: { body: 'p-0 sm:p-0 lg:p-0' },
    },
  ],
}
