<script setup lang="ts">
const sizes = ['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const
const colors = ['primary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const positions = ['top-right', 'bottom-right', 'top-left', 'bottom-left'] as const
</script>

<template>
  <GallerySection
    id="chip"
    title="UChip"
    lead="A dot on the corner of what it marks, or on its own, on the solid of its color, as every status fill of the system is. Given a count it grows to hold it, in the smallest text style in mono, and is at least 16 px tall. The page color cuts it out of what it lies on, as an outline; in forced colors it is the text color with its count in the page color."
  >
    <GalleryRow label="states">
      <GalleryItem caption="a dot on a button">
        <UChip>
          <UButton
            icon="i-lucide-bell"
            color="neutral"
            variant="outline"
            aria-label="Notifications"
          />
        </UChip>
      </GalleryItem>
      <GalleryItem caption="a count">
        <UChip text="3" size="3xl">
          <UButton
            icon="i-lucide-bell"
            color="neutral"
            variant="outline"
            aria-label="Three notifications"
          />
        </UChip>
      </GalleryItem>
      <GalleryItem caption="a count of two figures">
        <UChip text="12" size="3xl">
          <UButton
            icon="i-lucide-mail"
            color="neutral"
            variant="outline"
            aria-label="Twelve messages"
          />
        </UChip>
      </GalleryItem>
      <GalleryItem caption="inset, on an avatar">
        <UChip color="success" inset>
          <UAvatar alt="Milica Jovanović" />
        </UChip>
      </GalleryItem>
      <GalleryItem caption="standalone">
        <UChip standalone inset color="warning" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="colors">
      <GalleryItem v-for="color in colors" :key="color" :caption="color">
        <UChip :color="color" text="4" size="3xl">
          <UAvatar alt="Nikola Petrović" />
        </UChip>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="positions">
      <GalleryItem v-for="position in positions" :key="position" :caption="position">
        <UChip :position="position" color="error">
          <UAvatar alt="Jelena Marković" />
        </UChip>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <UChip :size="size" color="error">
          <UAvatar alt="Stefan Ilić" size="xl" />
        </UChip>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
