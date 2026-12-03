<script setup lang="ts">
/**
 * The title is a heading under the row's, as a card's in the gallery is: in an app it is the
 * page's or the section's own, which Nuxt UI makes an h1 or an h2.
 */
const titleAs = { title: 'h4' }

const features = [
  { title: 'Talks', description: 'Twenty, over two days.', icon: 'i-lucide-mic' },
  { title: 'Workshops', description: 'Four, on the third day.', icon: 'i-lucide-presentation' },
  { title: 'Lunch', description: 'Included on all three days.', icon: 'i-lucide-utensils' },
]
</script>

<template>
  <GallerySection
    id="page-section"
    title="UPageSection"
    lead="A section of a landing page: its title a section heading, h2, in mono, its compact size below 64rem, and the lead under it. The headline over the title is the overline in the brand's text color, the icon over it a graphic in brand at the system's large icon size, and its features are page features."
  >
    <GalleryRow label="states">
      <GalleryItem caption="with an icon, a headline and features" class="w-full">
        <UPageSection
          :as="titleAs"
          class="w-full"
          icon="i-lucide-calendar-days"
          headline="What you get"
          title="Three days in Belgrade"
          description="Everything is in one place, by the river."
          :features="features"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="orientations">
      <GalleryItem caption="horizontal" class="w-full">
        <UPageSection
          :as="titleAs"
          class="w-full"
          orientation="horizontal"
          headline="The venue"
          title="The Sava Centre"
          description="A hall for a thousand, by the river in New Belgrade."
          :links="[{ label: 'How to get there', color: 'neutral', variant: 'outline' }]"
        >
          <UCard title="Getting there" description="From Belgrade Centre station">
            <p class="text-body-sm">Fifteen minutes by bus, or a walk over the Branko bridge.</p>
          </UCard>
        </UPageSection>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
