<template>
  <GallerySection
    id="tooltip"
    title="UTooltip"
    lead="A few words that name a control, on a small tip of the overlay: the surface in the overlay's edge, with a tag's corners and a line of room. The words are in the small label face, and the keys of the control's shortcut follow them as key caps, each in its own edge. It fades in, and nothing moves. In forced colors its edge is a border."
  >
    <GalleryRow label="open" align="start">
      <!-- the example of the spec, held open in place beside its trigger -->
      <GalleryOpen data-spec="tooltip.tip.open" class="gallery-open--modeless">
        <UTooltip text="Search" :kbds="['Ctrl', 'K']" :open="true" :portal="false">
          <UButton icon="i-lucide-search" color="neutral" variant="outline" aria-label="Search" />
        </UTooltip>
      </GalleryOpen>
    </GalleryRow>

    <GalleryRow label="on hover and focus">
      <GalleryItem caption="a button with an icon alone">
        <UTooltip text="Copy link">
          <UButton icon="i-lucide-copy" color="neutral" variant="outline" aria-label="Copy link" />
        </UTooltip>
      </GalleryItem>
      <GalleryItem caption="with its shortcut">
        <UTooltip text="New registration" :kbds="['Ctrl', 'N']">
          <UButton icon="i-lucide-plus" label="New" />
        </UTooltip>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
