import { forcedEdge, raised, unraised } from './shared.ts'

/*
 * The card of the design system's spec, specs/card.spec.json: a panel of the system, the surface
 * in an edge of the border color with the large radius, its parts apart by a line of the same
 * color. Its title is a minor heading in mono. The spec's one kind is Nuxt UI's outline; the
 * other variants keep working on the roles, outside the spec.
 *
 * The edge is a border, not Nuxt UI's ring, so that forced colors keep it, the subtle card's too.
 * The soft and solid cards, which draw none, have one of the same width in no color: a border
 * takes room where a ring did not, and without it they would be shorter than the others and their
 * content a pixel off theirs. The soft card's is on its top and bottom only, so that its lines
 * between its parts reach the edge of its fill; across, its content sits a pixel nearer its sides
 * than an outlined card's, which is accepted. In forced colors every card is outlined all round.
 *
 * The subtle and soft cards are on the raised color, the fill of the neutral tag and of an avatar
 * without an image, which have an edge there; the outlined and solid ones take it off for what
 * they hold, as they can lie on a raised one (see shared.ts). The panel and the solid panel below
 * say so for the other panels drawn as a card.
 *
 * The lines between the parts are a divider, which draws one under every part but the last, so
 * the body's line takes its color whether a footer follows it or not.
 *
 * The padding is the spec's from 64rem up; below it, as the frame's paddings narrow there too, it
 * is --ws-space-16, and --ws-space-12 for the header's and the footer's padding-block. It is
 * restated at sm: to cancel Nuxt UI's wider one there.
 *
 * The panel, its edges, its title and its description are exported for the other panels drawn
 * as a card, the page card and the page's call to action.
 */

/** The card's edge: a border of the border color, with no ring and no shadow. */
export const cardEdge =
  'border-(length:--ws-border-width-thin) border-border ring-0 [box-shadow:none]'

/** An edge of the same width in no color, for a panel that draws none: it keeps the same size. */
export const cardNoEdge = 'border-(length:--ws-border-width-thin) border-transparent'

/** The panel of the spec: the surface in the card's edge, with the large radius. */
export const cardPanel = `bg-surface text-text ${cardEdge} rounded-lg ${unraised}`

/** The solid panel, outside the spec: the text color, its words in the page color. */
export const cardSolid = `bg-text text-bg ${cardNoEdge} ${unraised}`

/** The title: a minor heading in mono. */
export const cardTitle = 'font-mono font-(--ws-text-h4-font-weight) text-h4 text-text'

/** The description: the body's small text in the secondary color. */
export const cardDescription = 'font-sans text-body-sm text-text-secondary'

export default {
  slots: {
    // in forced colors every card is outlined
    root: forcedEdge,
    header:
      'px-(--ws-space-16) py-(--ws-space-12) sm:px-(--ws-space-16) lg:px-(--ws-space-20) lg:py-(--ws-space-16)',
    title: cardTitle,
    description: cardDescription,
    body: 'border-border p-(--ws-space-16) sm:p-(--ws-space-16) lg:p-(--ws-space-20)',
    footer:
      'px-(--ws-space-16) py-(--ws-space-12) sm:px-(--ws-space-16) lg:px-(--ws-space-20) lg:py-(--ws-space-16)',
  },
  variants: {
    variant: {
      solid: {
        root: cardSolid,
        title: 'text-bg',
        description: 'text-bg',
      },
      outline: {
        root: `${cardPanel} divide-y-thin divide-border`,
      },
      soft: {
        root: `bg-raised ${raised} border-y-(length:--ws-border-width-thin) border-transparent divide-y-thin divide-border`,
      },
      subtle: {
        root: `bg-raised ${raised} ${cardEdge} divide-y-thin divide-border`,
      },
    },
  },
}
