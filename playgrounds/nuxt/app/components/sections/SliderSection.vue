<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const volume = ref(40)

/** The example of the slider spec a slider is, by its id: slider.horizontal.focus. */
const specOf = (state: string, size = 'md') =>
  ['slider', 'horizontal', state, ...(size === 'md' ? [] : [size])].join('.')
</script>

<template>
  <GallerySection
    id="slider"
    title="USlider"
    lead="A track in the border color, filled with the interactive color up to the value, and a thumb as large as a checkbox's box at the value: a circle on the page color, edged in the interactive color twice the thin width."
  >
    <!-- each example holds a value between the two ends, so its fill and its track both show -->
    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest">
        <USlider v-model="volume" :data-spec="specOf('rest')" aria-label="Volume" class="w-56" />
      </GalleryItem>
      <GalleryItem caption="focus">
        <USlider
          :default-value="40"
          :data-spec="specOf('focus')"
          data-demo="focus"
          aria-label="Volume"
          class="w-56"
        />
      </GalleryItem>
      <GalleryItem caption="disabled">
        <USlider
          :default-value="40"
          :data-spec="specOf('disabled')"
          disabled
          aria-label="Volume"
          class="w-56"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes" align="start">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <USlider
          :default-value="40"
          :size="size"
          :data-spec="specOf('rest', size)"
          :aria-label="`Volume, ${size}`"
          class="w-56"
        />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
