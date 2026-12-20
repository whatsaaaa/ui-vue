<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

// a setting that turns on or off, its own button: the toggle of a toggle group, apart
const reminders = ref(false)

// The examples of a state show the same toggle, so that only the state tells them apart.
const setting = { label: 'Reminders', icon: 'i-lucide-bell' }
</script>

<template>
  <GallerySection
    id="toggle"
    title="UToggle"
    lead="One setting that turns on or off, drawn as a toggle of the segmented control apart from its row: a mono label after its icon, edged in the field border. Pressed, it is raised, with an edge of the interactive color twice as thick."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest">
        <UToggle v-model="reminders" v-bind="setting" />
      </GalleryItem>
      <GalleryItem caption="hover">
        <UToggle v-bind="setting" :default-value="false" data-demo="hover" />
      </GalleryItem>
      <GalleryItem caption="focus">
        <UToggle v-bind="setting" :default-value="false" data-demo="focus" />
      </GalleryItem>
      <GalleryItem caption="pressed">
        <UToggle v-bind="setting" :default-value="true" />
      </GalleryItem>
      <GalleryItem caption="pressed, hover">
        <UToggle v-bind="setting" :default-value="true" data-demo="hover" />
      </GalleryItem>
      <GalleryItem caption="disabled">
        <UToggle v-bind="setting" :default-value="false" disabled />
      </GalleryItem>
      <GalleryItem caption="disabled, pressed">
        <UToggle v-bind="setting" :default-value="true" disabled />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="icon only" align="start">
      <GalleryItem caption="rest">
        <UToggle icon="i-lucide-star" :default-value="false" aria-label="Favorite, off" />
      </GalleryItem>
      <GalleryItem caption="pressed">
        <UToggle icon="i-lucide-star" :default-value="true" aria-label="Favorite, on" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes" align="start">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <div class="flex flex-col items-start gap-3">
          <UToggle :size="size" v-bind="setting" :default-value="false" />
          <UToggle :size="size" v-bind="setting" :default-value="true" />
        </div>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
