import { cardEdge, cardNoEdge, cardPanel, cardSolid } from './card.ts'
import { forcedEdge, raised, sectionDescription, sectionTitle } from './shared.ts'

/*
 * A call to action: a block of a landing page with a title, a sentence and buttons, on a panel
 * drawn as a card's. Its title is a section heading in mono, its compact size below 64rem, and
 * its sentence the lead in the secondary color.
 *
 * Outline, the default, is the card's panel: the surface in an edge of the border color with the
 * large radius, a border, with no ring. Subtle is on the raised color in the same edge, soft on
 * the raised color alone, naked has no panel, and solid is the text color with its words in the
 * page color, as a solid card's: the system has no inverted panel, so solid is outside it, as
 * the card has it. The soft, solid and naked ones, which draw no edge, have one of the same width
 * in no color, so that every variant is one size. In forced colors the soft and solid ones, whose
 * fill is gone, take an edge in the text color; the naked one, which has no panel, keeps none.
 * On the subtle and soft ones, of the raised color, a neutral tag and an avatar without an image
 * have an edge (see shared.ts).
 */
export default {
  slots: {
    root: 'rounded-lg',
    title: sectionTitle,
    description: sectionDescription,
  },
  variants: {
    variant: {
      solid: {
        root: `${cardSolid} ${forcedEdge}`,
        title: 'text-bg',
        description: 'text-bg',
      },
      outline: {
        root: cardPanel,
        description: 'text-text-secondary',
      },
      soft: {
        root: `bg-raised ${raised} ${cardNoEdge} ${forcedEdge}`,
        description: 'text-text-secondary',
      },
      subtle: {
        root: `bg-raised ${raised} ${cardEdge}`,
        description: 'text-text-secondary',
      },
      naked: {
        root: `${cardNoEdge} forced-colors:border-[Canvas]`,
        description: 'text-text-secondary',
      },
    },
  },
}
