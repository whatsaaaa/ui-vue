import {
  message,
  messageVariants,
  statusIcon,
  statusIconLabel,
  statusIconShape,
  statusLabel,
} from './alert.ts'
import { type ByColor, byColor, focusRing, overlayPanel } from './shared.ts'

/*
 * The design system's toast spec, specs/toast.spec.json: an alert on a panel of the overlay. The
 * surface in the overlay's edge on every side, with an alert's corners and room,
 * --ws-overlay-toast-*, and inside the edge a bar of its status color at its start. Its icon and
 * its title are in the status's label color, and it says what it says as an alert does: its
 * parts are the alert's, from the alert's theme. Its kinds are Nuxt UI's colors:
 *
 *   success, info, warning, neutral  that color
 *   danger                           error
 *
 * They read the status group of the component tier by name, --ws-status-*, as the alert does.
 * Nuxt UI's default color, primary, has no kind in the spec, as the success kind is in the
 * interactive color's hue: a primary toast draws as the neutral kind.
 *
 * The bar is a fill, drawn before the toast's content, which forced colors take away with every
 * fill: there the title and the icon are in the text color, and the kind stays in the icon each
 * status kind draws of its own and in the title, which says it. Each status kind's icon is the
 * spec's, from the system's masks, unless the app passes one, as an alert's is.
 *
 * Nuxt UI's toaster, which stacks the toasts at the edge of the screen, draws how they come and
 * go: the package leaves its theme as it is, docs/specs.md says so.
 */

/** The bar at the toast's start: the status's border color, as an alert's bar. */
const bar: ByColor = {
  primary: 'before:bg-(--ws-status-neutral-border-rest)',
  success: 'before:bg-(--ws-status-success-border-rest)',
  info: 'before:bg-(--ws-status-info-border-rest)',
  warning: 'before:bg-(--ws-status-warning-border-rest)',
  error: 'before:bg-(--ws-status-danger-border-rest)',
  neutral: 'before:bg-(--ws-status-neutral-border-rest)',
}

export default {
  slots: {
    // the bar inside the edge, along the whole start, clipped by the corners as the content is
    root: `${overlayPanel} text-text gap-x-(--ws-space-8) gap-y-0 px-(--ws-overlay-toast-padding-inline) py-(--ws-overlay-toast-padding-block) rounded-(--ws-overlay-toast-radius) before:absolute before:inset-y-0 before:start-0 before:w-(--ws-border-width-thick) before:content-[''] ${statusIconShape}`,
    ...message,
    // no bar of the time left, which the spec leaves out: a toast waits while the reader is on it
    progress: 'hidden',
  },
  variants: messageVariants,
  compoundVariants: [
    // over Nuxt UI's outline of each color: the system's focus ring, as the toast can have the
    // focus
    { class: { root: focusRing } },
    ...byColor(bar, {}, 'root'),
    ...byColor(statusLabel, {}, 'title'),
    ...byColor(statusLabel, {}, 'icon'),
    ...byColor(statusIcon, {}, 'root'),
    ...byColor(statusIconLabel, {}, 'root'),
  ],
}
