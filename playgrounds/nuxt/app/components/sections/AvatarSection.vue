<script setup lang="ts">
const sizes = ['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const
const colors = ['neutral', 'primary', 'success', 'info', 'warning', 'error'] as const
</script>

<template>
  <GallerySection
    id="avatar"
    title="UAvatar"
    lead="A person or a thing as a circle: an image or, without one, the person's initials or an icon in the mono label face. Neutral is the raised color, which takes a thin edge where it lies on a raised fill; a color is the tint of the tag of that color, its initials in the tag's text color. Its nine sizes are 16 to 48 px, the initials in the system's smallest text styles. In forced colors every avatar has an edge."
  >
    <GalleryRow label="states">
      <GalleryItem caption="initials">
        <UAvatar alt="Milica Jovanović" />
      </GalleryItem>
      <GalleryItem caption="icon">
        <UAvatar icon="i-lucide-user" />
      </GalleryItem>
      <GalleryItem caption="image">
        <UAvatar src="/posts/river.svg" alt="The Sava at Belgrade" />
      </GalleryItem>
      <GalleryItem caption="your own text">
        <UAvatar text="+3" />
      </GalleryItem>
      <GalleryItem v-for="color in colors" :key="color" :caption="color">
        <UAvatar alt="Nikola Petrović" :color="color" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <UAvatar alt="Jelena Marković" :size="size" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="icons at each size">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <UAvatar icon="i-lucide-user" :size="size" />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
