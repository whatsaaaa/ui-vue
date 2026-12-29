import {
  type ByColor,
  byColor,
  focusRing,
  forcedControlEdge,
  forcedIcon,
  solid,
  tint,
  transition,
} from './shared.ts'

/*
 * The button of the design system's spec, specs/button.spec.json: a mono label in semibold, in a
 * box of the control height, a fill of the interactive color for the one action a view leads to
 * and an outline for the rest. Its five kinds are Nuxt UI's colors and variants:
 *
 *   primary    primary solid
 *   secondary  neutral outline
 *   ghost      neutral ghost
 *   quiet      primary link
 *   danger     error outline
 *
 * They read the component tier by name, --ws-button-* and --ws-control-*, so a change of the
 * tier reaches them. The other colors and variants keep working on the roles, outside the spec.
 *
 * Every kind but the link has an edge, a border of the control's width, transparent where the
 * kind has none: a border, not Nuxt UI's ring, so that forced colors keep it. The ring is taken
 * off wherever Nuxt UI draws one.
 */

/**
 * A fill, its edge the same color. The primary button takes the system's hover and pressed
 * fills, a step further from the page, and keeps its rest fill while it loads, the pointer on it
 * or not. A status fill has none of its own: it is already the text color in the light theme, so
 * it lightens toward the page, which keeps the contrast of its label.
 */
const solidFill: ByColor = {
  ...solid,
  primary:
    'bg-(--ws-button-primary-bg-rest) other-fill border-(--ws-button-primary-bg-rest) text-(--ws-button-primary-text-rest) disabled:bg-(--ws-button-primary-bg-rest) disabled:border-(--ws-button-primary-bg-rest) aria-disabled:bg-(--ws-button-primary-bg-rest) aria-disabled:border-(--ws-button-primary-bg-rest)',
}

const solidHover: ByColor = {
  primary:
    'hover:bg-(--ws-button-primary-bg-hover) hover:border-(--ws-button-primary-bg-hover) active:bg-(--ws-button-primary-bg-active) active:border-(--ws-button-primary-bg-active)',
  success: 'hover:bg-tip-text/85 active:bg-tip-text/85',
  info: 'hover:bg-note-text/85 active:bg-note-text/85',
  warning: 'hover:bg-warning-text/85 active:bg-warning-text/85',
  error: 'hover:bg-danger-text/85 active:bg-danger-text/85',
  neutral: 'hover:bg-text/85 active:bg-text/85',
}

/**
 * An edge around text on the page, on no fill, loading too: Nuxt UI fills a disabled neutral
 * outline with the page color. Secondary keeps the lighter edge while it is pressed, as Space
 * presses it without the pointer on it: the field border on the raised fill is under 3:1. While
 * it loads it keeps its rest edge, the pointer on it or not. Its edge is as wide as a control's,
 * or --button-secondary-edge-width, which a pagination's current page sets: pagination.ts.
 */
const outline: ByColor = {
  // its label in --link-text where what it is in sets it, as the link's, below, but the neutral's
  primary:
    'ring-0 border-interactive text-(--link-text,var(--ws-color-interactive)) bg-transparent hover:bg-interactive/10 active:bg-interactive/10 hover:other-fill active:other-fill',
  success:
    'ring-0 border-tip text-(--link-text,var(--ws-color-tip-text)) bg-transparent hover:bg-tip/10 active:bg-tip/10 hover:other-fill active:other-fill',
  info: 'ring-0 border-note text-(--link-text,var(--ws-color-note-text)) bg-transparent hover:bg-note/10 active:bg-note/10 hover:other-fill active:other-fill',
  warning:
    'ring-0 border-warning text-(--link-text,var(--ws-color-warning-text)) bg-transparent hover:bg-warning/10 active:bg-warning/10 hover:other-fill active:other-fill',
  error:
    'ring-0 border-(--ws-button-danger-border-rest) text-(--link-text,var(--ws-button-danger-text-rest)) bg-transparent hover:bg-(--ws-button-danger-bg-hover) active:bg-(--ws-button-danger-bg-active) hover:other-fill active:other-fill',
  neutral:
    'ring-0 border-[length:var(--button-secondary-edge-width,var(--ws-control-border-width-rest))] border-(--ws-button-secondary-border-rest) text-(--ws-button-secondary-text-rest) bg-transparent hover:border-(--ws-button-secondary-border-hover) hover:bg-(--ws-button-secondary-bg-hover) hover:raised-fill active:border-(--ws-button-secondary-border-active) active:bg-(--ws-button-secondary-bg-active) active:raised-fill disabled:bg-transparent disabled:no-fill disabled:border-(--ws-button-secondary-border-rest) aria-disabled:bg-transparent aria-disabled:no-fill aria-disabled:border-(--ws-button-secondary-border-rest)',
}

const softHover: ByColor = {
  primary: 'hover:bg-interactive/15 active:bg-interactive/15 hover:other-fill active:other-fill',
  success: 'hover:bg-tip/15 active:bg-tip/15 hover:other-fill active:other-fill',
  info: 'hover:bg-note/15 active:bg-note/15 hover:other-fill active:other-fill',
  warning: 'hover:bg-warning/15 active:bg-warning/15 hover:other-fill active:other-fill',
  error: 'hover:bg-danger/15 active:bg-danger/15 hover:other-fill active:other-fill',
  neutral: 'hover:bg-accented active:bg-accented hover:other-fill active:other-fill',
}

const subtleEdge: ByColor = {
  primary: 'ring-0 border-interactive/50',
  success: 'ring-0 border-tip/50',
  info: 'ring-0 border-note/50',
  warning: 'ring-0 border-warning/50',
  error: 'ring-0 border-danger/50',
  neutral: 'ring-0 border-border',
}

// in --link-text where what it is in sets it, as the link, below, but the neutral
const ghost: ByColor = {
  primary: 'text-(--link-text,var(--ws-color-interactive))',
  success: 'text-(--link-text,var(--ws-color-tip-text))',
  info: 'text-(--link-text,var(--ws-color-note-text))',
  warning: 'text-(--link-text,var(--ws-color-warning-text))',
  error: 'text-(--link-text,var(--ws-color-danger-text))',
  neutral: 'text-(--ws-button-ghost-text-rest)',
}

const ghostHover: ByColor = {
  primary: 'hover:bg-interactive/10 active:bg-interactive/10 hover:other-fill active:other-fill',
  success: 'hover:bg-tip/10 active:bg-tip/10 hover:other-fill active:other-fill',
  info: 'hover:bg-note/10 active:bg-note/10 hover:other-fill active:other-fill',
  warning: 'hover:bg-warning/10 active:bg-warning/10 hover:other-fill active:other-fill',
  error: 'hover:bg-danger/10 active:bg-danger/10 hover:other-fill active:other-fill',
  neutral:
    'hover:bg-(--ws-button-ghost-bg-hover) active:bg-(--ws-button-ghost-bg-active) hover:raised-fill active:raised-fill',
}

/**
 * A link is the quiet button: no box, the regular weight, underlined as links in the system are,
 * the line thicker on hover.
 *
 * The primary, the neutral, the info and the error link take --link-text where what they are in
 * sets it, as a chosen row of a table does, table.ts: the row's text color, which reads at 4.5:1
 * or more on the selection color. There the quiet button's interactive color reads at 4.41:1 in
 * the light theme, and in the dark one the secondary text color at 2.44:1, the note's text color
 * at 3.75:1 and the danger's at 2.70:1. The success and the warning link read at 4.5:1 or more
 * there in their own colors and keep them. The underline still marks the link.
 *
 * The outline and ghost buttons of every color but neutral take --link-text too, above: their
 * label is in their color on no fill of their own. There the primary's interactive color reads
 * under 3.9:1 in both themes under the pointer, on the button's tint of it over the selection
 * color. In the dark theme the note's text color reads at 3.75:1 and the danger's at 2.70:1, and
 * under the pointer the tip's and the warning's at 3.90:1 and 4.03:1. The light theme's status
 * text colors are already the text color, so there only the primary's changes. The outline keeps
 * its edge in its color, and the hover tint is still of the color.
 *
 * On the selection color some of those edges read under 3:1: the danger's at 2.70:1 in the dark
 * theme, and the note's at 2.74:1 and the warning's at 1.62:1 in the light one, where the
 * warning's reads at 2.05:1 on the page as well. They keep their colors. WCAG asks 3:1 of an edge
 * only where the edge is what identifies the control, and here the label names the button at
 * 4.5:1 or more, as a ghost button's label does with no edge drawn. At rest in a chosen row the
 * edge is also the one part of the button left in its status's color, which the row's text color
 * would take away. The note's and the warning's fill colors would reach 3:1 there in the light
 * theme, but in the dark one every red of the system is the danger's color, so none would hold the
 * danger's edge.
 */
const link: ByColor = {
  primary:
    'text-(--link-text,var(--ws-button-quiet-text-rest)) hover:text-(--link-text,var(--ws-button-quiet-text-rest)) active:text-(--link-text,var(--ws-button-quiet-text-rest))',
  success: 'text-tip-text hover:text-tip-text active:text-tip-text',
  info: 'text-(--link-text,var(--ws-color-note-text)) hover:text-(--link-text,var(--ws-color-note-text)) active:text-(--link-text,var(--ws-color-note-text))',
  warning: 'text-warning-text hover:text-warning-text active:text-warning-text',
  error:
    'text-(--link-text,var(--ws-color-danger-text)) hover:text-(--link-text,var(--ws-color-danger-text)) active:text-(--link-text,var(--ws-color-danger-text))',
  neutral: 'text-(--link-text,var(--ws-color-text-secondary)) hover:text-text active:text-text',
}

/**
 * The button that closes what it is in, as a modal's: a square ghost button of the small control
 * with an icon. For a component whose close button Nuxt UI draws as a neutral link, as an alert's:
 * these, merged onto the link's classes, draw it as the ghost button, its edge in forced colors
 * too.
 */
export const closeButton = `size-(--ws-control-height-sm) p-0 justify-center no-underline border-(length:--ws-control-border-width-rest) border-transparent ${ghost.neutral} ${ghostHover.neutral} ${forcedControlEdge}`

const kinds = ['solid', 'outline', 'soft', 'subtle', 'ghost']

export default {
  slots: {
    base: `rounded-(--ws-control-radius) border-(length:--ws-control-border-width-rest) border-transparent font-mono font-semibold cursor-pointer disabled:opacity-100 aria-disabled:opacity-100 ${transition} ${focusRing}`,
    label: 'truncate',
    leadingIcon: forcedIcon,
    trailingIcon: forcedIcon,
  },
  variants: {
    // Each size also gives a toggle, alone or of a toggle group, its padding and its type, which
    // differ from a button's at md and xl: a toggle is drawn as a button and its own theme has no
    // size, so only the button knows it. toggle.ts reads them.
    size: {
      xs: {
        base: 'h-(--ws-control-height-xs) px-(--ws-space-10) py-0 gap-(--ws-control-gap-xs) text-label-sm [--toggle-padding-inline:var(--ws-space-10)] [--toggle-font-size:var(--ws-text-label-sm-font-size)] [--toggle-line-height:var(--ws-text-label-sm-line-height)]',
        leadingIcon: 'size-(--ws-control-icon-size-xs)',
        trailingIcon: 'size-(--ws-control-icon-size-xs)',
      },
      sm: {
        base: 'h-(--ws-control-height-sm) px-(--ws-space-12) py-0 gap-(--ws-control-gap-sm) text-label-sm [--toggle-padding-inline:var(--ws-space-12)] [--toggle-font-size:var(--ws-text-label-sm-font-size)] [--toggle-line-height:var(--ws-text-label-sm-line-height)]',
        leadingIcon: 'size-(--ws-control-icon-size-sm)',
        trailingIcon: 'size-(--ws-control-icon-size-sm)',
      },
      md: {
        base: 'h-(--ws-control-height-md) px-(--ws-space-20) py-0 gap-(--ws-control-gap-md) text-label [--toggle-padding-inline:var(--ws-space-16)] [--toggle-font-size:var(--ws-text-label-font-size)] [--toggle-line-height:var(--ws-text-label-line-height)]',
        leadingIcon: 'size-(--ws-control-icon-size-md)',
        trailingIcon: 'size-(--ws-control-icon-size-md)',
      },
      lg: {
        base: 'h-(--ws-control-height-lg) px-(--ws-space-20) py-0 gap-(--ws-control-gap-lg) text-label [--toggle-padding-inline:var(--ws-space-20)] [--toggle-font-size:var(--ws-text-label-font-size)] [--toggle-line-height:var(--ws-text-label-line-height)]',
        leadingIcon: 'size-(--ws-control-icon-size-lg)',
        trailingIcon: 'size-(--ws-control-icon-size-lg)',
      },
      xl: {
        base: 'h-(--ws-control-height-xl) px-(--ws-space-24) py-0 gap-(--ws-control-gap-xl) text-body [--toggle-padding-inline:var(--ws-space-24)] [--toggle-font-size:var(--ws-text-label-font-size)] [--toggle-line-height:var(--ws-text-label-line-height)]',
        leadingIcon: 'size-(--ws-control-icon-size-xl)',
        trailingIcon: 'size-(--ws-control-icon-size-xl)',
      },
    },
    block: {
      true: { base: 'w-full justify-center' },
    },
  },
  compoundVariants: [
    ...byColor(solidFill, { variant: 'solid' }),
    ...byColor(solidHover, { variant: 'solid' }),
    ...byColor(outline, { variant: 'outline' }),
    ...byColor(tint, { variant: 'soft' }),
    ...byColor(softHover, { variant: 'soft' }),
    ...byColor(tint, { variant: 'subtle' }),
    ...byColor(softHover, { variant: 'subtle' }),
    ...byColor(subtleEdge, { variant: 'subtle' }),
    ...byColor(ghost, { variant: 'ghost' }),
    ...byColor(ghostHover, { variant: 'ghost' }),
    ...byColor(link, { variant: 'link' }),
    {
      variant: 'link',
      class:
        'h-auto px-0 border-0 font-normal underline decoration-1 underline-offset-[0.2em] hover:decoration-2 active:decoration-2',
    },
    // Disabled, every kind is faint: an edge of the faint color around faint text. A loading
    // button is disabled too, but keeps its look, with the icon turning in it.
    {
      variant: kinds,
      loading: false,
      class:
        'disabled:bg-transparent disabled:no-fill disabled:text-(--ws-button-text-disabled) disabled:border-(--ws-button-border-disabled) aria-disabled:bg-transparent aria-disabled:no-fill aria-disabled:text-(--ws-button-text-disabled) aria-disabled:border-(--ws-button-border-disabled)',
    },
    // In forced colors the edge of every kind but the link takes the system's button border.
    { variant: kinds, class: forcedControlEdge },
    {
      variant: 'ghost',
      loading: false,
      class: 'disabled:border-transparent aria-disabled:border-transparent',
    },
    {
      variant: 'link',
      loading: false,
      class:
        'disabled:text-(--ws-button-text-disabled) disabled:no-underline aria-disabled:text-(--ws-button-text-disabled) aria-disabled:no-underline',
    },
    // Nuxt UI tints the focus outline with the color and widens it: the ring is the system's.
    {
      class:
        'outline-interactive focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-3',
    },
    // In a field group the button with the focus comes over a field in a color or under the
    // pointer, which field.ts raises, so that its ring shows whole.
    { fieldGroup: ['horizontal', 'vertical'], class: 'focus-visible:z-[3]' },
    // An icon button is as wide as it is tall, and so is a toggle that has
    // only an icon.
    {
      square: true,
      size: 'xs',
      class: 'w-(--ws-control-height-xs) px-0 justify-center [--toggle-padding-inline:0px]',
    },
    {
      square: true,
      size: 'sm',
      class: 'w-(--ws-control-height-sm) px-0 justify-center [--toggle-padding-inline:0px]',
    },
    {
      square: true,
      size: 'md',
      class: 'w-(--ws-control-height-md) px-0 justify-center [--toggle-padding-inline:0px]',
    },
    {
      square: true,
      size: 'lg',
      class: 'w-(--ws-control-height-lg) px-0 justify-center [--toggle-padding-inline:0px]',
    },
    {
      square: true,
      size: 'xl',
      class: 'w-(--ws-control-height-xl) px-0 justify-center [--toggle-padding-inline:0px]',
    },
    // The loading icon turns only for a reader who has not asked for less motion.
    {
      loading: true,
      leading: true,
      class: { leadingIcon: 'animate-none motion-safe:animate-spin' },
    },
    {
      loading: true,
      leading: false,
      trailing: true,
      class: { trailingIcon: 'animate-none motion-safe:animate-spin' },
    },
  ],
}
