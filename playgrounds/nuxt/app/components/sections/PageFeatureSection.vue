<script setup lang="ts">
const feature = {
  icon: 'i-lucide-video',
  title: 'The recordings',
  description: 'Every talk, a week after the conference.',
}
</script>

<template>
  <GallerySection
    id="page-feature"
    title="UPageFeature"
    lead="A feature of a landing page, as a card's parts without the panel: its title a minor heading in mono, its sentence the body's small text in the secondary color, and its icon a graphic in brand at the system's large icon size. A feature that is a link underlines its title under the pointer, and shows the system's focus ring around it."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest" class="w-64">
        <UPageFeature v-bind="feature" />
      </GalleryItem>
      <GalleryItem caption="link" class="w-64">
        <UPageFeature v-bind="feature" to="#page-feature" data-testid="page-feature-link" />
      </GalleryItem>
      <GalleryItem caption="link, hover" class="w-64">
        <GalleryPart part="[data-slot=root]" :attrs="{ 'data-demo': 'hover' }">
          <UPageFeature v-bind="feature" to="#page-feature" />
        </GalleryPart>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="orientations" align="start">
      <GalleryItem caption="vertical" class="w-64">
        <UPageFeature v-bind="feature" orientation="vertical" />
      </GalleryItem>
      <GalleryItem caption="horizontal" class="w-64">
        <UPageFeature v-bind="feature" orientation="horizontal" />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
