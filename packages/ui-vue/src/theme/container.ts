/*
 * A container: what holds a page's content, centred, as wide as the frame at most, the system's
 * --ws-size-frame, where Nuxt UI takes its own width, --ui-container. At its sides is the phone's
 * gutter, --ws-space-16, below 64rem, as the frame's tab bar has, and --ws-space-32 from 64rem up.
 */
export default {
  base: 'max-w-frame px-(--ws-space-16) sm:px-(--ws-space-16) lg:px-(--ws-space-32)',
}
