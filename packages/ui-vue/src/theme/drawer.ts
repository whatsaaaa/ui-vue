import {
  dimmed,
  windowClose,
  windowDescription,
  windowEdge,
  windowPadding,
  windowSurface,
  windowTitle,
} from './modal.ts'
import { forcedEdge } from './shared.ts'

/*
 * A drawer: a window of the overlay, --ws-overlay-window-*, as the modal's is, along a side of
 * the screen. Its surface has the overlay's edge, a border that reads at 3:1, on the sides that
 * face the page, and the window's radius at the corners there: on the side across from the
 * screen's edge it comes from, or on all four where it stands in from the edges, inset. No ring
 * and no shadow. Its title and description are the modal's, and the page behind it is dimmed as
 * the modal's is.
 *
 * Its handle is a bar in the edge's color. Forced colors paint every background in the page
 * color, so there the handle has an edge in the text color, as a panel does; the window's edge is
 * a border, which forced colors keep.
 *
 * Vaul, which Nuxt UI draws the drawer with, slides it in and out by a stylesheet of its own,
 * outside Tailwind's layers, which a class of Tailwind's only wins over as !important. For a
 * reader who asks for less motion the window rests where it stands and fades in and out, as the
 * modal's does, and once open it moves at once, where vaul would carry it back after a drag.
 */
export default {
  slots: {
    overlay: dimmed,
    content: `${windowSurface} ${windowEdge} motion-reduce:transition-none! motion-reduce:data-[state=open]:animate-[fade-in_var(--ws-motion-duration-base)_var(--ws-motion-easing-out)]! motion-reduce:data-[state=closed]:animate-[fade-out_var(--ws-motion-duration-base)_var(--ws-motion-easing-in)]!`,
    // vaul draws the handle a little faded, and whole under the pointer: it is whole at rest
    handle: `bg-(--ws-overlay-border-rest)! opacity-100! ${forcedEdge}`,
    container: `gap-(--ws-space-16) ${windowPadding}`,
    header: 'items-start',
    title: windowTitle,
    description: windowDescription,
    footer: 'gap-(--ws-space-12)',
    // centered on the title's line, as the modal's is, and its icon ends where the content does
    close: `${windowClose} -mt-1 -me-2`,
  },
  variants: {
    inset: {
      true: {
        content: 'rounded-(--ws-overlay-window-radius) border-(length:--ws-overlay-border-width)',
      },
    },
  },
  compoundVariants: [
    {
      direction: 'top',
      inset: false,
      class: {
        content:
          'rounded-b-(--ws-overlay-window-radius) border-b-(length:--ws-overlay-border-width)',
      },
    },
    {
      direction: 'bottom',
      inset: false,
      class: {
        content:
          'rounded-t-(--ws-overlay-window-radius) border-t-(length:--ws-overlay-border-width)',
      },
    },
    {
      direction: 'left',
      inset: false,
      class: {
        content:
          'rounded-r-(--ws-overlay-window-radius) border-r-(length:--ws-overlay-border-width)',
      },
    },
    {
      direction: 'right',
      inset: false,
      class: {
        content:
          'rounded-l-(--ws-overlay-window-radius) border-l-(length:--ws-overlay-border-width)',
      },
    },
  ],
}
