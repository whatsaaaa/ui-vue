/*
 * A user: an avatar beside a name and a line under it, in the system's type, the name in the mono
 * label face in the text color and the line in Inter in the secondary text color. A user that is a
 * link is a link of the system: its name in the interactive color and underlined, the line thicker
 * under the pointer or the focus, and the system's focus ring around the whole user. Its avatar
 * keeps still: the pointer is shown by the name's line, not by motion.
 *
 * The name and the line are at the type of the size, from the label type down to the caption, one
 * style for the two smallest sizes and one for the two largest.
 */

const small = { name: 'text-caption', description: 'text-caption' }
const medium = { name: 'text-label-sm', description: 'text-caption' }
const large = { name: 'text-label', description: 'text-body-sm' }
const larger = { name: 'text-body-sm', description: 'text-body-sm' }

export default {
  slots: {
    name: 'font-mono font-normal',
    description: 'font-sans text-text-secondary',
  },
  variants: {
    to: {
      true: {
        root: 'rounded-(--ws-radius-xs) outline-interactive has-focus-visible:outline-2 has-focus-visible:outline-solid has-focus-visible:outline-offset-3 transition-none',
        name: 'text-interactive underline decoration-1 underline-offset-[0.2em] peer-hover:text-interactive peer-hover:decoration-2 peer-focus-visible:text-interactive peer-focus-visible:decoration-2 transition-none',
        description:
          'peer-hover:text-text-secondary peer-focus-visible:text-text-secondary transition-none',
        avatar: 'group-hover/user:scale-100 group-has-focus-visible/user:scale-100 transition-none',
      },
      false: { name: 'text-text', description: '' },
    },
    size: {
      '3xs': small,
      '2xs': small,
      xs: small,
      sm: medium,
      md: medium,
      lg: large,
      xl: large,
      '2xl': larger,
      '3xl': larger,
    },
  },
}
