<template>
  <GallerySection
    id="popover"
    title="UPopover"
    lead="The example of the popover spec: the details of a registration, open in place under the control that opened it. An open popover puts a stop of the Tab key at each end of the page, which Reka UI adds to keep track of the focus, so it is on this page, with the open lists and windows."
  >
    <GalleryRow label="open" align="start">
      <!-- held open in place under its trigger, its panel as wide as what it holds -->
      <GalleryOpen data-spec="popover.panel.open" class="gallery-open--modeless">
        <UPopover :open="true" :portal="false">
          <UButton
            label="Jelena Petrović"
            color="neutral"
            variant="outline"
            trailing-icon="i-lucide-chevron-down"
          />
          <template #content>
            <h3 class="font-mono text-label font-semibold">Registration details</h3>
            <dl class="mt-2 grid grid-cols-[auto_auto] gap-x-4 gap-y-1 text-body-sm">
              <dt class="text-text-secondary">Days</dt>
              <dd>All three, with lunch</dd>
              <dt class="text-text-secondary">Paid</dt>
              <dd>€420.00 on May 12</dd>
            </dl>
          </template>
        </UPopover>
      </GalleryOpen>
    </GalleryRow>
  </GallerySection>
</template>
