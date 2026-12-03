import { pageLink, pageLinkCurrent, pageLinkExternal, pageLinkOther } from './page-links.ts'
import { forcedChecked, forcedMark, transition } from './shared.ts'

/*
 * A page's anchors: the links to the parts of a page, each with its icon in a small box. The
 * links are the page links': labels in mono, the current one semibold in the text color, with the
 * system's focus ring.
 *
 * The box is a step's circle as a square, the size of a step, its icon at the system's size: on
 * the raised color in an edge of the border color, a border, with no ring. Under the pointer its
 * edge is the strong border and its icon the text color. The current link's box is on the brand
 * fill, its icon in the color on it, as the system marks where you are and as the current step of
 * a form is. In forced colors the box keeps its edge, and the current one is in the selection
 * colors, so that it differs from the others there too.
 */
export default {
  slots: {
    link: `${pageLink} py-(--ws-space-4)`,
    linkLeading:
      'size-step items-center justify-center p-0 border-(length:--ws-border-width-thin) ring-0',
    linkLeadingIcon: 'size-icon',
    linkLabelExternalIcon: pageLinkExternal,
  },
  variants: {
    active: {
      true: {
        link: pageLinkCurrent,
        linkLeading: `bg-brand-fill border-brand-fill text-on-brand ${forcedChecked} forced-colors:border-[Highlight]`,
        linkLeadingIcon: forcedMark,
      },
      false: {
        link: pageLinkOther,
        linkLeading: `bg-raised border-border text-text-secondary group-hover:bg-raised group-hover:border-border-strong group-hover:text-text ${transition}`,
      },
    },
  },
}
