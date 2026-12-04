import { fadeIn, fadeOut, overlayPanel } from './shared.ts'

/*
 * The design system's modal spec, specs/modal.spec.json. A modal is a window of the terminal
 * frame, a panel of the overlay, --ws-overlay-*: the surface in the field border's edge, which
 * reads at 3:1, with the window's radius and no shadow. Its header is a bar as tall as the tab
 * bar, on the page color, with the title as a minor heading and the close button at its end. The
 * page behind it is dimmed in its own color. The edge is a border, so forced colors keep it.
 *
 * The window's padding is the overlay's from 64rem up; below it, as the frame's paddings narrow
 * there too, it is --ws-space-16.
 *
 * A slideover is the same window along a side of the screen, specs/slideover.spec.json: its
 * theme takes the window's parts from here. The other windows of the overlay, the drawer's, take
 * the parts they share with it from here too.
 */

/** A window's surface. */
export const windowSurface = 'bg-(--ws-overlay-bg-rest) other-fill'

/**
 * The color of a window's edge, with Nuxt UI's ring and shadow taken off: each window gives the
 * edge its width on the sides it has one.
 */
export const windowEdge = 'border-(--ws-overlay-border-rest) ring-0 [box-shadow:none]'

/** The room around what a window holds: the overlay's from 64rem up, --ws-space-16 below. */
export const windowPadding =
  'p-(--ws-space-16) sm:p-(--ws-space-16) lg:p-(--ws-overlay-window-padding)'

/** A window's title, a minor heading, and the sentence under it. */
export const windowTitle = 'font-mono font-(--ws-text-h4-font-weight) text-h4 text-text'
export const windowDescription = 'font-sans text-body-sm text-text-secondary'

/** A window's close button: a square of the small control. */
export const windowClose = 'shrink-0 size-(--ws-control-height-sm)'

/** The page behind a window, dimmed in its own color. */
export const dimmed = 'bg-[color-mix(in_srgb,var(--ws-color-bg)_80%,transparent)]'

/** The window's parts, which a modal and a slideover share, as Nuxt UI names their slots. */
export const windowParts = {
  content: `${windowSurface} divide-y-thin divide-border`,
  header:
    'items-start gap-3 min-h-(--ws-size-tab-bar) px-(--ws-space-16) py-0 sm:px-(--ws-space-16) lg:px-(--ws-overlay-window-padding) bg-bg',
  wrapper: 'flex-1 min-w-0 py-3',
  body: windowPadding,
  footer:
    'flex-wrap justify-end gap-(--ws-space-12) px-(--ws-space-16) py-(--ws-space-12) sm:px-(--ws-space-16) lg:px-(--ws-overlay-window-padding)',
  title: windowTitle,
  description: windowDescription,
  // In the header's flow, not over it, and smaller than the bar, so its focus ring has room
  // inside the window. Its box reaches into the header's padding, so its icon ends where the
  // content does.
  close: `static ${windowClose} mt-2 -me-2`,
}

/**
 * The window's edge whole, on every side, and its corners, which clip what is inside them: a
 * modal's and a slideover's.
 */
export const wholeWindowEdge = `${overlayPanel} rounded-(--ws-overlay-window-radius) overflow-hidden`

export default {
  slots: windowParts,
  variants: {
    transition: {
      true: {
        overlay: `${fadeIn} ${fadeOut}`,
        // the window grows into place, and only fades for a reader who asks for less motion
        content: `${fadeIn} ${fadeOut} motion-safe:data-[state=open]:animate-[scale-in_var(--ws-motion-duration-base)_var(--ws-motion-easing-out)] motion-safe:data-[state=closed]:animate-[scale-out_var(--ws-motion-duration-base)_var(--ws-motion-easing-in)]`,
      },
    },
    fullscreen: {
      false: {
        content: `w-[calc(100vw-2rem)] max-w-[32rem] ${wholeWindowEdge}`,
      },
    },
    overlay: {
      true: { overlay: dimmed },
    },
  },
}
