<template>
  <GallerySection
    id="kbd"
    title="UKbd"
    lead="The design system's key cap, ws-kbd: a mono character in the text color inside an edge of the strong border color, 18 px tall and square for one character, in a hint or in a line of text. One size and one look: Nuxt UI's sizes, variants and colors all draw it. Keys pressed together are a cap each, inside one kbd around them all."
  >
    <GalleryRow label="outline">
      <GalleryItem caption="a character">
        <!-- Nuxt UI's key cap has no data-slot: the gallery names it, for the parity test -->
        <UKbd value="t" data-spec="kbd.outline.rest" data-slot="root" />
      </GalleryItem>
      <GalleryItem caption="a named key">
        <UKbd value="Esc" />
      </GalleryItem>
      <GalleryItem caption="keys together">
        <kbd class="inline-flex gap-1"><UKbd value="Ctrl" /><UKbd value="k" /></kbd>
      </GalleryItem>
      <GalleryItem caption="in a line of text">
        <p class="text-body-sm">Press <UKbd value="Esc" /> to close the program.</p>
      </GalleryItem>
      <GalleryItem caption="in a hint">
        <UButton color="neutral" variant="ghost" size="sm" label="Search">
          <template #trailing><UKbd value="/" /></template>
        </UButton>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
