<script setup lang="ts">
const sizes = ['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const
</script>

<template>
  <GallerySection
    id="user"
    title="UUser"
    lead="An avatar beside a name and a line under it: the name in the mono label face in the text color, the line in Inter in the secondary text color, at the type of the size. A user that is a link has its name in the interactive color and underlined, the line thicker under the pointer or the focus, and the system's focus ring around the whole user; its avatar keeps still."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="name and line">
        <UUser
          name="Milica Jovanović"
          description="Belgrade"
          :avatar="{ alt: 'Milica Jovanović' }"
        />
      </GalleryItem>
      <GalleryItem caption="a name alone">
        <UUser name="Nikola Petrović" :avatar="{ alt: 'Nikola Petrović' }" />
      </GalleryItem>
      <GalleryItem caption="with a chip">
        <UUser
          name="Jelena Marković"
          description="Novi Sad"
          :avatar="{ alt: 'Jelena Marković' }"
          :chip="{ color: 'success' }"
        />
      </GalleryItem>
      <GalleryItem caption="a link">
        <UUser
          name="Stefan Ilić"
          description="Niš"
          :avatar="{ alt: 'Stefan Ilić' }"
          to="#user"
          data-testid="user-link"
        />
      </GalleryItem>
      <GalleryItem caption="vertical">
        <UUser
          name="Marko Nikolić"
          description="Subotica"
          :avatar="{ alt: 'Marko Nikolić' }"
          orientation="vertical"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes" align="start">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <UUser
          name="Ivana Stojanović"
          description="Čačak"
          :avatar="{ alt: 'Ivana Stojanović' }"
          :size="size"
        />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
