<script setup lang="ts">
/** The parts of a conference's page, the first one current. */
const anchors = [
  { label: 'Program', icon: 'i-lucide-calendar', to: '#page-anchors', active: true },
  { label: 'Speakers', icon: 'i-lucide-mic', to: '#page-anchors', active: false },
  { label: 'Venue', icon: 'i-lucide-map-pin', to: '#page-anchors', active: false },
  { label: 'Tickets', icon: 'i-lucide-ticket', to: '#page-anchors', active: false },
]
</script>

<template>
  <GallerySection
    id="page-anchors"
    title="UPageAnchors"
    lead="The links to the parts of a page, each icon in a box the size of a step, on the raised color in an edge of the border color, a border. The labels are the page links', in mono. The current link is semibold, its box on the brand fill, as the system marks where you are; under the pointer a box's edge is the strong border. In forced colors the current box is in the selection colors."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="current, rest and hover" class="w-56">
        <GalleryPart part="[data-slot=link]" :index="2" :attrs="{ 'data-demo': 'hover' }">
          <UPageAnchors :links="anchors" class="w-full" />
        </GalleryPart>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
