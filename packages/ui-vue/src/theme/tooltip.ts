import { overlayPanel } from './shared.ts'

/*
 * The design system's tooltip spec, specs/tooltip.spec.json: a small tip of the overlay, the
 * surface in the overlay's edge with a tag's corners and a line of room, --ws-overlay-tip-*. Its
 * words are in the small label face and the text color, at most 20rem wide, where they wrap, a
 * word too long for a line breaking too, and Nuxt UI cuts them off. The keys of a shortcut follow
 * them as key caps, each the key cap's theme draws, in its own edge. Nuxt UI's dot between the
 * words and the keys is gone: the keys follow the words, on a narrow screen too.
 *
 * It fades in and out in the fast duration, and nothing moves, with less motion too: one that
 * opens right after another as well, which Nuxt UI shows at once.
 */

export default {
  slots: {
    content: `${overlayPanel} h-auto max-w-[20rem] gap-(--ws-space-8) px-(--ws-overlay-tip-padding-inline) py-(--ws-overlay-tip-padding-block) rounded-(--ws-overlay-tip-radius) font-mono text-label-sm text-text data-[state=delayed-open]:animate-[fade-in_var(--ws-motion-duration-fast)_var(--ws-motion-easing-out)] data-[state=instant-open]:animate-[fade-in_var(--ws-motion-duration-fast)_var(--ws-motion-easing-out)] data-[state=closed]:animate-[fade-out_var(--ws-motion-duration-fast)_var(--ws-motion-easing-in)]`,
    text: 'text-clip min-w-0 wrap-break-word font-mono text-label-sm text-text',
    // on every screen, where Nuxt UI shows them from the large screen up
    kbds: 'inline-flex gap-(--ws-space-4) not-first-of-type:before:content-none not-first-of-type:before:me-0',
  },
}
