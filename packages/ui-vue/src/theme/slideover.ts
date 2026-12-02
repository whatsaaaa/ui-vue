import { dimmed, wholeWindowEdge, windowParts } from './modal.ts'

/*
 * The design system's slideover spec, specs/slideover.spec.json: the modal's window of the
 * terminal frame along a side of the screen, with its header bar, body and footer, over the page
 * dimmed in its own color. It takes the modal's window whole, its parts, its edge and its dimmed
 * page, from the modal's theme.
 *
 * It stands --ws-space-16 in from the screen's edges, so its four corners are the window's and
 * its edge is whole on every side: Nuxt UI's inset and the slideover flush with the screen's edge
 * draw alike. Along the end of the screen or its start it is at most 32rem wide, the modal's
 * width, and 2rem narrower than the screen. From the top or the bottom, which the spec leaves to a
 * drawer, it is the same window across the screen.
 *
 * The dimmed page fades in and out in the slow duration. The window slides in from its side and
 * back out in the slow duration, only for a reader who has not asked for less motion; with less,
 * it fades in and out where it stands.
 */

const fadeIn =
  'data-[state=open]:animate-[fade-in_var(--ws-motion-duration-slow)_var(--ws-motion-easing-out)]'
const fadeOut =
  'data-[state=closed]:animate-[fade-out_var(--ws-motion-duration-slow)_var(--ws-motion-easing-in)]'

export default {
  slots: {
    ...windowParts,
    overlay: dimmed,
    // no shadow and no ring from the small screen up, where Nuxt UI draws them
    content: `${windowParts.content} ${wholeWindowEdge} sm:ring-0 sm:[box-shadow:none]`,
  },
  variants: {
    side: {
      right: { content: 'max-w-[32rem] sm:max-w-[32rem]' },
      left: { content: 'max-w-[32rem] sm:max-w-[32rem]' },
    },
    inset: {
      true: { content: 'rounded-(--ws-overlay-window-radius)' },
    },
    transition: {
      true: { overlay: `${fadeIn} ${fadeOut}` },
    },
  },
  compoundVariants: [
    // inset or not, a margin of --ws-space-16 from the screen's edges
    { side: 'right', class: { content: 'w-[calc(100%-2rem)] inset-y-4 right-4' } },
    { side: 'left', class: { content: 'w-[calc(100%-2rem)] inset-y-4 left-4' } },
    { side: 'top', class: { content: 'max-h-[calc(100%-2rem)] inset-x-4 top-4' } },
    { side: 'bottom', class: { content: 'max-h-[calc(100%-2rem)] inset-x-4 bottom-4' } },
    {
      transition: true,
      side: 'right',
      class: {
        content: `${fadeIn} ${fadeOut} motion-safe:data-[state=open]:animate-[slide-in-from-right_var(--ws-motion-duration-slow)_var(--ws-motion-easing-out)] motion-safe:data-[state=closed]:animate-[slide-out-to-right_var(--ws-motion-duration-slow)_var(--ws-motion-easing-in)]`,
      },
    },
    {
      transition: true,
      side: 'left',
      class: {
        content: `${fadeIn} ${fadeOut} motion-safe:data-[state=open]:animate-[slide-in-from-left_var(--ws-motion-duration-slow)_var(--ws-motion-easing-out)] motion-safe:data-[state=closed]:animate-[slide-out-to-left_var(--ws-motion-duration-slow)_var(--ws-motion-easing-in)]`,
      },
    },
    {
      transition: true,
      side: 'top',
      class: {
        content: `${fadeIn} ${fadeOut} motion-safe:data-[state=open]:animate-[slide-in-from-top_var(--ws-motion-duration-slow)_var(--ws-motion-easing-out)] motion-safe:data-[state=closed]:animate-[slide-out-to-top_var(--ws-motion-duration-slow)_var(--ws-motion-easing-in)]`,
      },
    },
    {
      transition: true,
      side: 'bottom',
      class: {
        content: `${fadeIn} ${fadeOut} motion-safe:data-[state=open]:animate-[slide-in-from-bottom_var(--ws-motion-duration-slow)_var(--ws-motion-easing-out)] motion-safe:data-[state=closed]:animate-[slide-out-to-bottom_var(--ws-motion-duration-slow)_var(--ws-motion-easing-in)]`,
      },
    },
  ],
}
