<script setup lang="ts">
import { sections } from '~/sections'

const contents = sections.gallery.filter((section) => section.label)
</script>

<template>
  <GalleryFrame
    title="Nuxt UI on the design system"
    lead="The Nuxt UI components the package themes, dressed in the Whatsaaaa design system through its central config, in the dark and the light theme: the ones held to a spec of the system, and the fields, the progress bar, the banner, the separator, the skeleton, the empty state, the drawer, the menus, the navigation menu, the pagination, the link, the avatar, the chip, the user, the timeline, the calendar and the blocks of a landing page, a pricing page, a blog, a changelog, a sign-in form and an app's shell restyled on its tiers."
  >
    <div class="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
      <nav aria-labelledby="contents-title" class="min-w-0">
        <h2 id="contents-title" class="ws-prompt">ls components</h2>
        <ul class="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-label">
          <li v-for="section in contents" :key="section.id">
            <a :href="`#${section.id}`">{{ section.label }}</a>
          </li>
        </ul>
      </nav>
      <GalleryColorMode />
    </div>

    <GallerySections page="gallery" />
  </GalleryFrame>
</template>
