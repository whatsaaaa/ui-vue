import { type ByColor, byColor, focusRing, forcedIcon } from './shared.ts'

/*
 * A breadcrumb is the design system's path, .ws-crumb, as a component, as its breadcrumb spec,
 * specs/breadcrumb.spec.json, draws it: the parts in the mono caption face in the secondary text
 * color, a slash between two in the faint text color, the text color under the pointer, and the
 * current part, the page itself, in the text color over a line of the brand color a medium border
 * wide. The line is a border, so forced colors keep it, in the text color there, and the current
 * part differs from the others without its color. The focus ring is the system's.
 *
 * Nuxt UI draws the separator as an icon, a chevron. The theme hides it and draws the slash as
 * generated content of the separator's item, with the room .ws-crumb gives it, and the item is
 * hidden from assistive technology already. A path wraps between two parts and keeps each part
 * whole, where Nuxt UI cuts a part that does not fit short.
 *
 * Every part has a medium border along its foot, in no color but the current one's, so that the row
 * is as tall at rest as with the current part in it. In forced colors a border of no color is drawn
 * in the text color, so there it is the page color, and the current part's the text color.
 *
 * One size and one look: the spec's parts stand at one size whatever the size of the controls
 * around the path. A color only changes what marks the current part, as the tabs' does.
 */

/** The current part's label, and its line: the text color and the brand color, or a status's. */
const current: ByColor = {
  primary: 'text-text border-brand forced-colors:border-[CanvasText]',
  success: 'text-tip-text border-tip forced-colors:border-[CanvasText]',
  info: 'text-note-text border-note forced-colors:border-[CanvasText]',
  warning: 'text-warning-text border-warning forced-colors:border-[CanvasText]',
  error: 'text-danger-text border-danger forced-colors:border-[CanvasText]',
  neutral: 'text-text border-text forced-colors:border-[CanvasText]',
}

export default {
  slots: {
    list: 'flex-wrap gap-0',
    item: 'shrink-0 max-w-full',
    link: 'rounded-none font-mono text-caption border-b-medium border-solid border-transparent forced-colors:border-[Canvas]',
    linkLeadingIcon: `size-(--ws-control-icon-size-xs) ${forcedIcon}`,
    linkLabel: 'overflow-visible whitespace-normal break-words',
    separator: "font-mono text-caption text-text-faint px-(--ws-space-4) before:content-['/']",
    separatorIcon: 'hidden',
  },
  variants: {
    active: {
      true: { link: 'font-normal' },
      false: { link: 'font-normal text-text-secondary' },
    },
    disabled: {
      true: { link: 'opacity-100 text-text-faint' },
    },
  },
  compoundVariants: [
    // the idle link under the pointer, at once: nothing in a path moves
    {
      disabled: false,
      active: false,
      to: true,
      class: { link: 'hover:text-text transition-none' },
    },
    ...byColor(current, { active: true }, 'link'),
    // Nuxt UI tints the focus outline with the color and widens it: the ring is the system's
    { class: { link: focusRing } },
  ],
}
