import { menuSizes, menuSlots } from './menu.ts'
import { pageLinkExternal } from './page-links.ts'
import { listMotion } from './select.ts'
import { type ByColor, type Color, forcedIcon, overlayPanel, transition } from './shared.ts'

/*
 * A navigation menu, as the system sets navigation: each link a label in mono, the label type, at
 * the control height, its icons at the control's icon size, in the secondary text color and the
 * text color under the pointer, with the system's focus ring drawn inside it. Nuxt UI has no sizes
 * for it: its links are as tall as a control.
 *
 * The link to the page it is on marks where you are as the tabs do, specs/tabs.spec.json: its
 * label in the text color over a bar of the brand color, a medium border wide, along its foot in a
 * row and along its start in a column, where a link under another lies over the line its list
 * hangs from. The bar is a border, so forced colors keep it, in the selection color there, and the
 * current link differs from the others without its color. A link is a link unless it asks for a
 * pill, which is raised under the pointer and where you are, as a menu's row.
 *
 * A link's children open in a flyout, a list of the overlay, --ws-overlay-*: the surface in a
 * border of the overlay's edge, with no shadow and no ring, that fades in and grows a little, as a
 * select's list does. Its links are the rows of a menu, menu.ts, raised under the pointer, and the
 * current one marked by the bar. The flyout slides from link to link only for a reader who has not
 * asked for less motion, and a column's children unfold only for such a reader too.
 */

/** The label and the icon of the link to the page it is on: the text color, or a status's. */
const currentText: ByColor = {
  primary: 'text-text',
  success: 'text-tip-text',
  info: 'text-note-text',
  warning: 'text-warning-text',
  error: 'text-danger-text',
  neutral: 'text-text',
}

const currentIcon: ByColor = {
  primary: 'text-text group-data-[state=open]:text-text',
  success: 'text-tip-text group-data-[state=open]:text-tip-text',
  info: 'text-note-text group-data-[state=open]:text-note-text',
  warning: 'text-warning-text group-data-[state=open]:text-warning-text',
  error: 'text-danger-text group-data-[state=open]:text-danger-text',
  neutral: 'text-text group-data-[state=open]:text-text',
}

/** The bar of where you are: brand, or the status color, as a tab's. */
const currentBar: ByColor = {
  primary: 'after:border-brand',
  success: 'after:border-tip',
  info: 'after:border-note',
  warning: 'after:border-warning',
  error: 'after:border-danger',
  neutral: 'after:border-text',
}

/** The bar, a border that forced colors keep, in the selection color there. */
const bar =
  "after:content-[''] after:absolute after:rounded-none after:bg-transparent forced-colors:after:border-[Highlight]"

/** A bar along the foot of a link in a row, and along the start of one in a column. */
const barAlongFoot = `${bar} after:inset-x-0 after:bottom-0 after:h-0 after:border-b-(length:--ws-border-width-medium)`
const barAlongStart = `${bar} after:inset-y-0 after:start-0 after:w-0 after:border-s-(length:--ws-border-width-medium)`

/** The ring inside the link, as a tab's: a row of links scrolls, which would cut one outside. */
const focusInside =
  'outline-interactive focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:before:outline-0'

/** A link of the menu, at the control height, and a link of the flyout, a menu's row. */
const link = `font-mono font-normal text-label h-(--ws-control-height-md) py-0 px-(--ws-space-12) gap-(--ws-control-gap-md) rounded-(--ws-control-radius) before:rounded-(--ws-control-radius) cursor-pointer ${focusInside} ${transition} motion-reduce:before:transition-none`

const childLink = `font-sans font-normal ${menuSizes.md.item} before:rounded-(--ws-menu-item-radius) cursor-pointer ${focusInside}`

const colors = Object.keys(currentText) as Color[]

export default {
  slots: {
    root: 'gap-(--ws-space-6)',
    label: `${menuSlots.label} px-(--ws-space-12) py-(--ws-space-6) gap-(--ws-control-gap-md)`,
    link,
    linkLeadingIcon: `size-(--ws-control-icon-size-md) ${forcedIcon}`,
    linkTrailing: 'gap-(--ws-control-gap-md)',
    linkTrailingIcon: `size-(--ws-control-icon-size-md) duration-(--ws-motion-duration-base) ease-standard ${forcedIcon}`,
    linkLabelExternalIcon: pageLinkExternal,
    childLabel: `${menuSlots.label} ${menuSizes.md.label}`,
    childLink,
    childLinkIcon: `${menuSlots.itemLeadingIcon} ${menuSizes.md.itemLeadingIcon} text-(--ws-menu-item-icon-rest) group-hover:text-(--ws-menu-item-icon-rest)`,
    childLinkLabel: 'font-normal',
    childLinkLabelExternalIcon: pageLinkExternal,
    childLinkDescription: menuSlots.itemDescription,
    // Nuxt UI's line is a fill a pixel high, which forced colors paint over: a border instead
    separator: 'mx-(--ws-space-12) h-0 bg-transparent border-b-thin border-border',
    viewport: `${overlayPanel} rounded-(--ws-overlay-list-radius) ${listMotion} duration-(--ws-motion-duration-base) ease-standard`,
    indicator:
      'data-[state=visible]:animate-[fade-in_var(--ws-motion-duration-fast)_var(--ws-motion-easing-out)] data-[state=hidden]:animate-[fade-out_var(--ws-motion-duration-fast)_var(--ws-motion-easing-in)] duration-(--ws-motion-duration-base) ease-standard',
    arrow: 'border-(--ws-overlay-border-rest) bg-(--ws-overlay-bg-rest)',
  },
  variants: {
    orientation: {
      // a row that does not fit scrolls inside itself, as a row of tabs does, its labels whole
      horizontal: {
        root: 'min-w-0 max-w-full',
        list: 'overflow-x-auto',
        item: 'py-0 shrink-0',
        link: 'px-(--ws-space-12) py-0',
        childList: 'p-(--ws-overlay-list-padding)',
        childLink:
          'px-(--ws-menu-item-padding-inline-md) py-(--ws-menu-item-padding-block-md) gap-(--ws-control-gap-md)',
        childLinkLabel: 'font-normal',
      },
      vertical: {
        link: 'px-(--ws-space-12) py-0',
        childLabel: menuSizes.md.label,
        childLink:
          'px-(--ws-menu-item-padding-inline-md) py-(--ws-menu-item-padding-block-md) gap-(--ws-control-gap-md)',
      },
    },
    contentOrientation: {
      horizontal: {
        content:
          'data-[motion=from-start]:animate-[fade-in_var(--ws-motion-duration-base)_var(--ws-motion-easing-out)] data-[motion=from-end]:animate-[fade-in_var(--ws-motion-duration-base)_var(--ws-motion-easing-out)] data-[motion=to-start]:animate-[fade-out_var(--ws-motion-duration-base)_var(--ws-motion-easing-in)] data-[motion=to-end]:animate-[fade-out_var(--ws-motion-duration-base)_var(--ws-motion-easing-in)] motion-safe:data-[motion=from-start]:animate-[enter-from-left_var(--ws-motion-duration-base)_var(--ws-motion-easing-out)] motion-safe:data-[motion=from-end]:animate-[enter-from-right_var(--ws-motion-duration-base)_var(--ws-motion-easing-out)] motion-safe:data-[motion=to-start]:animate-[exit-to-left_var(--ws-motion-duration-base)_var(--ws-motion-easing-in)] motion-safe:data-[motion=to-end]:animate-[exit-to-right_var(--ws-motion-duration-base)_var(--ws-motion-easing-in)]',
      },
    },
    active: {
      true: {
        childLink: 'text-(--ws-menu-item-text-rest) before:bg-transparent',
        childLinkIcon: 'text-(--ws-menu-item-icon-rest)',
      },
      false: {
        link: 'text-text-secondary',
        linkLeadingIcon: 'text-text-secondary',
        childLink: `text-(--ws-menu-item-text-rest) hover:text-(--ws-menu-item-text-rest) hover:before:bg-(--ws-menu-item-bg-hover) hover:raised-fill transition-none before:transition-none`,
        childLinkIcon: 'text-(--ws-menu-item-icon-rest) transition-none',
      },
    },
    disabled: {
      true: {
        link: 'cursor-not-allowed opacity-100 text-text-faint forced-colors:text-[GrayText]',
        linkLeadingIcon: 'text-text-faint',
      },
    },
  },
  compoundVariants: [
    // the link that is not where you are turns to the text color under the pointer, its icon with
    // it, and in a row while its flyout is open: in a column, open is a link's children unfolded
    {
      active: false,
      disabled: false,
      class: { link: 'hover:text-text', linkLeadingIcon: 'group-hover:text-text' },
    },
    {
      active: false,
      disabled: false,
      orientation: 'horizontal',
      class: {
        link: 'data-[state=open]:text-text',
        linkLeadingIcon: 'group-data-[state=open]:text-text',
      },
    },
    // a pill is raised under the pointer, in a row while its flyout is open, and where you are
    {
      variant: 'pill',
      disabled: false,
      class: { link: 'hover:before:bg-(--ws-menu-item-bg-hover) hover:raised-fill' },
    },
    {
      variant: 'pill',
      disabled: false,
      orientation: 'horizontal',
      class: {
        link: 'data-[state=open]:before:bg-(--ws-menu-item-bg-hover) data-[state=open]:raised-fill',
      },
    },
    {
      variant: 'pill',
      active: true,
      class: { link: 'before:bg-(--ws-menu-item-bg-hover) raised-fill' },
    },
    // where you are: the label in the color's text color, over the bar of the highlight's color
    ...colors.flatMap((color) => [
      { color, active: true, class: { link: currentText[color] } },
      { color, active: true, class: { linkLeadingIcon: currentIcon[color] } },
      {
        highlightColor: color,
        active: true,
        class: { link: currentBar[color], childLink: currentBar[color] },
      },
    ]),
    { orientation: 'horizontal', active: true, class: { link: barAlongFoot } },
    { orientation: 'vertical', active: true, class: { link: barAlongStart } },
    { active: true, class: { childLink: barAlongStart } },
    // a link under another lies on the line its list hangs from, its bar over the line
    {
      orientation: 'vertical',
      level: true,
      active: true,
      class: { link: 'after:-start-(--ws-space-6) after:inset-y-0' },
    },
    {
      orientation: 'horizontal',
      contentOrientation: 'horizontal',
      // two columns of rows, one on a narrow screen
      class: { childList: 'grid-cols-1 sm:grid-cols-2 gap-(--ws-overlay-list-padding)' },
    },
    // a column of rows as wide as the flyout, whose descriptions are cut short at its edge
    {
      orientation: 'horizontal',
      contentOrientation: 'vertical',
      class: { childList: 'gap-0 grid-cols-[minmax(0,1fr)]' },
    },
    // a column's children hang from a line under the icon of their parent, and unfold only for a
    // reader who has not asked for less motion
    {
      orientation: 'vertical',
      collapsed: false,
      class: {
        childList: 'ms-(--ws-space-20) border-s-(length:--ws-border-width-thin) border-border',
        content:
          'data-[state=open]:animate-none data-[state=closed]:animate-none motion-safe:data-[state=open]:animate-[collapsible-down_var(--ws-motion-duration-base)_var(--ws-motion-easing-out)] motion-safe:data-[state=closed]:animate-[collapsible-up_var(--ws-motion-duration-base)_var(--ws-motion-easing-in)]',
      },
    },
    // a collapsed column is as wide as its icons; a link's children open in a popover, whose
    // panel is the overlay's
    {
      orientation: 'vertical',
      collapsed: true,
      class: {
        link: 'px-(--ws-space-12)',
        content:
          'rounded-(--ws-overlay-list-radius) min-h-0 p-(--ws-overlay-list-padding) [box-shadow:none]',
      },
    },
  ],
  defaultVariants: {
    variant: 'link',
  },
}
