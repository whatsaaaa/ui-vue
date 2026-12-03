import { focusRing, overline, transition } from './shared.ts'

/*
 * A page's links: a list of links beside the page, under a title. The system sets navigation in
 * mono: each link is a label in mono, in the secondary text color and the text color under the
 * pointer, with the system's focus ring and icons at the system's size. The title is the overline,
 * as a heading over a group is, in the secondary color.
 *
 * The current link is in the text color and semibold, its icon in brand, which marks where you
 * are. Forced colors take the colors away: there the current link is underlined as well, so that
 * it differs from the others by more than its weight.
 */

/** A link of a list beside the page: a label in mono, with the system's focus ring. */
export const pageLink = `font-mono text-label gap-(--ws-space-6) ${focusRing}`

/** The current link, and the others. */
export const pageLinkCurrent = 'font-semibold text-text forced-colors:underline'
export const pageLinkOther = `font-normal text-text-secondary hover:text-text ${transition}`

/** The icon of a link that opens elsewhere: the system's icon size, in the secondary color. */
export const pageLinkExternal = 'size-icon text-text-secondary'

export default {
  slots: {
    root: 'gap-(--ws-space-12)',
    title: `${overline} text-text-secondary gap-(--ws-space-6)`,
    list: 'gap-(--ws-space-8)',
    link: pageLink,
    linkLeadingIcon: 'size-icon',
    linkLabelExternalIcon: pageLinkExternal,
  },
  variants: {
    active: {
      true: { link: pageLinkCurrent, linkLeadingIcon: 'text-brand' },
      false: { link: pageLinkOther },
    },
  },
}
