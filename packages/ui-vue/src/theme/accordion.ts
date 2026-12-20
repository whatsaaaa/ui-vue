import { forcedIcon } from './shared.ts'

/*
 * An accordion is sections of one page stacked under their titles, as the design system's
 * accordion spec, specs/accordion.spec.json, draws it: each trigger a row of a mono label at the
 * control's height, its icons the control's at each size, with a line under each item that is a
 * real border, so forced colors keep it, and none under the last. A trigger under the pointer is
 * raised across the item's width, at once. An open item's text lies under its title in the body
 * face, starting where the label does. The focus ring is drawn inside the trigger.
 *
 * Nuxt UI's accordion has no size. The sizes of the spec are read from data-size on its root,
 * xs to xl, md without one, and each part takes the control's measures for it by name, so that a
 * change of the control tier reaches it. data-size is ui-vue's, not Nuxt UI's: a size is not a
 * prop of UAccordion.
 *
 * An item opens by growing to its content's height and closes by shrinking, in the base duration
 * with the standard easing, and the chevron turns half a turn in the same time, only for a
 * reader who has not asked for less motion: with less, the content shows and hides at once.
 */

/** The trigger's measures at each size, from the root's data-size, over the medium ones it has. */
const triggerSizes = [
  'group-data-[size=xs]/accordion:min-h-(--ws-control-height-xs) group-data-[size=xs]/accordion:gap-(--ws-control-gap-xs) group-data-[size=xs]/accordion:px-(--ws-space-8) group-data-[size=xs]/accordion:py-(--ws-space-4) group-data-[size=xs]/accordion:text-label-sm',
  'group-data-[size=sm]/accordion:min-h-(--ws-control-height-sm) group-data-[size=sm]/accordion:gap-(--ws-control-gap-sm) group-data-[size=sm]/accordion:px-(--ws-space-10) group-data-[size=sm]/accordion:py-(--ws-space-4) group-data-[size=sm]/accordion:text-label-sm',
  'group-data-[size=lg]/accordion:min-h-(--ws-control-height-lg) group-data-[size=lg]/accordion:gap-(--ws-control-gap-lg) group-data-[size=lg]/accordion:px-(--ws-space-16)',
  'group-data-[size=xl]/accordion:min-h-(--ws-control-height-xl) group-data-[size=xl]/accordion:gap-(--ws-control-gap-xl) group-data-[size=xl]/accordion:px-(--ws-space-16)',
].join(' ')

/** The icons' size at each size, the control's. */
const iconSizes = [
  'group-data-[size=xs]/accordion:size-(--ws-control-icon-size-xs)',
  'group-data-[size=sm]/accordion:size-(--ws-control-icon-size-sm)',
  'group-data-[size=lg]/accordion:size-(--ws-control-icon-size-lg)',
  'group-data-[size=xl]/accordion:size-(--ws-control-icon-size-xl)',
].join(' ')

/** The content's padding inline at each size, where the label starts. */
const contentSizes = [
  'group-data-[size=xs]/accordion:px-(--ws-space-8)',
  'group-data-[size=sm]/accordion:px-(--ws-space-10)',
  'group-data-[size=lg]/accordion:px-(--ws-space-16)',
  'group-data-[size=xl]/accordion:px-(--ws-space-16)',
].join(' ')

const icon = `text-text-secondary group-disabled:text-text-faint forced-colors:text-[ButtonText] forced-colors:group-disabled:text-[GrayText] ${forcedIcon}`

export default {
  slots: {
    root: 'group/accordion',
    item: 'border-b-thin border-solid border-border',
    trigger: `cursor-pointer rounded-none bg-transparent text-start font-mono font-normal text-text text-label min-h-(--ws-control-height-md) gap-(--ws-control-gap-md) px-(--ws-space-14) py-(--ws-space-8) hover:not-disabled:bg-raised hover:not-disabled:raised-fill outline-interactive focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 ${triggerSizes}`,
    leadingIcon: `size-(--ws-control-icon-size-md) ${icon} ${iconSizes}`,
    trailingIcon: `size-(--ws-control-icon-size-md) duration-(--ws-motion-duration-base) ease-standard ${icon} ${iconSizes}`,
    content: `px-(--ws-space-14) pb-(--ws-space-12) text-body-sm text-text data-[state=open]:animate-[ws-accordion-down_var(--ws-motion-duration-base)_var(--ws-motion-easing-standard)] data-[state=closed]:animate-[ws-accordion-up_var(--ws-motion-duration-base)_var(--ws-motion-easing-standard)] motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none ${contentSizes}`,
    body: 'text-body-sm pb-0',
  },
  variants: {
    disabled: {
      true: { trigger: 'opacity-100 text-text-faint' },
    },
  },
}
