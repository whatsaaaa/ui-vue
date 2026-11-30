import {
  cardFocus,
  cardHoverBorder,
  cardHoverFill,
  checkedCard,
  forcedCheckedCard,
  highlightCard,
} from './choice.ts'
import { byColor, transition } from './shared.ts'

/*
 * The design system's checkbox group spec, specs/checkbox-group.spec.json: the radio group's
 * legend, a field label in mono with its required mark, over the checkbox's boxes, ticks, labels
 * and descriptions. Each option is a UCheckbox, which the checkbox's theme draws, so an option of
 * a group and a checkbox on its own draw alike; this theme draws the group around them, as the
 * radio group's draws its own, apart by the sample apps' gap.
 *
 * The table, options as the rows of one bordered panel, keeps working outside the spec, drawn as
 * the radio group's table is.
 */
export default {
  slots: {
    legend: 'font-mono font-normal text-(--ws-field-label-text-rest)',
  },
  variants: {
    variant: {
      table: { item: `border border-border ${cardHoverFill} ${forcedCheckedCard} ${transition}` },
    },
    orientation: {
      horizontal: { fieldset: 'gap-x-6' },
    },
    size: {
      xs: { legend: 'mb-2 text-label-sm', fieldset: 'gap-y-2' },
      sm: { legend: 'mb-2 text-label-sm', fieldset: 'gap-y-2' },
      md: { legend: 'mb-2.5 text-label', fieldset: 'gap-y-2.5' },
      lg: { legend: 'mb-2.5 text-label', fieldset: 'gap-y-2.5' },
      xl: { legend: 'mb-3 text-label', fieldset: 'gap-y-3' },
    },
    required: {
      true: {
        legend: "after:content-['*'] after:ms-0.5 after:text-(--ws-field-required-text-rest)",
      },
    },
  },
  compoundVariants: [
    { variant: 'table', class: { item: cardFocus } },
    { variant: 'table', highlight: false, class: { item: cardHoverBorder } },
    { size: 'xs', variant: 'table', class: { item: 'p-2.5' } },
    { size: 'sm', variant: 'table', class: { item: 'p-3' } },
    { size: ['md', 'lg'], variant: 'table', class: { item: 'p-4' } },
    { size: 'xl', variant: 'table', class: { item: 'p-5' } },
    ...byColor(checkedCard, { variant: 'table' }, 'item'),
    ...byColor(highlightCard, { variant: 'table', highlight: true }, 'item'),
  ],
}
