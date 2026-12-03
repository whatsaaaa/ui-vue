<script setup lang="ts">
/**
 * The title is a heading under the row's, as a card's in the gallery is: in an app it is the
 * page's or the section's own, which Nuxt UI makes an h1 or an h2.
 */
const titleAs = { title: 'h4' }

const variants = ['outline', 'subtle', 'soft', 'solid', 'naked'] as const

/** The primary action, and a secondary one, Nuxt UI's neutral subtle. */
const links = [
  { label: 'Register' },
  { label: 'Ask a question', color: 'neutral' as const, variant: 'subtle' as const },
]

/**
 * A solid call to action is the text color: a button drawn for the page does not read on it, so
 * it has the primary action alone, which has a fill of its own.
 */
const linksOf = (variant: string) => (variant === 'solid' ? links.slice(0, 1) : links)
</script>

<template>
  <GallerySection
    id="page-cta"
    title="UPageCTA"
    lead="A call to action on a panel drawn as a card's: its title a section heading in mono and the lead under it. Outline, the default, is the card's panel, the surface in an edge of the border color; subtle is on the raised color in the same edge, soft on the raised color alone, naked has no panel, and solid is the text color, outside the system as a solid card is. Every edge is a border, and in forced colors the soft and solid panels take one in the text color."
  >
    <GalleryRow label="states">
      <GalleryItem caption="vertical" class="w-full">
        <UPageCTA
          :as="titleAs"
          class="w-full"
          title="Ready to register?"
          description="Seats are limited to forty."
          :links="links"
        />
      </GalleryItem>
      <GalleryItem caption="horizontal" class="w-full">
        <UPageCTA
          :as="titleAs"
          class="w-full"
          orientation="horizontal"
          title="Ready to register?"
          description="Seats are limited to forty."
          :links="links"
        >
          <p class="text-body-sm">
            Questions about the program go to Marko Ilić, who answers within a day.
          </p>
        </UPageCTA>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="variants">
      <GalleryItem v-for="variant in variants" :key="variant" :caption="variant" class="w-full">
        <UPageCTA
          :as="titleAs"
          class="w-full"
          :variant="variant"
          title="Ready to register?"
          description="Seats are limited to forty."
          :links="linksOf(variant)"
        />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
