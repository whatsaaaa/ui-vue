import { closeButton } from './button.ts'
import { type ByColor, byColor, forcedIcon } from './shared.ts'

/*
 * The alert of the design system's spec, specs/alert.spec.json: the system's callout, ws-callout,
 * as a component. A tint of its status with a bar of its color at its inline start, an icon, a
 * title in the mono label face, a sentence under it, buttons for what to do and a close button as
 * a modal's. Its kinds are the badge's, Nuxt UI's colors and variants, and soft is the default:
 *
 *   success, info, warning, neutral  that color, soft
 *   danger                           error, soft
 *   outline                          neutral, outline
 *
 * They read the component tier by name, --ws-status-*, which ws-callout reads too, so a change of
 * the tier reaches both. Nuxt UI's default color, primary, has no kind in the spec, as the success
 * kind is in the interactive color's hue: a primary alert draws as the neutral kind, in every
 * variant. Subtle draws as soft. An alert on a solid fill, which the spec leaves out, keeps
 * working: the fill of a status is its text color, under the page color, as a solid badge's is,
 * and its bar the fill's color. An outline in a status color is that color's edge and title.
 *
 * The bar and the outlined alert's edge are borders, not Nuxt UI's ring, so that forced colors
 * keep them; there the icon, which says the kind with the title, is in the text color. Each
 * status kind draws the spec's icon of its own, from the system's masks, unless the app passes
 * one: see statusIcon.
 */

/**
 * The tint, its bar and the text on it: the status group of the tier. The neutral kind's tint is
 * the raised color, where a neutral tag and an avatar without an image have an edge (see
 * shared.ts); a status's is not.
 */
const tint: ByColor = {
  primary:
    'bg-(--ws-status-neutral-bg-rest) raised-fill border-(--ws-status-neutral-border-rest) text-text',
  success:
    'bg-(--ws-status-success-bg-rest) other-fill border-(--ws-status-success-border-rest) text-text',
  info: 'bg-(--ws-status-info-bg-rest) other-fill border-(--ws-status-info-border-rest) text-text',
  warning:
    'bg-(--ws-status-warning-bg-rest) other-fill border-(--ws-status-warning-border-rest) text-text',
  error:
    'bg-(--ws-status-danger-bg-rest) other-fill border-(--ws-status-danger-border-rest) text-text',
  neutral:
    'bg-(--ws-status-neutral-bg-rest) raised-fill border-(--ws-status-neutral-border-rest) text-text',
}

/**
 * The title and the icon on a tint: its label color, the text color in the light theme. A toast's
 * title and icon are in it too, on the overlay's surface.
 */
export const statusLabel: ByColor = {
  primary: 'text-(--ws-status-neutral-text-rest)',
  success: 'text-(--ws-status-success-text-rest)',
  info: 'text-(--ws-status-info-text-rest)',
  warning: 'text-(--ws-status-warning-text-rest)',
  error: 'text-(--ws-status-danger-text-rest)',
  neutral: 'text-(--ws-status-neutral-text-rest)',
}

/** A solid fill, a status's text color, with its bar in the same color. */
const solid: ByColor = {
  primary: 'bg-text border-text text-bg',
  success: 'bg-tip-text border-tip-text text-bg',
  info: 'bg-note-text border-note-text text-bg',
  warning: 'bg-warning-text border-warning-text text-bg',
  error: 'bg-danger-text border-danger-text text-bg',
  neutral: 'bg-text border-text text-bg',
}

/** The edge of the outlined alert: the border color, as a card's, or a status's own color. */
const edge: ByColor = {
  primary: 'border-border',
  success: 'border-tip',
  info: 'border-note',
  warning: 'border-warning',
  error: 'border-danger',
  neutral: 'border-border',
}

/** The title and the icon of the outlined alert: the text color, or a status's text color. */
const outlineLabel: ByColor = {
  primary: 'text-text',
  success: 'text-tip-text',
  info: 'text-note-text',
  warning: 'text-warning-text',
  error: 'text-danger-text',
  neutral: 'text-text',
}

/**
 * Each status kind's own icon, the one its spec names, from the system's masks: Lucide's
 * circle-check, info, triangle-alert and octagon-alert. Nuxt UI draws an alert's or a toast's icon
 * from `icon` alone, whatever its color, so the root draws this one after its content, moved first
 * to where Nuxt UI puts the icon, and only while the wrapper is its first element: an icon, an
 * avatar or a leading slot the app passes is drawn in its place. Primary and neutral have no
 * status, and no icon of their own.
 */
export const statusIcon: ByColor = {
  primary: '',
  success:
    "has-[>[data-slot=wrapper]:first-child]:after:content-[''] after:mask-(--ws-icon-circle-check)",
  info: "has-[>[data-slot=wrapper]:first-child]:after:content-[''] after:mask-(--ws-icon-note)",
  warning:
    "has-[>[data-slot=wrapper]:first-child]:after:content-[''] after:mask-(--ws-icon-warning)",
  error:
    "has-[>[data-slot=wrapper]:first-child]:after:content-[''] after:mask-(--ws-icon-octagon-alert)",
  neutral: '',
}

/**
 * Where the status icon is drawn and how large, as the icon is, and in forced colors in the text
 * color, as a mask's fill would be the page's there. Every after: class gives the root an ::after,
 * empty and in the flex row with its gap, so it has none but where statusIcon draws one.
 */
export const statusIconShape = `after:content-none after:order-first after:shrink-0 after:size-icon after:mt-[calc((var(--ws-text-label-font-size)*var(--ws-text-label-line-height)-var(--ws-size-icon))/2)] after:mask-center after:mask-no-repeat after:mask-size-(--ws-size-icon) forced-colors:after:bg-[CanvasText]`

/** The status icon on a tint, and a toast's: in its label color, the title's. */
export const statusIconLabel: ByColor = {
  primary: '',
  success: 'after:bg-(--ws-status-success-text-rest)',
  info: 'after:bg-(--ws-status-info-text-rest)',
  warning: 'after:bg-(--ws-status-warning-text-rest)',
  error: 'after:bg-(--ws-status-danger-text-rest)',
  neutral: '',
}

/** The status icon of an outlined alert: its status's text color, the title's. */
const outlineIconLabel: ByColor = {
  primary: '',
  success: 'after:bg-tip-text',
  info: 'after:bg-note-text',
  warning: 'after:bg-warning-text',
  error: 'after:bg-danger-text',
  neutral: '',
}

/**
 * What an alert and a toast say, and how, as Nuxt UI names their slots alike: an icon on the
 * title's first line, the title in the mono label face, a sentence under it in the body face, the
 * buttons for what to do and a close button, the ghost button of a modal's. A toast is an alert on
 * a panel of the overlay: its theme takes these from here.
 */
export const message = {
  title: 'font-mono text-label font-semibold',
  description: 'font-sans text-body-sm text-text opacity-100',
  // on the title's first line: half of what the line is taller than the icon above it
  icon: `size-icon mt-[calc((var(--ws-text-label-font-size)*var(--ws-text-label-line-height)-var(--ws-size-icon))/2)] ${forcedIcon}`,
  actions: 'gap-(--ws-space-8)',
  // as tall as the title's line, by the margins that center it on it, so that it adds no room
  close: `${closeButton} -my-[calc((var(--ws-control-height-sm)-var(--ws-text-label-font-size)*var(--ws-text-label-line-height))/2)] -me-(--ws-space-8)`,
}

/** Where the parts of a message go, by Nuxt UI's variants of an alert and a toast alike. */
export const messageVariants = {
  orientation: {
    // the icon and the buttons at the top, on the title's line, where Nuxt UI centers them on
    // the whole message
    horizontal: { root: 'items-start' },
    vertical: { actions: 'mt-(--ws-space-12)' },
  },
  title: {
    true: { description: 'mt-(--ws-space-4)' },
  },
}

export default {
  slots: {
    // the bar is a border at the inline start, with the corners on its side square
    root: `gap-x-(--ws-space-8) gap-y-0 px-(--ws-space-16) py-(--ws-space-14) rounded-s-none rounded-e-lg border-s-thick border-solid text-text ${statusIconShape}`,
    ...message,
  },
  variants: messageVariants,
  compoundVariants: [
    // no ring, which Nuxt UI draws as the edge of the outlined and the subtle alert
    { class: { root: 'ring-0 [box-shadow:none]' } },
    ...byColor(statusIcon, {}, 'root'),
    ...byColor(tint, { variant: ['soft', 'subtle'] }, 'root'),
    ...byColor(statusLabel, { variant: ['soft', 'subtle'] }, 'title'),
    ...byColor(statusLabel, { variant: ['soft', 'subtle'] }, 'icon'),
    ...byColor(statusIconLabel, { variant: ['soft', 'subtle'] }, 'root'),
    ...byColor(solid, { variant: 'solid' }, 'root'),
    {
      variant: 'solid',
      class: {
        root: 'other-fill after:bg-bg',
        title: 'text-bg',
        description: 'text-bg',
        icon: 'text-bg',
        close: 'text-bg hover:text-bg active:text-bg hover:bg-bg/15 active:bg-bg/15',
      },
    },
    ...byColor(edge, { variant: 'outline' }, 'root'),
    ...byColor(outlineLabel, { variant: 'outline' }, 'title'),
    ...byColor(outlineLabel, { variant: 'outline' }, 'icon'),
    ...byColor(outlineIconLabel, { variant: 'outline' }, 'root'),
    // the outlined alert's edge, on every side, round at every corner
    { variant: 'outline', class: { root: 'bg-transparent text-text border-thin rounded-lg' } },
  ],
  defaultVariants: {
    variant: 'soft',
  },
}
