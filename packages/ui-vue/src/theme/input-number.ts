import {
  fieldSizeNames,
  fieldSizes,
  fieldStateVariants,
  fieldVariants,
  iconRoomEnd,
  iconRoomStart,
  inGroupRoot,
} from './field.ts'
import input from './input.ts'
import { type ByColor, byColor } from './shared.ts'

/*
 * The design system's number field spec, specs/number-field.spec.json: the input's field at the
 * control height, the value in figures of one width, with a step button inside the edge on each
 * side, the decrement at the start and the increment at the end. Each holds its icon where the
 * input draws its icons, at the field's padding inside the edge with the control's gap on each
 * side of it, or space.4 at xs, so the value starts past a button as an input's starts past an
 * icon. The browser's own spin buttons stay hidden, as base.css hides them: Reka's field is a text
 * input, the role spinbutton, that its arrow keys step.
 *
 * A step button is Nuxt UI's link button, which Reka keeps out of the Tab order. It is drawn here,
 * through the slot around it, so that it keeps its look when an app passes its own props, as it
 * does for its name: transparent, raised as a ghost button is while the pointer is on it or it is
 * pressed, its icon in the field's icon color and faint where the button is disabled, in a
 * disabled field and at its limit. Its own edge is none: the field's is around it. The raised
 * fill follows the pointer alone, not the gallery's hover, which is the pointer on the field.
 *
 * The buttons lie over the input, inside its edge, so the pointer on one is still on the field:
 * the field's hover is drawn while the pointer is anywhere on the root, which holds the input and
 * both buttons, and not on the input alone, which a button over it takes the hover from.
 */

/**
 * The step buttons, whichever side: the box around the icon, the icon's colors, and the raised
 * fill. In forced colors the icon is a button's text, and gray where the button is disabled.
 *
 * The slot lets the pointer through to the input under it, and only a button that is not disabled
 * takes it: a press on the slot, which is no stop of the focus, would take the focus out of the
 * field, and beside a button's fill, transparent at rest, it looks like the field. Reka disables a
 * button at its limit natively, and a press on a native disabled button takes the focus out of
 * the field too; the spec's is aria-disabled, which Reka does not draw. So a disabled button lets
 * the pointer through as well, and a click on it does nothing and puts the focus in the field, or
 * keeps it there, as on a button at rest. A touch there puts the focus in the field too, and opens
 * the system's keyboard, as a touch on a button at rest does by Reka's focusOnChange: both are
 * deviations from the spec, which docs/specs.md records.
 */
const stepButton =
  'pointer-events-none [&>:not([data-disabled])]:pointer-events-auto [&>button]:px-0 [&>button]:justify-center [&_[data-slot=leadingIcon]]:text-(--ws-field-icon-rest) [&>button:disabled_[data-slot=leadingIcon]]:text-(--ws-button-text-disabled) [@media(hover:hover)]:[&>button:hover:not(:disabled)]:bg-(--ws-button-ghost-bg-hover) [&>button[data-pressed=true]]:bg-(--ws-button-ghost-bg-active) forced-colors:[&_[data-slot=leadingIcon]:not(svg)]:bg-[ButtonText] forced-colors:[&>button:disabled_[data-slot=leadingIcon]:not(svg)]:bg-[GrayText]'

/**
 * Where a step button is in a row, at each size: its icon the field's padding inside the edge,
 * so the button starts the gap before it; the gap after the icon, and four pixels of the field's
 * height above and below it, 2 px inside the error's 2 px edge. At xs the button reaches space.4
 * past its icon on each side, as the spec's does, in place of the gap of 6 px, and the icon keeps
 * its place: across, the fill starts 5 px inside the field's outer edge, 3 px inside the error's
 * edge, where with the gap it started 3 px inside, 1 px inside the error's edge.
 */
const stepPlace = {
  xs: {
    decrement: 'ps-[calc(var(--ws-control-border-width-rest)+var(--ws-space-8)-var(--ws-space-4))]',
    increment: 'pe-[calc(var(--ws-control-border-width-rest)+var(--ws-space-8)-var(--ws-space-4))]',
    button:
      '[&>button]:w-[calc(var(--ws-control-icon-size-xs)+var(--ws-space-4)+var(--ws-space-4))] [&>button]:h-[calc(var(--ws-control-height-xs)-var(--ws-space-8))]',
    bareDecrement: 'ps-[calc(var(--ws-space-8)-var(--ws-space-4))]',
    bareIncrement: 'pe-[calc(var(--ws-space-8)-var(--ws-space-4))]',
  },
  sm: {
    decrement:
      'ps-[calc(var(--ws-control-border-width-rest)+var(--ws-space-10)-var(--ws-control-gap-sm))]',
    increment:
      'pe-[calc(var(--ws-control-border-width-rest)+var(--ws-space-10)-var(--ws-control-gap-sm))]',
    button:
      '[&>button]:w-[calc(var(--ws-control-icon-size-sm)+var(--ws-control-gap-sm)+var(--ws-control-gap-sm))] [&>button]:h-[calc(var(--ws-control-height-sm)-var(--ws-space-8))]',
    bareDecrement: 'ps-[calc(var(--ws-space-10)-var(--ws-control-gap-sm))]',
    bareIncrement: 'pe-[calc(var(--ws-space-10)-var(--ws-control-gap-sm))]',
  },
  md: {
    decrement:
      'ps-[calc(var(--ws-control-border-width-rest)+var(--ws-space-12)-var(--ws-control-gap-md))]',
    increment:
      'pe-[calc(var(--ws-control-border-width-rest)+var(--ws-space-12)-var(--ws-control-gap-md))]',
    button:
      '[&>button]:w-[calc(var(--ws-control-icon-size-md)+var(--ws-control-gap-md)+var(--ws-control-gap-md))] [&>button]:h-[calc(var(--ws-control-height-md)-var(--ws-space-8))]',
    bareDecrement: 'ps-[calc(var(--ws-space-12)-var(--ws-control-gap-md))]',
    bareIncrement: 'pe-[calc(var(--ws-space-12)-var(--ws-control-gap-md))]',
  },
  lg: {
    decrement:
      'ps-[calc(var(--ws-control-border-width-rest)+var(--ws-space-14)-var(--ws-control-gap-lg))]',
    increment:
      'pe-[calc(var(--ws-control-border-width-rest)+var(--ws-space-14)-var(--ws-control-gap-lg))]',
    button:
      '[&>button]:w-[calc(var(--ws-control-icon-size-lg)+var(--ws-control-gap-lg)+var(--ws-control-gap-lg))] [&>button]:h-[calc(var(--ws-control-height-lg)-var(--ws-space-8))]',
    bareDecrement: 'ps-[calc(var(--ws-space-14)-var(--ws-control-gap-lg))]',
    bareIncrement: 'pe-[calc(var(--ws-space-14)-var(--ws-control-gap-lg))]',
  },
  xl: {
    decrement:
      'ps-[calc(var(--ws-control-border-width-rest)+var(--ws-space-16)-var(--ws-control-gap-xl))]',
    increment:
      'pe-[calc(var(--ws-control-border-width-rest)+var(--ws-space-16)-var(--ws-control-gap-xl))]',
    button:
      '[&>button]:w-[calc(var(--ws-control-icon-size-xl)+var(--ws-control-gap-xl)+var(--ws-control-gap-xl))] [&>button]:h-[calc(var(--ws-control-height-xl)-var(--ws-space-8))]',
    bareDecrement: 'ps-[calc(var(--ws-space-16)-var(--ws-control-gap-xl))]',
    bareIncrement: 'pe-[calc(var(--ws-space-16)-var(--ws-control-gap-xl))]',
  },
}

/**
 * The field's hover, held while the pointer is on a step button: each hover class of the field's
 * edge and fill again, on the hover of the root. They come before the focus and disabled classes,
 * as the hover classes do, and a highlighted field keeps its color, in an error its own.
 */
const heldHover = [
  {
    variant: ['outline', 'subtle'],
    class: 'group-hover/number-field:border-(--ws-field-border-hover)',
  },
  { variant: ['soft', 'ghost'], class: 'group-hover/number-field:bg-raised' },
]

const heldHighlight: ByColor = {
  primary: 'group-hover/number-field:border-interactive',
  success: 'group-hover/number-field:border-tip',
  info: 'group-hover/number-field:border-note',
  warning: 'group-hover/number-field:border-warning',
  error: 'group-hover/number-field:border-(--ws-field-border-invalid)',
  neutral: 'group-hover/number-field:border-text',
}

export default {
  slots: {
    root: 'group/number-field',
    base: `${input.slots.base} tabular-nums`,
    increment: stepButton,
    decrement: stepButton,
  },
  variants: {
    // Nuxt UI's sizes are the field's classes alone, as a string: an object there would be lost
    // in the merge with its theme, so the step buttons take theirs in the compound variants.
    size: {
      xs: fieldSizes.xs.base,
      sm: fieldSizes.sm.base,
      md: fieldSizes.md.base,
      lg: fieldSizes.lg.base,
      xl: fieldSizes.xl.base,
    },
    variant: fieldVariants,
  },
  compoundVariants: [
    ...heldHover,
    ...fieldStateVariants,
    ...byColor(heldHighlight, { highlight: true }),
    // The value starts past each step button as an input's does past an icon.
    ...fieldSizeNames.map((size) => ({ decrement: true, size, class: iconRoomStart[size] })),
    ...fieldSizeNames.map((size) => ({ increment: true, size, class: iconRoomEnd[size] })),
    { orientation: 'horizontal', class: 'text-start' },
    // The buttons on either side of a row. A column of two at the end stays Nuxt UI's.
    ...fieldSizeNames.map((size) => ({
      orientation: 'horizontal',
      size,
      class: {
        decrement: `${stepPlace[size].decrement} ${stepPlace[size].button}`,
        increment: `${stepPlace[size].increment} ${stepPlace[size].button}`,
      },
    })),
    // The bare field draws no edge: the buttons' icons start the padding in, as a bare input's do.
    ...fieldSizeNames.map((size) => ({
      variant: 'none',
      orientation: 'horizontal',
      size,
      class: { decrement: stepPlace[size].bareDecrement, increment: stepPlace[size].bareIncrement },
    })),
    // In a field group it comes over the controls beside it as a text field does, with the focus
    // over those in a color or under the pointer.
    ...inGroupRoot,
  ],
}
