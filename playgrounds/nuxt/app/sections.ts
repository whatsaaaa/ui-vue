/**
 * The sections of the two pages of sections, in their order: the gallery, at /, and the page of
 * the lists and windows held open, at /open. A section is a component of components/sections, by
 * its file's name, with the props it takes there.
 *
 * The page /sections shows the ones its query names, of either page, and no other: a test of one
 * component, or of a few, loads a page of a few hundred elements, and not the gallery of some
 * nine thousand, which takes the browser seconds.
 */

export interface Section {
  /** The id of the section's element, which the query of /sections names it by. */
  id: string
  /** Its name in the contents of the page. A section with none is not in the contents. */
  label?: string
  /** The file of its component in components/sections, without .vue. */
  component: string
  props?: Record<string, string>
}

/** A page of sections: the gallery or the page of the open ones. */
export type SectionPage = 'gallery' | 'open'

export const sections: Record<SectionPage, Section[]> = {
  gallery: [
    { id: 'button', label: 'UButton', component: 'ButtonSection' },
    { id: 'badge', label: 'UBadge', component: 'BadgeSection' },
    { id: 'alert', label: 'UAlert', component: 'AlertSection' },
    { id: 'kbd', label: 'UKbd', component: 'KbdSection' },
    { id: 'input', label: 'UInput', component: 'InputSection' },
    { id: 'textarea', label: 'UTextarea', component: 'TextareaSection' },
    { id: 'input-number', label: 'UInputNumber', component: 'InputNumberSection' },
    { id: 'select', label: 'USelect', component: 'SelectSection' },
    { id: 'input-menu', label: 'UInputMenu', component: 'InputMenuSection' },
    { id: 'input-tags', label: 'UInputTags', component: 'InputTagsSection' },
    {
      id: 'input-date',
      label: 'UInputDate',
      component: 'InputDateSection',
      props: { component: 'input-date' },
    },
    {
      id: 'input-time',
      label: 'UInputTime',
      component: 'InputDateSection',
      props: { component: 'input-time' },
    },
    { id: 'pin-input', label: 'UPinInput', component: 'PinInputSection' },
    { id: 'file-upload', label: 'UFileUpload', component: 'FileUploadSection' },
    { id: 'field-group', label: 'UFieldGroup', component: 'FieldGroupSection' },
    { id: 'listbox', label: 'UListbox', component: 'ListboxSection' },
    { id: 'checkbox', label: 'UCheckbox', component: 'CheckboxSection' },
    { id: 'checkbox-group', label: 'UCheckboxGroup', component: 'CheckboxGroupSection' },
    { id: 'radio-group', label: 'URadioGroup', component: 'RadioGroupSection' },
    { id: 'switch', label: 'USwitch', component: 'SwitchSection' },
    { id: 'toggle-group', label: 'UToggleGroup', component: 'ToggleGroupSection' },
    { id: 'slider', label: 'USlider', component: 'SliderSection' },
    { id: 'card', label: 'UCard', component: 'CardSection' },
    { id: 'modal', label: 'UModal', component: 'ModalSection' },
    { id: 'drawer', label: 'UDrawer', component: 'DrawerSection' },
    { id: 'context-menu', label: 'UContextMenu', component: 'ContextMenuSection' },
    { id: 'slideover', label: 'USlideover', component: 'SlideoverSection' },
    { id: 'popover', label: 'UPopover', component: 'PopoverSection' },
    { id: 'dropdown-menu', label: 'UDropdownMenu', component: 'DropdownMenuSection' },
    { id: 'tooltip', label: 'UTooltip', component: 'TooltipSection' },
    { id: 'toast', label: 'UToast', component: 'ToastSection' },
    { id: 'table', label: 'UTable', component: 'TableSection' },
    { id: 'avatar', label: 'UAvatar', component: 'AvatarSection' },
    { id: 'avatar-group', label: 'UAvatarGroup', component: 'AvatarGroupSection' },
    { id: 'chip', label: 'UChip', component: 'ChipSection' },
    { id: 'user', label: 'UUser', component: 'UserSection' },
    { id: 'timeline', label: 'UTimeline', component: 'TimelineSection' },
    { id: 'calendar', label: 'UCalendar', component: 'CalendarSection' },
    { id: 'tree', label: 'UTree', component: 'TreeSection' },
    { id: 'tabs', label: 'UTabs', component: 'TabsSection' },
    { id: 'breadcrumb', label: 'UBreadcrumb', component: 'BreadcrumbSection' },
    { id: 'accordion', label: 'UAccordion', component: 'AccordionSection' },
    { id: 'navigation-menu', label: 'UNavigationMenu', component: 'NavigationMenuSection' },
    { id: 'pagination', label: 'UPagination', component: 'PaginationSection' },
    { id: 'link', label: 'ULink', component: 'LinkSection' },
    { id: 'command-palette', label: 'UCommandPalette', component: 'CommandPaletteSection' },
    { id: 'stepper', label: 'UStepper', component: 'StepperSection' },
    { id: 'progress', label: 'UProgress', component: 'ProgressSection' },
    { id: 'banner', label: 'UBanner', component: 'BannerSection' },
    { id: 'separator', label: 'USeparator', component: 'SeparatorSection' },
    { id: 'skeleton', label: 'USkeleton', component: 'SkeletonSection' },
    { id: 'empty', label: 'UEmpty', component: 'EmptySection' },
    { id: 'page-hero', label: 'UPageHero', component: 'PageHeroSection' },
    { id: 'page-header', label: 'UPageHeader', component: 'PageHeaderSection' },
    { id: 'page-section', label: 'UPageSection', component: 'PageSectionSection' },
    { id: 'page-cta', label: 'UPageCTA', component: 'PageCtaSection' },
    { id: 'page-card', label: 'UPageCard', component: 'PageCardSection' },
    { id: 'page-feature', label: 'UPageFeature', component: 'PageFeatureSection' },
    { id: 'page-links', label: 'UPageLinks', component: 'PageLinksSection' },
    { id: 'page-anchors', label: 'UPageAnchors', component: 'PageAnchorsSection' },
    { id: 'pricing-plan', label: 'UPricingPlan', component: 'PricingPlanSection' },
    { id: 'pricing-table', label: 'UPricingTable', component: 'PricingTableSection' },
    { id: 'blog-post', label: 'UBlogPost', component: 'BlogPostSection' },
    {
      id: 'changelog-version',
      label: 'UChangelogVersion',
      component: 'ChangelogVersionSection',
    },
    { id: 'auth-form', label: 'UAuthForm', component: 'AuthFormSection' },
    { id: 'header', label: 'UHeader', component: 'HeaderSection' },
    { id: 'container', label: 'UContainer', component: 'ContainerSection' },
    { id: 'error', label: 'UError', component: 'ErrorSection' },
    { id: 'theme-part', component: 'ThemePartSection' },
    { id: 'raised', component: 'RaisedSection' },
    { id: 'toggle', label: 'UToggle', component: 'ToggleSection' },
  ],
  open: [
    {
      id: 'select',
      label: 'USelect',
      component: 'SelectSpecSection',
      props: { component: 'select' },
    },
    {
      id: 'select-menu',
      label: 'USelectMenu',
      component: 'SelectSpecSection',
      props: { component: 'select-menu' },
    },
    { id: 'input-menu', label: 'UInputMenu', component: 'InputMenuOpenSection' },
    { id: 'modal', label: 'UModal', component: 'ModalSpecSection' },
    { id: 'drawer', label: 'UDrawer', component: 'DrawerOpenSection' },
    { id: 'context-menu', label: 'UContextMenu', component: 'ContextMenuOpenSection' },
    { id: 'slideover', label: 'USlideover', component: 'SlideoverSpecSection' },
    { id: 'popover', label: 'UPopover', component: 'PopoverSpecSection' },
    { id: 'dropdown-menu', label: 'UDropdownMenu', component: 'DropdownMenuSpecSection' },
  ],
}
