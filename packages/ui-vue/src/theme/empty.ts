import { forcedEdge } from './shared.ts'

/*
 * An empty state: what a list or a view shows while it has nothing, a panel with an icon, a
 * title, a sentence and an action. Its title is a minor heading in mono, as a card's, and its
 * description the body's small text in the secondary color.
 *
 * Its variants are panels of the system: outline, the default, is a card's, the surface in an
 * edge of the border color; soft is on the raised color, and subtle on the raised color in the
 * same edge; solid is the text color, its words in the page color, as a solid card's; naked has
 * no panel. The edge is a border, not Nuxt UI's ring, so that forced colors keep it. There, the
 * solid and soft panels, whose fill is gone, take an edge in the text color, CanvasText.
 *
 * Its icon is in an avatar on the raised color, on the surface on a raised panel, at the system's
 * icon sizes. While it loads the icon turns, only for a reader who has not asked for less
 * motion; aria-busy says it loads.
 */

/** The avatar at each size: its box, its initials' type and its icon. */
const avatar = {
  xs: 'size-8 text-label [&>[data-slot=icon]]:size-icon',
  sm: 'size-9 text-label [&>[data-slot=icon]]:size-icon',
  md: 'size-10 text-h4 [&>[data-slot=icon]]:size-icon',
  lg: 'size-11 text-h4 [&>[data-slot=icon]]:size-icon-lg',
  xl: 'size-12 text-h3 [&>[data-slot=icon]]:size-icon-lg',
}

/** The title at each size: a label in semibold, then a minor heading. */
const title = {
  xs: 'text-label font-semibold',
  sm: 'text-label font-semibold',
  md: 'text-h4 font-(--ws-text-h4-font-weight)',
  lg: 'text-h4 font-(--ws-text-h4-font-weight)',
  xl: 'text-h3 font-(--ws-text-h3-font-weight)',
}

/** The description at each size: the body's small text, and the body's at xl. */
const description = {
  xs: 'text-body-sm',
  sm: 'text-body-sm',
  md: 'text-body-sm',
  lg: 'text-body-sm',
  xl: 'text-body',
}

const sizes = Object.keys(avatar) as (keyof typeof avatar)[]

export default {
  slots: {
    root: 'gap-(--ws-space-16) rounded-lg p-(--ws-space-16) sm:p-(--ws-space-24) lg:p-(--ws-space-32)',
    header: 'gap-(--ws-space-8)',
    avatar: 'mb-(--ws-space-8) bg-raised text-text-secondary',
    title: 'font-mono text-text',
    description: 'font-sans text-text-secondary',
    body: 'gap-(--ws-space-16)',
    actions: 'gap-(--ws-space-8)',
    footer: 'gap-(--ws-space-8)',
  },
  variants: {
    size: Object.fromEntries(
      sizes.map((size) => [
        size,
        { avatar: avatar[size], title: title[size], description: description[size] },
      ]),
    ),
    variant: {
      solid: {
        root: `bg-text ${forcedEdge}`,
        title: 'text-bg',
        description: 'text-bg',
      },
      outline: {
        root: 'bg-surface border-(length:--ws-border-width-thin) border-border ring-0',
        description: 'text-text-secondary',
      },
      soft: {
        root: `bg-raised ${forcedEdge}`,
        avatar: 'bg-surface',
        description: 'text-text-secondary',
      },
      subtle: {
        root: 'bg-raised border-(length:--ws-border-width-thin) border-border ring-0',
        avatar: 'bg-surface',
        description: 'text-text-secondary',
      },
      naked: {
        description: 'text-text-secondary',
      },
    },
    loading: {
      true: {
        avatar: 'motion-reduce:[&>[data-slot=icon]]:animate-none',
      },
    },
  },
}
