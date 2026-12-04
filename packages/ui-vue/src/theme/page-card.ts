import { cardDescription, cardEdge, cardNoEdge, cardPanel, cardSolid, cardTitle } from './card.ts'
import { type ByColor, byColor, forcedEdge, markIcon, raised, transition } from './shared.ts'

/*
 * A page card: a block of a landing page, an icon, a title and a sentence on a panel, often a
 * link. Its panel is the card's, as the card spec, specs/card.spec.json, draws it: the surface in
 * an edge of the border color with the large radius, a border with no ring and no shadow, and
 * its padding is the card body's. Its title is the card's minor heading in mono, its sentence the
 * body's small text in the secondary color, and its icon a graphic in brand at the system's large
 * icon size.
 *
 * Its variants work on the roles, as the card's other variants do, outside the spec: subtle is on
 * the raised color in the card's edge, soft on the raised color alone, ghost and naked have no
 * panel, naked no padding either, and solid is the text color with its words and its icon in the
 * page color. The system has no inverted panel, so solid is outside it, as the card has it. The
 * ones that draw no edge have one of the same width in no color, so that every variant is one
 * size. In forced colors the soft and solid ones, whose fill is gone, take an edge in the text
 * color; the ghost and naked ones, which have no panel, keep none. On the subtle and soft ones, of
 * the raised color, a neutral tag and an avatar without an image have an edge, and on the ghost
 * and naked ones they have what is around them (see shared.ts).
 *
 * A card that is a link keeps its fill under the pointer and underlines its title, as a link's
 * words are, and shows the system's focus ring around it while its link has the focus. A
 * highlighted card's edge is two pixels of its color, as Nuxt UI's is: its border, and an outline
 * of the border's width just inside it, so that it is no larger than the others. Forced colors
 * keep both, so a highlighted card stays apart there too.
 *
 * The spotlight is a glow of its color that follows the pointer over the card, under a veil of
 * the surface. For a reader who asks for less motion it rests: there is no glow, and the card is
 * its panel.
 */

/** A highlighted card's edge in each color: a status takes its hue, neutral the text color. */
const highlight: ByColor = {
  primary: 'border-interactive outline-interactive',
  success: 'border-tip outline-tip',
  info: 'border-note outline-note',
  warning: 'border-warning outline-warning',
  error: 'border-danger outline-danger',
  neutral: 'border-text outline-text',
}

/** The spotlight's glow in each color. */
const spotlight: ByColor = {
  primary: '[--spotlight-color:var(--ws-color-interactive)]',
  success: '[--spotlight-color:var(--ws-color-tip)]',
  info: '[--spotlight-color:var(--ws-color-note)]',
  warning: '[--spotlight-color:var(--ws-color-warning)]',
  error: '[--spotlight-color:var(--ws-color-danger)]',
  neutral: '[--spotlight-color:var(--ws-color-text)]',
}

/** A link's fill under the pointer: the same as at rest, where Nuxt UI changes it. */
const linkHover = {
  solid: 'hover:bg-text',
  outline: 'hover:bg-surface',
  soft: 'hover:bg-raised',
  subtle: 'hover:bg-raised',
  ghost: 'hover:bg-transparent',
}

export default {
  slots: {
    root: 'rounded-lg',
    spotlight: 'bg-surface/90 motion-reduce:hidden',
    // with a spotlight, its content lies on the veil of the surface, but for a reader who asks for
    // less motion, who has no veil
    container:
      'p-(--ws-space-16) sm:p-(--ws-space-16) lg:p-(--ws-space-20) motion-safe:[[data-slot=spotlight]~&]:other-fill',
    leadingIcon: markIcon,
    title: cardTitle,
    description: cardDescription,
  },
  variants: {
    variant: {
      solid: {
        root: `${cardSolid} ${forcedEdge}`,
        leadingIcon: 'text-bg',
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
      ghost: {
        root: `${cardNoEdge} forced-colors:border-[Canvas]`,
        description: 'text-text-secondary',
      },
      naked: {
        root: `${cardNoEdge} forced-colors:border-[Canvas]`,
        container: 'p-0 sm:p-0 lg:p-0',
        description: 'text-text-secondary',
      },
    },
    to: {
      true: {
        root: `group/page-card outline-interactive has-[>a:focus-visible]:outline-interactive has-[>a:focus-visible]:outline-2 has-[>a:focus-visible]:outline-solid has-[>a:focus-visible]:outline-offset-3 ${transition}`,
        title: 'group-hover/page-card:underline',
      },
    },
    highlight: {
      true: {
        root: 'ring-0 outline-(length:--ws-border-width-thin) outline-solid -outline-offset-(--ws-border-width-medium) forced-colors:border-[CanvasText]',
      },
    },
    spotlight: {
      true: {
        root: 'motion-reduce:before:hidden',
      },
    },
  },
  compoundVariants: [
    ...(Object.keys(linkHover) as (keyof typeof linkHover)[]).map((variant) => ({
      variant,
      to: true,
      class: { root: linkHover[variant] },
    })),
    ...byColor(highlight, { highlight: true }, 'root').map(({ color, ...rest }) => ({
      highlightColor: color,
      ...rest,
    })),
    ...byColor(spotlight, { spotlight: true }, 'root').map(({ color, ...rest }) => ({
      spotlightColor: color,
      ...rest,
    })),
  ],
}
