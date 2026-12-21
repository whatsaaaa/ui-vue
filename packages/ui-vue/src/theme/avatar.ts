import { forcedEdge } from './shared.ts'

/*
 * An avatar: a person or a thing as a circle, an image or, with none, the person's initials or an
 * icon in the mono label face. Its nine sizes are Nuxt UI's, 16 to 48 px, kept as they are: Nuxt
 * UI reads an avatar's size from its size-N class to size the image it loads. The initials are in
 * the system's smallest text styles, which a 16 px avatar can only just hold: two letters fit with no room
 * to spare, and anything wider is clipped by the circle, not drawn as an ellipsis or outside it.
 *
 * Without an image it is a tag's circle: neutral on the raised color, by its role bg-raised, which
 * index.css's rule of the avatar's edge reads, and a color on its tag tint, as the badge draws it,
 * its initials or icon in the tag's text color. The avatar says nothing of its own fill (see
 * shared.ts): its edge reads the fill behind it, and a tag or a field that holds one names its own
 * on the avatar's slot.
 *
 * In forced colors its fill is gone, so an avatar has a border in the text color there, which the
 * image sits inside.
 */

/**
 * The type and the icon of one size, set on the avatar, where Nuxt UI sets its own: the initials
 * take the type, and the icon one of the system's two sizes, 16 px up to xl and 20 px above.
 */
const type = (text: string, icon: 'size-icon' | 'size-icon-lg' = 'size-icon') => ({
  root: text,
  icon,
})

/**
 * The initials and the icon take the text color of the avatar, which a part around it, a
 * timeline's indicator, changes with its state: Nuxt UI sets their own.
 */
const inherit = { fallback: 'text-inherit', icon: 'text-inherit' }

export default {
  slots: {
    root: `rounded-(--ws-radius-full) ${forcedEdge}`,
    fallback: 'font-mono font-normal overflow-hidden whitespace-nowrap text-clip',
  },
  variants: {
    color: {
      primary: {
        root: 'bg-(--ws-tag-primary-bg-rest) text-(--ws-tag-primary-text-rest)',
        ...inherit,
      },
      success: {
        root: 'bg-(--ws-tag-success-bg-rest) text-(--ws-tag-success-text-rest)',
        ...inherit,
      },
      info: {
        root: 'bg-(--ws-tag-info-bg-rest) text-(--ws-tag-info-text-rest)',
        ...inherit,
      },
      warning: {
        root: 'bg-(--ws-tag-warning-bg-rest) text-(--ws-tag-warning-text-rest)',
        ...inherit,
      },
      error: {
        root: 'bg-(--ws-tag-danger-bg-rest) text-(--ws-tag-danger-text-rest)',
        ...inherit,
      },
      neutral: { root: 'bg-raised text-(--ws-tag-neutral-text-rest)', ...inherit },
    },
    size: {
      '3xs': type('text-caption'),
      '2xs': type('text-caption'),
      xs: type('text-caption'),
      sm: type('text-caption'),
      md: type('text-label-sm'),
      lg: type('text-label'),
      xl: type('text-label'),
      '2xl': type('text-label', 'size-icon-lg'),
      '3xl': type('text-body-sm', 'size-icon-lg'),
    },
  },
}
