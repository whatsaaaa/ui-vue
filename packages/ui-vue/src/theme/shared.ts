/**
 * What the component themes share. Tailwind finds the classes it builds by reading the
 * compiled themes as text, so every class here and in the themes is written out whole: none is
 * put together from parts, and each color has its own line.
 *
 * Every slot is a string, merged onto Nuxt UI's own classes, where a class of the same kind
 * replaces Nuxt UI's: font-semibold its font-medium, disabled:opacity-100 its
 * disabled:opacity-75. Nuxt UI can also take a function that replaces a slot whole, but its
 * Vite plugin writes the config as JSON, so on Vue the function is lost.
 */

/** The colors of the theme. Nuxt UI's secondary has no role in the design system. */
export const colors = ['primary', 'success', 'info', 'warning', 'error'] as const

export type Color = (typeof colors)[number] | 'neutral'

/** One class list for each color, neutral included. */
export type ByColor = Record<Color, string>

/**
 * The design system's focus ring, as base.css draws it: two pixels of the interactive color,
 * three pixels out. Nuxt UI tints the outline with the component's color and widens it to
 * three pixels; these replace that.
 */
export const focusRing =
  'outline-interactive focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-3'

/*
 * Forced colors, Windows' contrast themes, take box shadows away and paint every background in
 * the page color. Nuxt UI draws the edge of a part with ring, a box shadow, and an icon as a mask
 * over its background, so in forced colors the edges, the icons and the fill of a checked control
 * are gone. These draw them again in the system's colors, and only in forced colors.
 */

/** The edge of a control: a border in the button border color, gray when it is disabled. */
export const forcedControlEdge =
  'forced-colors:border forced-colors:border-[ButtonBorder] forced-colors:disabled:border-[GrayText] forced-colors:aria-disabled:border-[GrayText]'

/** The edge of a panel or a tag: a border in the text color. */
export const forcedEdge = 'forced-colors:border forced-colors:border-[CanvasText]'

/**
 * The edge of a panel, a card's: a thin border in the border color, where Nuxt UI draws a ring,
 * with its ring and shadow taken off. A border, so that forced colors keep it.
 */
export const panelEdge =
  'border-(length:--ws-border-width-thin) border-border ring-0 [box-shadow:none]'

/**
 * The edge of a panel that draws none, as a soft one on its fill: a border of the same width in
 * no color, so that it is as tall as an outlined panel and its content on the same pixel, and in
 * forced colors, where its fill is gone, one in the text color.
 */
export const panelNoEdge = `border-(length:--ws-border-width-thin) border-transparent ${forcedEdge}`

/**
 * The edge of what has no panel at all, as a naked one: a border of the same width in no color,
 * for the same height, and in the page color in forced colors, which would paint one in no color.
 */
export const noPanelEdge =
  'border-(length:--ws-border-width-thin) border-transparent forced-colors:border-[Canvas]'

/*
 * The raised color is the fill of the neutral tag and of Nuxt UI's neutral avatar, and of many a
 * panel and control: a subtle or soft panel, a neutral soft button, a subtle field, the item the
 * pointer is on. On such a fill the tag and an avatar without an image would lose their shape, so
 * there, and only there, they have a thin edge in the border color, inside their size: the tag's
 * is in badge.ts, the avatar's in index.css, as the package does not theme the avatar.
 *
 * So every fill of the themes says what it is, in the state its color is in, by one of the
 * utilities index.css defines, which set --raised-edge-width, the width of that edge, for what the
 * part with the fill holds:
 *
 *   raised-fill   the raised color, whatever the tier calls it: bg-raised, the neutral status and
 *                 tag, the ghost and secondary button and the menu item under the pointer, a
 *                 table's row under it
 *   other-fill    any other color
 *   no-fill       the fill is gone, as a disabled field's: what it holds takes what is behind it
 *
 * A part with no fill of its own, as a ghost card or an outlined button at rest, says nothing and
 * keeps the width around it. Where the fill is drawn before or after the part, as a menu item's,
 * the part itself says it, in the same state, so that what it holds inherits it. A tag that holds
 * an avatar reads the width for its own edge, so its fill is said on the avatar's slot.
 */

/** A fill of the raised color: the tag and the avatar on it have an edge. */
export const raised = 'raised-fill'

/** A fill of another color, which can lie on a raised one: the tag and the avatar have none. */
export const unraised = 'other-fill'

/**
 * A checked control's fill: the selection's colors, gray in a disabled control, kept as they are,
 * so that its mark, painted in the text color, keeps the fill's text color.
 */
export const forcedChecked =
  'forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:forced-color-adjust-none forced-colors:in-disabled:bg-[GrayText] forced-colors:in-disabled:text-[Canvas]'

/**
 * The mark of a checked control, where it is an icon drawn as a mask: in the fill's text color,
 * where the stylesheet paints every icon in the text color of the page.
 */
export const forcedMark =
  'forced-colors:not-[svg]:bg-[HighlightText] forced-colors:in-disabled:not-[svg]:bg-[Canvas]'

/**
 * An icon drawn as a mask, in the text color, gray inside a disabled control as its label is: a
 * button, a select's trigger or a tab. An input's icons sit beside the input, not inside it, so
 * they keep the text color when it is disabled. An icon drawn as an SVG, as Nuxt UI draws them on
 * Vue, takes the text color by the stylesheet, index.css, and a fill behind it would hide it.
 */
export const forcedIcon =
  'forced-colors:not-[svg]:bg-[CanvasText] forced-colors:in-disabled:not-[svg]:bg-[GrayText] forced-colors:in-aria-disabled:not-[svg]:bg-[GrayText]'

/**
 * The option or the item of an open list the pointer or the arrow keys are on: its fill, drawn
 * before it, is gone in forced colors, so the fill's box is outlined in the selection color there.
 */
export const forcedHighlight =
  'forced-colors:data-highlighted:not-data-disabled:before:border forced-colors:data-highlighted:not-data-disabled:before:border-[Highlight]'

/**
 * Color changes on hover and focus, in the fast duration, unless the reader asks for less motion.
 * Nuxt UI puts transition-colors on its controls; this adds it where it does not, and takes it
 * off for a reader who asks for less motion.
 */
export const transition = 'transition-colors motion-reduce:transition-none'

/**
 * A panel of the overlay, --ws-overlay-*: the surface in the overlay's edge, a border of the
 * field border's color that reads at 3:1 on the panel and on the page, with no shadow and no
 * ring. A modal's and a slideover's window, a popover, a tooltip and a toast each add their own
 * radius and padding. The edge is a border, so forced colors keep it.
 */
export const overlayPanel =
  'bg-(--ws-overlay-bg-rest) other-fill border-(length:--ws-overlay-border-width) border-(--ws-overlay-border-rest) ring-0 [box-shadow:none]'

/**
 * A panel of the overlay coming in and going: a fade in the base duration, eased out as it comes
 * and in as it goes. What also moves, a window that grows or a panel that slides, does so only for
 * a reader who has not asked for less motion, and comes over these.
 */
export const fadeIn =
  'data-[state=open]:animate-[fade-in_var(--ws-motion-duration-base)_var(--ws-motion-easing-out)]'
export const fadeOut =
  'data-[state=closed]:animate-[fade-out_var(--ws-motion-duration-base)_var(--ws-motion-easing-in)]'

/**
 * Text on a solid fill. The fill of a status is its text color, which reads on the page in both
 * themes, so the page color reads on it: in the light theme every status fill is the text
 * color, and the word on it carries the status. For danger that is the brand fill and the text
 * on it, a pair the design system checks.
 */
export const solid: ByColor = {
  primary: 'bg-interactive other-fill text-on-interactive',
  success: 'bg-tip-text other-fill text-bg',
  info: 'bg-note-text other-fill text-bg',
  warning: 'bg-warning-text other-fill text-bg',
  error: 'bg-danger-text other-fill text-bg',
  neutral: 'bg-text other-fill text-bg',
}

/** A tint of the color under its text color: the tag, and the status blocks of the system. */
export const tint: ByColor = {
  primary: 'bg-tag-bg other-fill text-tag-text',
  success: 'bg-tip-tint other-fill text-tip-text',
  info: 'bg-note-tint other-fill text-note-text',
  warning: 'bg-warning-tint other-fill text-warning-text',
  error: 'bg-danger-tint other-fill text-danger-text',
  neutral: 'bg-raised raised-fill text-text',
}

/** The color as text on the page. A status takes its text color, which can differ from it. */
export const text: ByColor = {
  primary: 'text-interactive',
  success: 'text-tip-text',
  info: 'text-note-text',
  warning: 'text-warning-text',
  error: 'text-danger-text',
  neutral: 'text-text',
}

/** The color as an outline drawn inside the box, which takes no room. */
export const ring: ByColor = {
  primary: 'ring-interactive',
  success: 'ring-tip',
  info: 'ring-note',
  warning: 'ring-warning',
  error: 'ring-danger',
  neutral: 'ring-field-border',
}

/**
 * One compound variant for each color, from a class list for each. With a slot the classes go
 * to that slot, without one to the component's first.
 */
export function byColor<Conditions extends object>(
  classes: ByColor,
  conditions: Conditions,
  slot?: string,
): (Conditions & { color: Color; class: string | Record<string, string> })[] {
  return (Object.keys(classes) as Color[]).map((color) => ({
    color,
    ...conditions,
    class: slot ? { [slot]: classes[color] } : classes[color],
  }))
}

/*
 * The blocks of a page: a hero, a header, a section and a call to action. Their titles are the
 * system's headings in mono, each its compact size below 64rem, the system's one breakpoint for
 * type. Nuxt UI sets them tight and bold: the weight and the letter spacing are the style's.
 */

/** The overline: mono, bold, in capitals and spaced out, as a heading over a group is. */
export const overline = 'font-mono font-(--ws-text-overline-font-weight) text-overline uppercase'

/** The line over a title: the overline, in the brand's text color, an accent. */
export const headline = `${overline} text-brand-text`

/**
 * A section's title, and a call to action's: a section heading. Nuxt UI's sizes change at sm:
 * and lg:, where the heading is written again so that it replaces them.
 */
export const sectionTitle =
  'font-mono text-h2-compact sm:text-h2-compact lg:text-h2 font-(--ws-text-h2-compact-font-weight) lg:font-(--ws-text-h2-font-weight) tracking-(--ws-text-h2-compact-letter-spacing) lg:tracking-(--ws-text-h2-letter-spacing) text-text'

/** The words under a section's title: the lead, the body's opening paragraph. */
export const sectionDescription = 'font-sans text-lead sm:text-lead text-text-secondary'

/** An icon that marks a block or a feature: a graphic at the large icon size, in brand. */
export const markIcon = 'size-icon-lg text-brand'
