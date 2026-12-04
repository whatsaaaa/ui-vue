import { billingCycle, billingPeriod, discount, featureIcon, price } from './pricing-plan.ts'
import { raised } from './shared.ts'

/*
 * A pricing table: the plans side by side over the features each holds, a table on a wide screen
 * and a list of panels below 48rem, as Nuxt UI lays it out. What it draws as a table reads the
 * table tier by name, --ws-table-*, as the table does: a cell's padding and its text, small body
 * text, a section's title in the head's overline, and the lines between the rows, borders of the
 * border color, which forced colors keep.
 *
 * A plan at the head of its column is the pricing plan's: its name a minor heading in mono, its
 * price, its billing and its badge the plan's. A highlighted plan's column is on the raised
 * color, in an edge of the border color, and so is its panel in the list: there a neutral badge
 * has an edge, as on every panel of the raised color (see shared.ts). A feature it holds is
 * the plan's tick, in the tip's color, and one it does not a dash in the secondary text.
 */

/** A cell's padding, the table's. */
const cell = 'px-(--ws-table-cell-padding-inline) py-(--ws-table-cell-padding-block)'

export default {
  slots: {
    list: 'gap-(--ws-space-24)',
    item: 'p-(--ws-space-24) border-thin border-border',
    th: 'py-(--ws-table-cell-padding-block) border-b-thin border-border',
    td: `${cell} border-b-thin border-border font-sans text-body-sm text-(--ws-table-row-text-rest)`,
    tier: 'p-(--ws-space-24)',
    tierTitleWrapper: 'gap-(--ws-space-12)',
    tierTitle: 'font-mono text-h4 font-(--ws-text-h4-font-weight) text-text',
    tierDescription: 'mt-(--ws-space-4) font-sans text-body-sm text-text-secondary',
    // the tag: the badge's subtle kind without its ring
    tierBadge: 'ring-0',
    tierPriceWrapper: 'gap-(--ws-space-8) mt-(--ws-space-16)',
    tierPrice: price,
    tierDiscount: discount,
    tierBillingPeriod: billingPeriod,
    tierBillingCycle: billingCycle,
    tierButton: 'mt-(--ws-space-24) md:pt-(--ws-space-24)',
    tierFeatureIcon: 'size-icon text-text-secondary',
    section: 'mt-(--ws-space-24) gap-(--ws-space-8)',
    sectionTitle: 'font-mono font-bold text-overline uppercase text-(--ws-table-head-text-rest)',
    feature: 'gap-(--ws-space-4)',
    featureTitle: 'font-sans text-body-sm text-(--ws-table-row-text-rest)',
    featureValue: 'font-sans text-body-sm text-text-secondary min-w-(--ws-space-20)',
  },
  variants: {
    section: {
      true: { tr: '*:pt-(--ws-space-32)' },
    },
    active: {
      true: { tierFeatureIcon: featureIcon },
    },
    highlight: {
      true: {
        tier: `bg-raised ${raised} border-x-thin border-t-thin border-border`,
        td: `bg-raised ${raised} border-x-thin border-border`,
        item: `bg-raised ${raised}`,
      },
    },
  },
}
