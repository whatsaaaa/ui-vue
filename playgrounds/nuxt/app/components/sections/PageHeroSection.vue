<script setup lang="ts">
/**
 * The title is a heading under the row's, as a card's in the gallery is: in an app it is the
 * page's or the section's own, which Nuxt UI makes an h1 or an h2.
 */
const titleAs = { title: 'h4' }

/** The hero's buttons: the primary action, and a secondary one, Nuxt UI's neutral outline. */
const links = [
  { label: 'Register', icon: 'i-lucide-ticket' },
  { label: 'See the program', color: 'neutral' as const, variant: 'outline' as const },
]
</script>

<template>
  <GallerySection
    id="page-hero"
    title="UPageHero"
    lead="The first block of a landing page: its name in the system's display style in mono, the handle on a home page, and the tagline under it, each its compact size below 64rem. The headline over the name is the overline in the brand's text color. Its buttons are the system's."
  >
    <GalleryRow label="states">
      <GalleryItem caption="with a headline and buttons" class="w-full">
        <UPageHero
          :as="titleAs"
          class="w-full"
          headline="Belgrade, May 10 to 12, 2027"
          title="Sava Conf 2027"
          description="Three days on forms, tables and the people who use them."
          :links="links"
        />
      </GalleryItem>
      <GalleryItem caption="title only" class="w-full">
        <UPageHero class="w-full" :as="titleAs" title="Sava Conf 2027" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="orientations">
      <GalleryItem caption="horizontal" class="w-full">
        <UPageHero
          :as="titleAs"
          class="w-full"
          orientation="horizontal"
          headline="Belgrade, May 10 to 12, 2027"
          title="Sava Conf 2027"
          description="Three days on forms, tables and the people who use them."
          :links="links"
        >
          <UCard title="Day one" description="Sava Centre, Belgrade">
            <p class="text-body-sm">
              Jelena Petrović opens the conference at 9:00, with a talk on forms that wait for the
              reader.
            </p>
          </UCard>
        </UPageHero>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
