<template>
  <GallerySection
    id="container"
    title="UContainer"
    lead="What holds a page's content, centred: as wide as the system's frame at most, where Nuxt UI takes its own width, with the phone's gutter at its sides below 64rem and twice it from 64rem up."
  >
    <GalleryRow label="states">
      <GalleryItem caption="rest, in a dashed box as wide as the page" class="w-full">
        <div class="w-full rounded-lg border-thin border-dashed border-field-border">
          <UContainer>
            <p class="bg-raised py-(--ws-space-16) text-center text-body-sm">
              As wide as the container, with its padding at the sides
            </p>
          </UContainer>
        </div>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
