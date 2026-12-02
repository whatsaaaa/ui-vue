<script setup lang="ts">
/** A drawer open along each side of its box, and one that stands in from the edges, inset. */
const drawers = [
  { caption: 'bottom', direction: 'bottom', inset: false },
  { caption: 'top', direction: 'top', inset: false },
  { caption: 'right', direction: 'right', inset: false },
  { caption: 'left', direction: 'left', inset: false },
  { caption: 'bottom, inset', direction: 'bottom', inset: true },
] as const
</script>

<template>
  <GallerySection
    id="drawer"
    title="UDrawer"
    lead="Drawers open over their dimmed page, which is a box around each here rather than the whole screen: along each side of it, with the edge and the corners on the sides that face the page, and one inset, whole on every side."
  >
    <GalleryRow label="open" align="start">
      <div class="grid w-full items-start gap-x-6 gap-y-6 md:grid-cols-2">
        <GalleryItem v-for="drawer in drawers" :key="drawer.caption" :caption="drawer.caption">
          <GalleryOpen
            class="gallery-open--drawer w-full"
            :class="{ 'gallery-open--inset': drawer.inset }"
          >
            <UDrawer
              open
              :portal="false"
              :direction="drawer.direction"
              :inset="drawer.inset"
              title="Your ticket"
              description="Sava Conf 2027, Belgrade, May 10 to 12."
            >
              <template #body>
                <p class="text-body-sm">All three days, with lunch. Show it at the door.</p>
              </template>
              <template #footer>
                <UButton label="Download" icon="i-lucide-download" />
              </template>
            </UDrawer>
          </GalleryOpen>
        </GalleryItem>
      </div>
    </GalleryRow>
  </GallerySection>
</template>
