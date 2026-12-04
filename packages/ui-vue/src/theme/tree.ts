import { menuSizeNames, menuSizes } from './menu.ts'
import { type ByColor, byColor, forcedIcon } from './shared.ts'

/*
 * A tree: nested rows that open and close, each a row of the menu group, --ws-menu-*: its label in
 * the text color and Inter, its icons in the secondary text color, raised under the pointer, faint
 * when disabled. A branch's rows hang from a line of the border color under its icon.
 *
 * A chosen row lies on its color's tint, its label and icons in the color's text color, as a tag
 * does: pairs the design system checks. A disabled one keeps its tint, its label and icons faint,
 * as every disabled row's are. The focus, which the arrow keys move from row to row, is the
 * system's focus ring inside the row, as the rows lie against each other, so it stays apart from a
 * chosen row. A tree draws no box or tick of a choice: its chosen row is the row itself, marked as
 * a tag is.
 *
 * In forced colors the row under the pointer is outlined in the selection color, and a chosen one
 * is in the selection's colors, gray when it is disabled, as a chosen row of a table is: on the row
 * itself, over its tint, which forced colors would paint as the page.
 */

/**
 * A chosen row: on its color's tint, under the color's text color. A neutral one is in the colors
 * of selected text, where the raised fill of the row under the pointer would not tell them apart.
 */
const chosen: ByColor = {
  primary: 'text-tag-text before:bg-tag-bg other-fill',
  success: 'text-tip-text before:bg-tip-tint other-fill',
  info: 'text-note-text before:bg-note-tint other-fill',
  warning: 'text-warning-text before:bg-warning-tint other-fill',
  error: 'text-danger-text before:bg-danger-tint other-fill',
  neutral: 'text-text before:bg-selection other-fill',
}

/**
 * The focus ring, the same in every color, on the row itself and inside it, as a tab's is, where
 * Nuxt UI draws a ring of the tree's color around its fill.
 */
const focus = 'outline-interactive before:outline-transparent'

/**
 * A branch's line, under the middle of its icon: the row's padding and half the icon in from the
 * row's start.
 */
const branch = {
  xs: 'ms-[calc(var(--ws-menu-item-padding-inline-xs)+var(--ws-control-icon-size-xs)/2)]',
  sm: 'ms-[calc(var(--ws-menu-item-padding-inline-sm)+var(--ws-control-icon-size-sm)/2)]',
  md: 'ms-[calc(var(--ws-menu-item-padding-inline-md)+var(--ws-control-icon-size-md)/2)]',
  lg: 'ms-[calc(var(--ws-menu-item-padding-inline-lg)+var(--ws-control-icon-size-lg)/2)]',
  xl: 'ms-[calc(var(--ws-menu-item-padding-inline-xl)+var(--ws-control-icon-size-xl)/2)]',
}

const sizes = Object.fromEntries(
  menuSizeNames.map((size) => [
    size,
    {
      listWithChildren: branch[size],
      // the menu's item, centered: a row of a tree is one line
      link: menuSizes[size].item,
      linkLeadingIcon: menuSizes[size].itemTrailingIcon,
      linkTrailingIcon: menuSizes[size].itemTrailingIcon,
    },
  ]),
)

/** An icon of a row: in its label's color on a chosen row, faint on a disabled one. */
const icon = `text-(--ws-menu-item-icon-rest) group-data-selected:text-inherit group-data-disabled:text-(--ws-menu-item-text-disabled) ${forcedIcon} forced-colors:group-data-selected:not-[svg]:bg-[HighlightText] forced-colors:group-[[data-selected][data-disabled]]:not-[svg]:bg-[Canvas]`

export default {
  slots: {
    listWithChildren: 'border-s-thin border-border',
    link: 'font-sans text-(--ws-menu-item-text-rest) cursor-pointer rounded-(--ws-menu-item-radius) before:rounded-(--ws-menu-item-radius) focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:before:outline-0 transition-none before:transition-none forced-colors:data-selected:forced-color-adjust-none forced-colors:data-selected:text-[HighlightText] forced-colors:data-selected:bg-[Highlight] forced-colors:data-selected:outline-[HighlightText] forced-colors:data-selected:data-disabled:text-[Canvas] forced-colors:data-selected:data-disabled:bg-[GrayText]',
    linkLeadingIcon: icon,
    // the chevron turns as the branch opens, at once for a reader who asks for less motion
    linkTrailingIcon: `${icon} duration-(--ws-motion-duration-fast) ease-(--ws-motion-easing-out)`,
  },
  variants: {
    color: {
      primary: { link: focus },
      success: { link: focus },
      info: { link: focus },
      warning: { link: focus },
      error: { link: focus },
      neutral: { link: focus },
    },
    size: sizes,
    disabled: {
      true: {
        link: 'cursor-not-allowed opacity-100 text-(--ws-menu-item-text-disabled) forced-colors:text-[GrayText]',
      },
    },
  },
  compoundVariants: [
    ...byColor(chosen, { selected: true }, 'link'),
    { selected: true, disabled: true, class: { link: 'text-(--ws-menu-item-text-disabled)' } },
    {
      selected: false,
      disabled: false,
      class: {
        link: 'hover:text-(--ws-menu-item-text-rest) hover:before:bg-(--ws-menu-item-bg-hover) hover:raised-fill transition-none before:transition-none forced-colors:hover:before:border-thin forced-colors:hover:before:border-[Highlight]',
      },
    },
  ],
}
