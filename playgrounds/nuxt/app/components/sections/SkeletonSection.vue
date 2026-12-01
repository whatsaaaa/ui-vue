<template>
  <GallerySection
    id="skeleton"
    title="USkeleton"
    lead="The place of what is loading, in the raised color with the medium radius, as large as what it stands for. It pulses while it waits, and rests for a reader who asks for less motion. In forced colors, where its fill is the page color, it has an edge in the text color."
  >
    <GalleryRow label="states">
      <GalleryItem caption="loading">
        <USkeleton class="h-4 w-56" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="shapes" align="start">
      <GalleryItem caption="a person">
        <div class="flex items-center gap-4">
          <USkeleton class="size-12 rounded-full" />
          <div class="flex flex-col gap-2">
            <USkeleton class="h-4 w-56" />
            <USkeleton class="h-4 w-40" />
          </div>
        </div>
      </GalleryItem>
      <GalleryItem caption="a card">
        <div class="flex w-64 flex-col gap-3">
          <USkeleton class="h-32 w-full rounded-lg" />
          <USkeleton class="h-4 w-48" />
          <USkeleton class="h-4 w-32" />
        </div>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
