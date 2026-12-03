<script setup lang="ts">
/**
 * The title is a heading under the row's, as a card's in the gallery is: in an app it is the
 * page's or the section's own, which Nuxt UI makes an h1 or an h2.
 */
const titleAs = { title: 'h4' }
</script>

<template>
  <GallerySection
    id="page-header"
    title="UPageHeader"
    lead="The head of a page: its title in the system's h1 in mono, its compact size below 64rem, and the lead under it, over a line of the border color. The headline over the title is the overline in the brand's text color. Its buttons are the system's."
  >
    <GalleryRow label="states">
      <GalleryItem caption="with a headline, a description and buttons" class="w-full">
        <UPageHeader
          :as="titleAs"
          class="w-full"
          headline="Program"
          title="Workshops"
          description="Four workshops on the third day, each for ten people."
          :links="[{ label: 'Register', icon: 'i-lucide-ticket' }]"
        />
      </GalleryItem>
      <GalleryItem caption="title only" class="w-full">
        <UPageHeader class="w-full" :as="titleAs" title="Speakers" />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
