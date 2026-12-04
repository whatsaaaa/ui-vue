<script setup lang="ts">
const variants = ['outline', 'subtle', 'soft', 'ghost', 'naked'] as const

const post = {
  title: 'The program is out',
  description: 'Three days, twenty talks and four workshops in Belgrade.',
  date: '2027-02-20',
  badge: 'News',
  image: '/posts/river.svg',
  authors: [{ name: 'Nikola Petrović', avatar: { alt: 'Nikola Petrović' } }],
}

/** Two authors are drawn as their pictures, each a link to the author. */
const twoAuthors = [
  { name: 'Milica Jovanović', avatar: { alt: 'Milica Jovanović' }, to: '#blog-post' },
  { name: 'Stefan Nikolić', avatar: { alt: 'Stefan Nikolić' }, to: '#blog-post' },
]

const notes = {
  title: 'How we check a form',
  description: 'Notes from the first workshop in Novi Sad, and what we would change.',
  date: '2027-03-12',
  badge: 'Notes',
  image: '/posts/forms.svg',
  authors: twoAuthors,
}

/** Beside its image a post's description wraps, as most do. */
const notesBesideImage = {
  ...notes,
  description:
    'Notes from the first workshop in Novi Sad: how we read a form aloud, where a reader of the screen lost the thread, which labels we wrote again, and what we would change before the next one.',
}
</script>

<template>
  <GallerySection
    id="blog-post"
    title="UBlogPost"
    lead="A post of a blog, on a panel of the system as a card is: outline, the default, is the surface in a border of the border color, with no ring and no shadow. Ghost and naked have no panel, and their image has the border where Nuxt UI lifts it with a shadow. Its title is a subsection heading in mono, its date a caption. Its badge is the tag. On the subtle and soft panels, whose raised color is the neutral tag's own tint and an author's picture's, the neutral badge and each picture without an image have a thin edge inside them, as on every panel of that color; a badge in another color keeps its tint, and an author's photo has no edge. A post that is a link underlines its title under the pointer and keeps its fill, and its image grows a little, which rests for a reader who asks for less motion. In forced colors every panel has an edge."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest">
        <UBlogPost v-bind="post" class="w-80 max-w-full" />
      </GalleryItem>
      <GalleryItem caption="link">
        <UBlogPost v-bind="post" to="#blog-post" class="w-80 max-w-full" />
      </GalleryItem>
      <GalleryItem caption="link, hover">
        <!-- the pointer over the post: its root, which holds the link -->
        <GalleryPart part="[data-slot=root]" :attrs="{ 'data-demo': 'hover' }">
          <UBlogPost v-bind="post" to="#blog-post" class="w-80 max-w-full" />
        </GalleryPart>
      </GalleryItem>
      <GalleryItem caption="two authors, each a link">
        <UBlogPost v-bind="notes" to="#blog-post" class="w-80 max-w-full" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="variants" align="start">
      <GalleryItem v-for="variant in variants" :key="variant" :caption="variant">
        <UBlogPost v-bind="post" :variant="variant" to="#blog-post" class="w-80 max-w-full" />
      </GalleryItem>
      <GalleryItem caption="subtle, an xs badge in a color, two authors">
        <UBlogPost
          v-bind="post"
          variant="subtle"
          :badge="{ label: 'Release', color: 'primary', size: 'xs' }"
          :authors="twoAuthors"
          to="#blog-post"
          class="w-80 max-w-full"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="without an image" align="start">
      <GalleryItem
        v-for="variant in ['outline', 'naked'] as const"
        :key="variant"
        :caption="variant"
      >
        <UBlogPost v-bind="post" :image="undefined" :variant="variant" class="w-80 max-w-full" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="horizontal">
      <GalleryItem caption="horizontal" class="w-full">
        <UBlogPost
          v-bind="notesBesideImage"
          orientation="horizontal"
          to="#blog-post"
          class="w-full"
        />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
