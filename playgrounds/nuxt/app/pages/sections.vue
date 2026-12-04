<script setup lang="ts">
/*
 * The sections of each page of sections the query names, by their ids, and no other:
 * ?gallery=banner,skeleton&open=select. The browser draws the page alone, from its query, which
 * the static page does not have: nuxt.config.ts generates it without them.
 */
import { type SectionPage, sections } from '~/sections'

const route = useRoute()

/** The ids the query names of a page's sections, each of a section the page has. */
const named = (page: SectionPage) => {
  const ids = String(route.query[page] ?? '')
    .split(',')
    .filter(Boolean)
  const unknown = ids.filter((id) => !sections[page].some((section) => section.id === id))
  if (unknown.length)
    throw createError({ statusCode: 404, statusMessage: `No section ${unknown.join(', ')}` })
  return ids
}
const gallery = named('gallery')
const open = named('open')

// It opens at its first section, as a link to a section of the gallery does, with the room above
// and below it a section of the gallery has: a list or a popover then opens on the side it opens
// on there.
onMounted(() => document.querySelector('main section[id]')?.scrollIntoView())
</script>

<template>
  <GalleryFrame
    title="Sections"
    lead="The sections of the gallery and of the page of the open ones that the address names, and no other. A test of a component loads them and not all of the gallery, which takes the browser seconds."
  >
    <div class="mt-10">
      <GalleryColorMode />
    </div>

    <GallerySections page="gallery" :only="gallery" />
    <GallerySections page="open" :only="open" />
    <!-- the room under the last section, which the gallery's sections after it give -->
    <div class="h-screen" />
  </GalleryFrame>
</template>
