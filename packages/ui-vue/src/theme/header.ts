import { focusRing } from './shared.ts'

/*
 * An app's header: a bar on the page color, apart from the page by a border of the border color,
 * where Nuxt UI blurs the page through a bar that lets it show. Its title is the brand of the
 * frame's tab bar, a label in mono, extra bold, in the text color with no line, under the pointer
 * too, though it is a link; the focus ring is the system's. It is restyled lightly: the frame's
 * tab bar stays the system's shell, and an app in the frame keeps it as its header. The border is
 * a border, so forced colors keep it.
 *
 * Below 64rem its links are in a menu, which a button at its side opens over the page: the
 * menu's header and body take the phone's gutter, --ws-space-16, as the bar's content does.
 */
export default {
  slots: {
    root: 'bg-bg other-fill backdrop-blur-none border-b-thin border-border',
    container: 'gap-(--ws-space-12)',
    left: 'gap-(--ws-space-6)',
    right: 'gap-(--ws-space-6)',
    title: `font-mono text-label font-(--ws-font-weight-extrabold) text-text hover:text-text no-underline gap-(--ws-space-6) ${focusRing}`,
    header: 'px-(--ws-space-16) sm:px-(--ws-space-16) gap-(--ws-space-12)',
    body: 'p-(--ws-space-16) sm:p-(--ws-space-16)',
  },
  variants: {
    toggleSide: {
      left: { toggle: '-ms-(--ws-space-6)' },
      right: { toggle: '-me-(--ws-space-6)' },
    },
  },
}
