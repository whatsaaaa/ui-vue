import {
  type ByColor,
  byColor,
  forcedEdge,
  forcedIcon,
  raised,
  transition,
  unraised,
} from './shared.ts'

/*
 * A banner: a message across the top of the page, on the status group of the component tier,
 * which the alert and the callout, .ws-callout, read too. Each color is a status kind, the tint
 * of the kind under the color of its text, which the title and the icon take:
 *
 *   success, info, warning, neutral  that kind
 *   error                            danger
 *   primary                          neutral
 *
 * The status group has no primary kind, as the alert's spec has none: the success kind is in the
 * hue of the interactive color, and a message is not a control. So primary, Nuxt UI's default,
 * is a message with no status, the neutral kind: the raised color under the text color.
 *
 * They read the tier by name, --ws-status-*, so a change of the tier reaches them. The title is
 * a label in mono, semibold, as an alert's title. Its actions and its close button are Nuxt UI's
 * neutral buttons: the outline and the ghost ones draw their words in the text color, which reads
 * on every tint of the status group in both themes, so an outline button reads on the banner as
 * on the page, and the solid one has a fill of its own.
 *
 * Forced colors paint every background in the page color, so the tint would be gone: there the
 * banner has an edge in the text color, CanvasText, so that it stays apart from the page.
 *
 * A banner that is a link changes no color under the pointer: its title is underlined, as a
 * link's words are, and the focus ring is the system's, drawn inside its edge as on a tab.
 */

/**
 * The tint of each kind, under the color of its text. The neutral kind's is the raised color, where
 * a neutral tag and an avatar without an image have an edge (see shared.ts); a status's is not.
 */
const kind: ByColor = {
  primary: `bg-(--ws-status-neutral-bg-rest) ${raised}`,
  success: `bg-(--ws-status-success-bg-rest) ${unraised}`,
  info: `bg-(--ws-status-info-bg-rest) ${unraised}`,
  warning: `bg-(--ws-status-warning-bg-rest) ${unraised}`,
  error: `bg-(--ws-status-danger-bg-rest) ${unraised}`,
  neutral: `bg-(--ws-status-neutral-bg-rest) ${raised}`,
}

/** The color of the kind's text: the title's and the icon's. */
const kindText: ByColor = {
  primary: 'text-(--ws-status-neutral-text-rest)',
  success: 'text-(--ws-status-success-text-rest)',
  info: 'text-(--ws-status-info-text-rest)',
  warning: 'text-(--ws-status-warning-text-rest)',
  error: 'text-(--ws-status-danger-text-rest)',
  neutral: 'text-(--ws-status-neutral-text-rest)',
}

/** A link's tint under the pointer: the same as at rest, where Nuxt UI darkens it. */
const kindHover: ByColor = {
  primary: 'hover:bg-(--ws-status-neutral-bg-rest)',
  success: 'hover:bg-(--ws-status-success-bg-rest)',
  info: 'hover:bg-(--ws-status-info-bg-rest)',
  warning: 'hover:bg-(--ws-status-warning-bg-rest)',
  error: 'hover:bg-(--ws-status-danger-bg-rest)',
  neutral: 'hover:bg-(--ws-status-neutral-bg-rest)',
}

export default {
  slots: {
    root: `${transition} text-text ${forcedEdge}`,
    container: 'h-(--ws-space-48) gap-(--ws-space-12)',
    center: 'gap-(--ws-space-8)',
    icon: `size-icon ${forcedIcon}`,
    title: 'font-mono font-semibold text-label',
    actions: 'gap-(--ws-space-6)',
    close: 'text-text hover:bg-text/10 focus-visible:bg-transparent -me-(--ws-space-6) lg:me-0',
  },
  variants: {
    color: Object.fromEntries(
      (Object.keys(kind) as (keyof ByColor)[]).map((color) => [
        color,
        { root: kind[color], icon: kindText[color], title: kindText[color] },
      ]),
    ),
    to: {
      true: {
        root: 'group/banner outline-interactive -outline-offset-(--ws-border-width-medium) has-[>a:focus-visible]:outline-2 has-[>a:focus-visible]:outline-solid',
        title: 'group-hover/banner:underline',
      },
    },
  },
  compoundVariants: byColor(kindHover, { to: true }, 'root'),
}
