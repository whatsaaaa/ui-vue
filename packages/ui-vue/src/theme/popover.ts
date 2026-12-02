import { fadeIn, fadeOut, overlayPanel } from './shared.ts'

/*
 * The design system's popover spec, specs/popover.spec.json: a panel of the overlay next to the
 * control that opened it, the surface in the overlay's edge with a card's corners and room around
 * what it holds, --ws-overlay-panel-*. What it holds starts inside that room, a calendar too, and
 * the controls in it keep their own edges and focus rings. It is as wide as what it holds, and
 * never wider than the screen less --ws-space-16 on each side.
 *
 * It fades in and out in the base duration. It also slides a little away from its trigger as it
 * comes, by the side Reka places it on, only for a reader who has not asked for less motion.
 *
 * Nuxt UI's arrow is left as it is: the spec draws none, and Nuxt UI draws it only where the app
 * asks for it with arrow.
 */

export default {
  slots: {
    content: `${overlayPanel} text-text max-w-[calc(100vw-2rem)] rounded-(--ws-overlay-panel-radius) p-(--ws-overlay-panel-padding) ${fadeIn} ${fadeOut} motion-safe:data-[state=open]:data-[side=bottom]:animate-[slide-in-from-top-and-fade_var(--ws-motion-duration-base)_var(--ws-motion-easing-out)] motion-safe:data-[state=open]:data-[side=top]:animate-[slide-in-from-bottom-and-fade_var(--ws-motion-duration-base)_var(--ws-motion-easing-out)] motion-safe:data-[state=open]:data-[side=right]:animate-[slide-in-from-left-and-fade_var(--ws-motion-duration-base)_var(--ws-motion-easing-out)] motion-safe:data-[state=open]:data-[side=left]:animate-[slide-in-from-right-and-fade_var(--ws-motion-duration-base)_var(--ws-motion-easing-out)]`,
  },
}
