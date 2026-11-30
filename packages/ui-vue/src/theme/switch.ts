import {
  choiceFocus,
  choiceSizes,
  control,
  description,
  disabled,
  highlight,
  label,
} from './choice.ts'
import { type ByColor, byColor, forcedControlEdge, transition } from './shared.ts'

/*
 * A track with a thumb, as the design system's switch spec draws it, specs/switch.spec.json: the
 * checkbox's control, as tall as a checkbox's box of its size and twice as long, with its edge,
 * its fill and its mark. The thumb lies two pixels inside the edge, at the start in the edge's
 * color while the switch is off, and at the end in the color of a checkbox's tick while it is
 * on. The switch has no error and no required mark.
 *
 * The fill of a switch that is on is the track's ::before, there only while the switch is on, and
 * laid over the track's border box as a checkbox's fill is, so that the track keeps the page
 * color under it. The thumb takes its color from --switch-thumb, which the track sets for its
 * state: under the pointer only while it is off, as one that is on keeps its thumb and its fill.
 */

/**
 * The fill and the thumb of a switch that is on, by its color: the solid fills and the marks of a
 * checkbox. The spec's color is primary, which reads the tier. Nuxt UI fills the track itself,
 * which keeps the page color here.
 */
const checked: ByColor = {
  primary:
    'data-[state=checked]:bg-(--ws-choice-control-bg-rest) data-[state=checked]:before:bg-(--ws-choice-indicator-bg-checked) data-[state=checked]:[--switch-thumb:var(--ws-choice-indicator-icon-checked)]',
  success:
    'data-[state=checked]:bg-(--ws-choice-control-bg-rest) data-[state=checked]:before:bg-tip-text data-[state=checked]:[--switch-thumb:var(--ws-color-bg)]',
  info: 'data-[state=checked]:bg-(--ws-choice-control-bg-rest) data-[state=checked]:before:bg-note-text data-[state=checked]:[--switch-thumb:var(--ws-color-bg)]',
  warning:
    'data-[state=checked]:bg-(--ws-choice-control-bg-rest) data-[state=checked]:before:bg-warning-text data-[state=checked]:[--switch-thumb:var(--ws-color-bg)]',
  error:
    'data-[state=checked]:bg-(--ws-choice-control-bg-rest) data-[state=checked]:before:bg-danger-text data-[state=checked]:[--switch-thumb:var(--ws-color-bg)]',
  neutral:
    'data-[state=checked]:bg-(--ws-choice-control-bg-rest) data-[state=checked]:before:bg-text data-[state=checked]:[--switch-thumb:var(--ws-color-bg)]',
}

/**
 * An icon on the thumb, outside the spec, in the color under the thumb, so that it shows on it:
 * the page color while the switch is off, the fill's while it is on. Nuxt UI's are for its thumb
 * in the page color.
 */
const checkedIcon: ByColor = {
  primary: 'group-data-[state=checked]:text-(--ws-choice-indicator-bg-checked)',
  success: 'group-data-[state=checked]:text-tip-text',
  info: 'group-data-[state=checked]:text-note-text',
  warning: 'group-data-[state=checked]:text-warning-text',
  error: 'group-data-[state=checked]:text-danger-text',
  neutral: 'group-data-[state=checked]:text-text',
}

/** The fill of a switch that is on, over the track and its edge, in the track's shape. */
const fill =
  'data-[state=checked]:before:absolute data-[state=checked]:before:-inset-(--ws-border-width-thin) data-[state=checked]:before:rounded-[inherit]'

/**
 * The thumb's color at rest and under the pointer, the edge's. A disabled switch takes the faint
 * edge, or the faint mark on the faint fill.
 */
const thumbColor =
  '[--switch-thumb:var(--ws-choice-control-border-rest)] hover:[--switch-thumb:var(--ws-choice-control-border-hover)] disabled:[--switch-thumb:var(--ws-choice-control-border-disabled)] disabled:data-[state=checked]:[--switch-thumb:var(--ws-choice-indicator-icon-disabled)]'

/*
 * In forced colors the fill and the thumb keep their colors, so that on and off differ by more
 * than where the thumb is: the fill in the selection color under a thumb in its text color, and
 * off a thumb in the text color, all of them gray in a disabled switch, with its thumb in the page
 * color on the gray fill. Without them the fill and the thumb are painted as the page.
 */
const forcedFill =
  'forced-colors:data-[state=checked]:before:bg-[Highlight] forced-colors:data-[state=checked]:before:forced-color-adjust-none forced-colors:disabled:data-[state=checked]:before:bg-[GrayText]'
const forcedThumb =
  'forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none forced-colors:data-[state=checked]:bg-[HighlightText] forced-colors:in-disabled:bg-[GrayText] forced-colors:in-disabled:data-[state=checked]:bg-[Canvas]'

/**
 * An icon on the thumb in forced colors, in the color under the thumb too: a mask by its fill,
 * where the stylesheet paints every icon in the text color, and an SVG, as on Vue, by the thumb's
 * text color, which it takes.
 */
const forcedThumbIcon = {
  thumb:
    'forced-colors:text-[Canvas] forced-colors:data-[state=checked]:text-[Highlight] forced-colors:in-disabled:data-[state=checked]:text-[GrayText]',
  icon: 'forced-colors:not-[svg]:bg-[Canvas] forced-colors:group-data-[state=checked]:not-[svg]:bg-[Highlight] forced-colors:in-disabled:group-data-[state=checked]:not-[svg]:bg-[GrayText]',
}

/**
 * The track at a size, two pixels of padding inside its edge, and how far the thumb goes: the
 * length of the track less its height, which is the height of the track again. Nuxt UI stretches
 * the thumb while the pointer presses it; it stays a circle here, at its place.
 */
const sizes = {
  xs: {
    ...choiceSizes.xs,
    base: 'w-(--ws-choice-track-width-xs) h-(--ws-choice-control-size-xs)',
    thumb:
      'size-(--ws-choice-thumb-size-xs) group-active/switch:w-(--ws-choice-thumb-size-xs) data-[state=checked]:translate-x-(--ws-choice-control-size-xs) data-[state=checked]:group-active/switch:translate-x-(--ws-choice-control-size-xs) data-[state=checked]:rtl:-translate-x-(--ws-choice-control-size-xs) data-[state=checked]:rtl:group-active/switch:-translate-x-(--ws-choice-control-size-xs)',
  },
  sm: {
    ...choiceSizes.sm,
    base: 'w-(--ws-choice-track-width-sm) h-(--ws-choice-control-size-sm)',
    thumb:
      'size-(--ws-choice-thumb-size-sm) group-active/switch:w-(--ws-choice-thumb-size-sm) data-[state=checked]:translate-x-(--ws-choice-control-size-sm) data-[state=checked]:group-active/switch:translate-x-(--ws-choice-control-size-sm) data-[state=checked]:rtl:-translate-x-(--ws-choice-control-size-sm) data-[state=checked]:rtl:group-active/switch:-translate-x-(--ws-choice-control-size-sm)',
  },
  md: {
    ...choiceSizes.md,
    base: 'w-(--ws-choice-track-width-md) h-(--ws-choice-control-size-md)',
    thumb:
      'size-(--ws-choice-thumb-size-md) group-active/switch:w-(--ws-choice-thumb-size-md) data-[state=checked]:translate-x-(--ws-choice-control-size-md) data-[state=checked]:group-active/switch:translate-x-(--ws-choice-control-size-md) data-[state=checked]:rtl:-translate-x-(--ws-choice-control-size-md) data-[state=checked]:rtl:group-active/switch:-translate-x-(--ws-choice-control-size-md)',
  },
  lg: {
    ...choiceSizes.lg,
    base: 'w-(--ws-choice-track-width-lg) h-(--ws-choice-control-size-lg)',
    thumb:
      'size-(--ws-choice-thumb-size-lg) group-active/switch:w-(--ws-choice-thumb-size-lg) data-[state=checked]:translate-x-(--ws-choice-control-size-lg) data-[state=checked]:group-active/switch:translate-x-(--ws-choice-control-size-lg) data-[state=checked]:rtl:-translate-x-(--ws-choice-control-size-lg) data-[state=checked]:rtl:group-active/switch:-translate-x-(--ws-choice-control-size-lg)',
  },
  xl: {
    ...choiceSizes.xl,
    base: 'w-(--ws-choice-track-width-xl) h-(--ws-choice-control-size-xl)',
    thumb:
      'size-(--ws-choice-thumb-size-xl) group-active/switch:w-(--ws-choice-thumb-size-xl) data-[state=checked]:translate-x-(--ws-choice-control-size-xl) data-[state=checked]:group-active/switch:translate-x-(--ws-choice-control-size-xl) data-[state=checked]:rtl:-translate-x-(--ws-choice-control-size-xl) data-[state=checked]:rtl:group-active/switch:-translate-x-(--ws-choice-control-size-xl)',
  },
}

export default {
  slots: {
    // Nuxt UI fills the track that is off: it keeps the page color, as the control's
    base: `rounded-(--ws-radius-full) px-(--ws-space-2) ${control} data-[state=unchecked]:bg-(--ws-choice-control-bg-rest) ${thumbColor} ${fill} ${forcedControlEdge} ${forcedFill} ${transition} duration-(--ws-motion-duration-fast) ease-standard`,
    // above the fill, which comes before it
    thumb: `relative rounded-(--ws-radius-full) bg-(--switch-thumb) [box-shadow:none] transition-[translate,background-color] duration-(--ws-motion-duration-fast) ease-standard ${forcedThumb} ${forcedThumbIcon.thumb}`,
    icon: `group-data-[state=unchecked]:text-(--ws-choice-control-bg-rest) ${forcedThumbIcon.icon}`,
    wrapper: 'ms-2.5',
    label,
    description,
  },
  variants: {
    color: {
      primary: { base: checked.primary, icon: checkedIcon.primary },
      success: { base: checked.success, icon: checkedIcon.success },
      info: { base: checked.info, icon: checkedIcon.info },
      warning: { base: checked.warning, icon: checkedIcon.warning },
      error: { base: checked.error, icon: checkedIcon.error },
      neutral: { base: checked.neutral, icon: checkedIcon.neutral },
    },
    size: sizes,
    // The switch has no required mark: Nuxt UI draws one after the label.
    required: { true: { label: 'after:content-none' } },
    disabled: {
      true: {
        ...disabled,
        root: 'opacity-100',
        // A disabled switch that is on keeps its fill, faint.
        base: `${disabled.base} disabled:data-[state=checked]:before:bg-(--ws-choice-indicator-bg-disabled)`,
        icon: 'group-data-[state=checked]:text-(--ws-choice-indicator-bg-disabled)',
      },
    },
  },
  compoundVariants: [
    // Nuxt UI tints the focus outline with the color and widens it: the ring is the system's.
    { class: { base: choiceFocus } },
    // A highlighted switch takes the color as its edge, where Nuxt UI draws a ring.
    { highlight: true, class: { base: 'ring-0' } },
    ...byColor(highlight, { highlight: true }, 'base').filter(({ color }) => color !== 'error'),
    // The switch has no error: a UFormField with an error passes it the color error, highlighted,
    // and it keeps the spec's edge, fill and thumb. A disabled one keeps its faint ones.
    {
      color: 'error',
      highlight: true,
      disabled: false,
      class: { base: checked.primary, icon: checkedIcon.primary },
    },
  ],
}
