<script setup lang="ts">
const variants = ['outline', 'subtle', 'soft', 'solid', 'ghost', 'naked'] as const
const colors = ['primary', 'success', 'info', 'warning', 'error', 'neutral'] as const

/** What each card holds: a workshop of the third day. */
const card = {
  icon: 'i-lucide-presentation',
  title: 'Forms that wait',
  description: 'A workshop for ten, with Ana Marković.',
}
</script>

<template>
  <GallerySection
    id="page-card"
    title="UPageCard"
    lead="A block of a landing page on the card's panel, as the card spec draws it: the surface in an edge of the border color with the large radius, a border with no ring and no shadow. Its title is the card's minor heading in mono, its sentence the body's small text, its icon a graphic in brand. A card that is a link underlines its title under the pointer, a highlighted one has an edge two pixels wide in its color, and the spotlight, a glow that follows the pointer, rests for a reader who asks for less motion. Its other variants work on the roles: solid is the text color, outside the system as a solid card is."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest" class="w-64">
        <UPageCard v-bind="card" class="w-full" />
      </GalleryItem>
      <GalleryItem caption="link" class="w-64">
        <UPageCard v-bind="card" to="#page-card" class="w-full" data-testid="page-card-link" />
      </GalleryItem>
      <GalleryItem caption="link, hover" class="w-64">
        <!-- the pointer over the card: its root, which is not the link -->
        <GalleryPart part="[data-slot=root]" :attrs="{ 'data-demo': 'hover' }">
          <UPageCard v-bind="card" to="#page-card" class="w-full" />
        </GalleryPart>
      </GalleryItem>
      <GalleryItem caption="highlight" class="w-64">
        <UPageCard v-bind="card" highlight class="w-full" />
      </GalleryItem>
      <GalleryItem caption="spotlight" class="w-64">
        <UPageCard v-bind="card" spotlight class="w-full" data-testid="page-card-spotlight" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="variants" align="start">
      <GalleryItem v-for="variant in variants" :key="variant" :caption="variant" class="w-64">
        <UPageCard v-bind="card" :variant="variant" class="w-full" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="highlight colors" align="start">
      <GalleryItem v-for="color in colors" :key="color" :caption="color" class="w-64">
        <UPageCard v-bind="card" highlight :highlight-color="color" class="w-full" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="orientations">
      <GalleryItem caption="horizontal" class="w-full">
        <UPageCard v-bind="card" orientation="horizontal" class="w-full">
          <p class="text-body-sm">
            Bring a form of your own. By the end of the day, it tells its reader what it waits for.
          </p>
        </UPageCard>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
