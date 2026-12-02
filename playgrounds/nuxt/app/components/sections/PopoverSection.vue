<script setup lang="ts">
const name = ref('Jelena Petrović')
</script>

<template>
  <GallerySection
    id="popover"
    title="UPopover"
    lead="A panel of the overlay beside the control that opened it: the surface in the overlay's edge, with a card's corners and room around what it holds. The controls in it keep their own edges and focus rings. It fades in, and slides a little away from its trigger unless the reader asks for less motion. In forced colors its edge is a border. Its spec's example, open in place, is on the open page."
  >
    <GalleryRow label="opening">
      <GalleryItem caption="a short form">
        <UPopover>
          <UButton label="Rename" color="neutral" variant="outline" icon="i-lucide-pencil" />
          <template #content="{ close }">
            <form class="flex flex-col gap-4" @submit.prevent="close">
              <h3 class="font-mono text-label font-semibold">Rename the registration</h3>
              <UFormField label="Name">
                <UInput v-model="name" class="w-64" />
              </UFormField>
              <UButton type="submit" label="Save name" class="self-start" />
            </form>
          </template>
        </UPopover>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
