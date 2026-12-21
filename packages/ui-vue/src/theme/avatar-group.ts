/*
 * A group of avatars, overlapping, each cut out of the one it lies on by a rim in the page color:
 * an outline, which takes no room and which forced colors keep, where Nuxt UI draws a ring, a box
 * shadow, which they take away. The rim is as wide as Nuxt UI's, at the system's border widths:
 * thin, medium and thick. Its overlap is Nuxt UI's.
 *
 * The rim is in the page color only while the avatar has no focus: a part that makes an avatar a
 * link, as a blog post's author, sets the focus ring's color on it at rest, which the rim would
 * otherwise show, and the ring on focus is in the interactive color, not in the page's.
 *
 * In forced colors the rim is the page color, so the avatars, each with the border of an avatar
 * there, keep apart where they overlap.
 */

const rim = {
  thin: 'outline-solid outline-(length:--ws-border-width-thin) not-focus-visible:outline-bg forced-colors:not-focus-visible:outline-[Canvas]',
  medium:
    'outline-solid outline-(length:--ws-border-width-medium) not-focus-visible:outline-bg forced-colors:not-focus-visible:outline-[Canvas]',
  thick:
    'outline-solid outline-(length:--ws-border-width-thick) not-focus-visible:outline-bg forced-colors:not-focus-visible:outline-[Canvas]',
}

export default {
  variants: {
    size: {
      '3xs': { base: `${rim.thin} ring-0` },
      '2xs': { base: `${rim.thin} ring-0` },
      xs: { base: `${rim.thin} ring-0` },
      sm: { base: `${rim.medium} ring-0` },
      md: { base: `${rim.medium} ring-0` },
      lg: { base: `${rim.medium} ring-0` },
      xl: { base: `${rim.thick} ring-0` },
      '2xl': { base: `${rim.thick} ring-0` },
      '3xl': { base: `${rim.thick} ring-0` },
    },
  },
}
