<script setup lang="ts">
const version = {
  title: 'Tables and tabs',
  description:
    'The table and the tabs follow their specs, and a chosen row reads in forced colors.',
  date: '2026-11-19',
  badge: '0.14.0',
}

const withAuthors = {
  title: 'Badge and card',
  description: 'The badge is the tag of the system, and the card its panel.',
  date: '2026-11-18',
  badge: '0.13.0',
  authors: [
    { name: 'Jelena Petrović', avatar: { alt: 'Jelena Petrović' } },
    { name: 'Marko Ilić', avatar: { alt: 'Marko Ilić' } },
  ],
}
</script>

<template>
  <GallerySection
    id="changelog-version"
    title="UChangelogVersion"
    lead="A version of a changelog, along a line of dots from 64rem up, its date beside its dot. Its title is a subsection heading in mono, what changed the body's text and its date a caption, both in the secondary color. Its words start past the date, so its badge no longer lies over it in a narrow column. The dot has an edge of the border color, a border, and the line over its authors is one too. A version that is a link underlines its title under the pointer."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest" class="w-full">
        <UChangelogVersion v-bind="version" class="w-full" />
      </GalleryItem>
      <GalleryItem caption="link" class="w-full">
        <UChangelogVersion v-bind="version" to="#changelog-version" class="w-full" />
      </GalleryItem>
      <GalleryItem caption="link, hover" class="w-full">
        <GalleryPart part="[data-slot=title]" :attrs="{ 'data-demo': 'hover' }">
          <UChangelogVersion v-bind="version" to="#changelog-version" class="w-full" />
        </GalleryPart>
      </GalleryItem>
      <GalleryItem caption="with authors" class="w-full">
        <UChangelogVersion v-bind="withAuthors" class="w-full" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="widths" align="start">
      <!-- Nuxt UI would draw the badge over the date in a column this narrow -->
      <GalleryItem caption="in a narrow column, 48rem" class="w-full max-w-3xl">
        <UChangelogVersion v-bind="version" class="w-full" />
      </GalleryItem>
      <GalleryItem caption="without the line of dots" class="w-full">
        <UChangelogVersion v-bind="version" :indicator="false" class="w-full" />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
