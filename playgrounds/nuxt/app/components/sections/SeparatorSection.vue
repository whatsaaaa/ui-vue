<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const colors = ['primary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const types = ['solid', 'dashed', 'dotted'] as const
const positions = ['start', 'center', 'end'] as const
</script>

<template>
  <GallerySection
    id="separator"
    title="USeparator"
    lead="A rule in the border color, as decorative as the line between a card's parts, and a word on it in the system's overline, as a divider's word is. The system has three border widths where Nuxt UI has five sizes: xs is the thin one, sm the medium one, and md, lg and xl the thick one. In forced colors the rule stays, in the text color."
  >
    <GalleryRow label="states">
      <GalleryItem caption="rest">
        <USeparator class="w-64" />
      </GalleryItem>
      <GalleryItem caption="label">
        <USeparator label="or" class="w-64" />
      </GalleryItem>
      <GalleryItem caption="icon">
        <USeparator icon="i-lucide-ticket" class="w-64" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="types">
      <GalleryItem v-for="type in types" :key="type" :caption="type">
        <USeparator :type="type" label="Payment" class="w-64" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="positions">
      <GalleryItem v-for="position in positions" :key="position" :caption="position">
        <USeparator :position="position" label="Day 2" class="w-64" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="colors">
      <GalleryItem v-for="color in colors" :key="color" :caption="color">
        <USeparator :color="color" class="w-40" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes">
      <GalleryItem v-for="size in sizes" :key="size" :caption="`size ${size}`">
        <USeparator :size="size" class="w-40" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="vertical">
      <GalleryItem v-for="size in sizes" :key="size" :caption="`size ${size}`">
        <div class="flex h-16 items-center gap-4 font-mono text-label">
          <span>Belgrade</span>
          <USeparator orientation="vertical" :size="size" />
          <span>Niš</span>
        </div>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
