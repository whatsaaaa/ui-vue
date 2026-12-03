<script setup lang="ts">
/** The links of the community, the first one current. */
const community = [
  { label: 'Program', icon: 'i-lucide-calendar', to: '#page-links', active: true },
  { label: 'Edit this page', icon: 'i-lucide-pencil', to: '#page-links', active: false },
  { label: 'Ask a question', icon: 'i-lucide-message-circle', to: '#page-links', active: false },
]

/** A link that opens elsewhere, with the icon that says so. */
const elsewhere = [
  { label: 'Belgrade by bus', to: 'https://example.com', target: '_blank', active: false },
]
</script>

<template>
  <GallerySection
    id="page-links"
    title="UPageLinks"
    lead="A list of links beside the page, under a title in the overline. The system sets navigation in mono: each link is a label in the secondary color, the text color under the pointer, with the system's focus ring. The current one is semibold in the text color, its icon in brand, and in forced colors it is underlined as well."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="current, rest and hover" class="w-56">
        <GalleryPart part="[data-slot=link]" :index="2" :attrs="{ 'data-demo': 'hover' }">
          <UPageLinks title="Community" aria-label="Community" :links="community" class="w-full" />
        </GalleryPart>
      </GalleryItem>
      <GalleryItem caption="opens elsewhere" class="w-56">
        <UPageLinks title="Travel" aria-label="Travel" :links="elsewhere" class="w-full" />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
