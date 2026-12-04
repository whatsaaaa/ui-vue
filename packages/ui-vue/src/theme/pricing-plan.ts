import { forcedEdge, panelEdge, panelNoEdge, raised, unraised } from './shared.ts'

/*
 * A pricing plan: a panel of the system, as a card is, with a plan's name, its price and what it
 * holds. Its variants are the card's: outline, the default, the surface in an edge of the border
 * color, subtle the raised color in the same edge, soft the raised color alone. The edge is a
 * border, not Nuxt UI's ring, so that forced colors keep it; the soft panel, which draws none, has
 * one of the same width in no color, for the same height, and one in the text color in forced
 * colors, where its fill is gone. Solid is Nuxt UI's inverted panel, which the system has none of:
 * it stays outside the system, as the card's solid one does, its words in the page color on the
 * text color. On the subtle and soft panels, of the raised color, a neutral badge and an avatar
 * without an image have an edge (see shared.ts).
 *
 * Its name is a subsection heading in mono, its price the compact page title, the page title's
 * style on a phone, so that a price with a discount fits beside it in a narrow column, and the
 * price before a discount a subsection heading struck through. Its features are
 * the body's small text, each after a tick at the system's icon size in the tip's color, and the
 * line over its button a label. Its badge is the tag, a tint of its color under its text, the
 * badge's subtle kind, which Nuxt UI draws it as, without its ring.
 *
 * A highlighted plan is outlined inside its edge in the interactive color, two pixels wide, as
 * Nuxt UI rings it: an outline takes no room, so its content stays on the pixel of the others',
 * and forced colors keep it, so it stays apart from them there.
 */

/** A price, its price before a discount and its billing: the pricing table's tiers take them too. */
export const price =
  'font-mono text-h1-compact sm:text-h1-compact font-(--ws-text-h1-compact-font-weight) text-text'
export const discount =
  'font-mono text-h3 sm:text-h3 font-(--ws-text-h3-font-weight) text-text-secondary'
export const billingPeriod = 'font-mono text-caption font-(--ws-text-caption-font-weight) text-text'
export const billingCycle =
  'font-mono text-caption font-(--ws-text-caption-font-weight) text-text-secondary'

/** A feature's tick: the tip's color says it is included. */
export const featureIcon = 'size-icon text-tip-text'

export default {
  slots: {
    root: `gap-(--ws-space-24) p-(--ws-space-24) lg:p-(--ws-space-32) xl:p-(--ws-space-32) ${forcedEdge}`,
    footer: 'gap-(--ws-space-24)',
    titleWrapper: 'gap-(--ws-space-12)',
    title: 'font-mono text-h3 sm:text-h3 font-(--ws-text-h3-font-weight) text-text',
    description: 'mt-(--ws-space-8) font-sans text-body-sm text-text-secondary',
    priceWrapper: 'gap-(--ws-space-8)',
    price,
    discount,
    billingPeriod,
    billingCycle,
    features: 'mt-(--ws-space-24) gap-(--ws-space-12)',
    feature: 'gap-(--ws-space-8)',
    featureIcon,
    featureTitle: 'font-sans text-body-sm text-text-secondary',
    // the tag: the badge's subtle kind without its ring
    badge: 'ring-0',
    tagline: 'font-mono text-label font-semibold text-text',
    terms: 'font-mono text-caption text-text-secondary',
  },
  variants: {
    orientation: {
      horizontal: {
        root: 'divide-y-thin lg:divide-y-0 lg:divide-x-thin divide-border',
        body: 'pb-(--ws-space-24) lg:pb-0 lg:pe-(--ws-space-24)',
        footer: 'lg:p-(--ws-space-24)',
        features: 'lg:mt-(--ws-space-48)',
      },
      vertical: {
        priceWrapper: 'mt-(--ws-space-24)',
      },
    },
    variant: {
      // outside the system, as the solid card: its words in the page color on the text color
      solid: {
        root: `bg-text text-bg ${unraised} border-(length:--ws-border-width-thin) border-transparent`,
        title: 'text-bg',
        description: 'text-bg',
        price: 'text-bg',
        discount: 'text-bg',
        billingPeriod: 'text-bg',
        billingCycle: 'text-bg',
        featureIcon: 'text-bg',
        featureTitle: 'text-bg',
        tagline: 'text-bg',
        terms: 'text-bg',
      },
      outline: { root: `bg-surface ${unraised} ${panelEdge}` },
      soft: { root: `bg-raised ${raised} ${panelNoEdge}` },
      subtle: { root: `bg-raised ${raised} ${panelEdge}` },
    },
    highlight: {
      true: {
        root: 'ring-0 outline-(length:--ws-border-width-medium) outline-solid outline-interactive -outline-offset-(--ws-border-width-medium)',
      },
    },
  },
  compoundVariants: [
    { orientation: 'horizontal', variant: ['soft', 'subtle'], class: { root: 'divide-border' } },
  ],
}
