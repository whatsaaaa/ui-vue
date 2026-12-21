<script setup lang="ts">
const sizes = ['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const
const people = ['Milica Jovanović', 'Nikola Petrović', 'Jelena Marković', 'Stefan Ilić']
</script>

<template>
  <GallerySection
    id="avatar-group"
    title="UAvatarGroup"
    lead="Avatars that overlap, each cut out of the one it lies on by a rim in the page color, as wide as the system's thin, medium and thick borders by size. The rim is an outline, which forced colors keep; the group's extra avatars are one more, with the count."
  >
    <GalleryRow label="states">
      <GalleryItem caption="all four">
        <UAvatarGroup>
          <UAvatar v-for="person in people" :key="person" :alt="person" />
        </UAvatarGroup>
      </GalleryItem>
      <GalleryItem caption="a count of the rest">
        <UAvatarGroup :max="2">
          <UAvatar v-for="person in people" :key="person" :alt="person" />
        </UAvatarGroup>
      </GalleryItem>
      <GalleryItem caption="in a color">
        <UAvatarGroup color="primary" :max="3">
          <UAvatar v-for="person in people" :key="person" :alt="person" />
        </UAvatarGroup>
      </GalleryItem>
      <GalleryItem caption="images">
        <UAvatarGroup>
          <UAvatar src="/posts/river.svg" alt="The Sava" />
          <UAvatar src="/posts/forms.svg" alt="Forms" />
          <UAvatar alt="Ana Đorđević" />
        </UAvatarGroup>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <UAvatarGroup :size="size" :max="2">
          <UAvatar v-for="person in people" :key="person" :alt="person" />
        </UAvatarGroup>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
