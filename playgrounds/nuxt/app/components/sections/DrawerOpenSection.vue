<script setup lang="ts">
/**
 * A drawer open along each side of its box, one of them with a close button, and one that stands
 * in from the edges, inset.
 */
const drawers = [
  { caption: 'bottom', direction: 'bottom', inset: false, close: false },
  { caption: 'top', direction: 'top', inset: false, close: false },
  { caption: 'right, with a close button', direction: 'right', inset: false, close: true },
  { caption: 'left', direction: 'left', inset: false, close: false },
  { caption: 'bottom, inset', direction: 'bottom', inset: true, close: false },
] as const
</script>

<template>
  <GallerySection
    id="drawer"
    title="UDrawer"
    lead="Drawers open over their dimmed page, which is a box around each here rather than the whole screen: along each side of it, with the edge and the corners on the sides that face the page, one of them with a close button, and one inset, whole on every side."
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
              :close="drawer.close"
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
