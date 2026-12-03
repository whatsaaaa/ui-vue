<script setup lang="ts">
const sections = [
  { id: 'button', label: 'UButton' },
  { id: 'badge', label: 'UBadge' },
  { id: 'alert', label: 'UAlert' },
  { id: 'kbd', label: 'UKbd' },
  { id: 'input', label: 'UInput' },
  { id: 'textarea', label: 'UTextarea' },
  { id: 'input-number', label: 'UInputNumber' },
  { id: 'select', label: 'USelect' },
  { id: 'input-menu', label: 'UInputMenu' },
  { id: 'input-tags', label: 'UInputTags' },
  { id: 'input-date', label: 'UInputDate' },
  { id: 'input-time', label: 'UInputTime' },
  { id: 'pin-input', label: 'UPinInput' },
  { id: 'file-upload', label: 'UFileUpload' },
  { id: 'field-group', label: 'UFieldGroup' },
  { id: 'listbox', label: 'UListbox' },
  { id: 'checkbox', label: 'UCheckbox' },
  { id: 'checkbox-group', label: 'UCheckboxGroup' },
  { id: 'radio-group', label: 'URadioGroup' },
  { id: 'switch', label: 'USwitch' },
  { id: 'toggle-group', label: 'UToggleGroup' },
  { id: 'slider', label: 'USlider' },
  { id: 'card', label: 'UCard' },
  { id: 'modal', label: 'UModal' },
  { id: 'drawer', label: 'UDrawer' },
  { id: 'context-menu', label: 'UContextMenu' },
  { id: 'slideover', label: 'USlideover' },
  { id: 'popover', label: 'UPopover' },
  { id: 'dropdown-menu', label: 'UDropdownMenu' },
  { id: 'tooltip', label: 'UTooltip' },
  { id: 'toast', label: 'UToast' },
  { id: 'table', label: 'UTable' },
  { id: 'tree', label: 'UTree' },
  { id: 'tabs', label: 'UTabs' },
  { id: 'navigation-menu', label: 'UNavigationMenu' },
  { id: 'pagination', label: 'UPagination' },
  { id: 'link', label: 'ULink' },
  { id: 'command-palette', label: 'UCommandPalette' },
  { id: 'stepper', label: 'UStepper' },
  { id: 'progress', label: 'UProgress' },
  { id: 'banner', label: 'UBanner' },
  { id: 'separator', label: 'USeparator' },
  { id: 'skeleton', label: 'USkeleton' },
  { id: 'empty', label: 'UEmpty' },
  { id: 'page-hero', label: 'UPageHero' },
  { id: 'page-header', label: 'UPageHeader' },
  { id: 'page-section', label: 'UPageSection' },
  { id: 'page-cta', label: 'UPageCTA' },
  { id: 'page-card', label: 'UPageCard' },
  { id: 'page-feature', label: 'UPageFeature' },
  { id: 'page-links', label: 'UPageLinks' },
  { id: 'page-anchors', label: 'UPageAnchors' },
  { id: 'pricing-plan', label: 'UPricingPlan' },
  { id: 'pricing-table', label: 'UPricingTable' },
  { id: 'blog-post', label: 'UBlogPost' },
  { id: 'changelog-version', label: 'UChangelogVersion' },
  { id: 'auth-form', label: 'UAuthForm' },
  { id: 'header', label: 'UHeader' },
  { id: 'container', label: 'UContainer' },
  { id: 'error', label: 'UError' },
]
</script>

<template>
  <GalleryFrame
    title="Nuxt UI on the design system"
    lead="The Nuxt UI components the package themes, dressed in the Whatsaaaa design system through its central config, in the dark and the light theme: the ones held to a spec of the system, and the fields, the progress bar, the banner, the separator, the skeleton, the empty state, the drawer, the menus, the navigation menu, the pagination, the link and the blocks of a landing page, a pricing page, a blog, a changelog, a sign-in form and an app's shell restyled on its tiers."
  >
    <div class="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
      <nav aria-labelledby="contents-title" class="min-w-0">
        <h2 id="contents-title" class="ws-prompt">ls components</h2>
        <ul class="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-label">
          <li v-for="section in sections" :key="section.id">
            <a :href="`#${section.id}`">{{ section.label }}</a>
          </li>
        </ul>
      </nav>
      <GalleryColorMode />
    </div>

    <SectionsButtonSection />
    <SectionsBadgeSection />
    <SectionsAlertSection />
    <SectionsKbdSection />
    <SectionsInputSection />
    <SectionsTextareaSection />
    <SectionsInputNumberSection />
    <SectionsSelectSection />
    <SectionsInputMenuSection />
    <SectionsInputTagsSection />
    <SectionsInputDateSection component="input-date" />
    <SectionsInputDateSection component="input-time" />
    <SectionsPinInputSection />
    <SectionsFileUploadSection />
    <SectionsFieldGroupSection />
    <SectionsListboxSection />
    <SectionsCheckboxSection />
    <SectionsCheckboxGroupSection />
    <SectionsRadioGroupSection />
    <SectionsSwitchSection />
    <SectionsToggleGroupSection />
    <SectionsSliderSection />
    <SectionsCardSection />
    <SectionsModalSection />
    <SectionsDrawerSection />
    <SectionsContextMenuSection />
    <SectionsSlideoverSection />
    <SectionsPopoverSection />
    <SectionsDropdownMenuSection />
    <SectionsTooltipSection />
    <SectionsToastSection />
    <SectionsTableSection />
    <SectionsTreeSection />
    <SectionsTabsSection />
    <SectionsNavigationMenuSection />
    <SectionsPaginationSection />
    <SectionsLinkSection />
    <SectionsCommandPaletteSection />
    <SectionsStepperSection />
    <SectionsProgressSection />
    <SectionsBannerSection />
    <SectionsSeparatorSection />
    <SectionsSkeletonSection />
    <SectionsEmptySection />
    <SectionsPageHeroSection />
    <SectionsPageHeaderSection />
    <SectionsPageSectionSection />
    <SectionsPageCtaSection />
    <SectionsPageCardSection />
    <SectionsPageFeatureSection />
    <SectionsPageLinksSection />
    <SectionsPageAnchorsSection />
    <SectionsPricingPlanSection />
    <SectionsPricingTableSection />
    <SectionsBlogPostSection />
    <SectionsChangelogVersionSection />
    <SectionsAuthFormSection />
    <SectionsHeaderSection />
    <SectionsContainerSection />
    <SectionsErrorSection />
    <SectionsThemePartSection />
  </GalleryFrame>
</template>
