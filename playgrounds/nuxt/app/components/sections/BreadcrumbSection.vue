<script setup lang="ts">
import type { BreadcrumbItem } from '@nuxt/ui'

/** The example of the breadcrumb spec a path is, by its id: breadcrumb.slash.hover. */
const specOf = (state: string) => ['breadcrumb', 'slash', state].join('.')

/*
 * The examples of a state show the same path, so that only the state tells them apart. The spec's
 * helper measures the first part: it is a link at rest, under the pointer and with the focus, and
 * the current example is a path of that part alone, the page itself, as Nuxt UI marks only the
 * last part. The helper compares the two parts' images, which stay the size of the same label.
 * Nuxt UI gives the current part aria-current only where its link is active, which a part with no
 * `to` never is by itself, so the current part says active: true.
 */
const path: BreadcrumbItem[] = [
  { label: 'conference', to: '#breadcrumb' },
  { label: 'workshops', to: '#breadcrumb' },
  { label: 'forms-that-check-themselves', active: true },
]

/*
 * Nuxt UI passes a link no attribute, only classes, and data-demo on the example would ring
 * every link in it: the first alone shows the focus.
 */
const focused: BreadcrumbItem[] = [{ ...path[0]!, ui: { link: 'demo-focus' } }, ...path.slice(1)]

const onlyPage: BreadcrumbItem[] = [{ label: path[0]!.label, active: true }]

const longPath: BreadcrumbItem[] = [
  { label: 'conference', to: '#breadcrumb' },
  { label: 'workshops-for-the-whole-family', to: '#breadcrumb' },
  { label: 'forms-that-check-themselves-before-they-are-sent', to: '#breadcrumb' },
  { label: 'a-page-with-a-name-longer-than-its-line', active: true },
]

const withIcon: BreadcrumbItem[] = [
  { label: 'conference', icon: 'i-lucide-house', to: '#breadcrumb' },
  { label: 'workshops', to: '#breadcrumb' },
  { label: 'forms-that-check-themselves', active: true },
]
</script>

<template>
  <GallerySection
    id="breadcrumb"
    title="UBreadcrumb"
    lead="The design system's path, ws-crumb: the parts in the mono caption face, a drawn slash between two, each a link to its page. The current part, the page itself, is in the text color over a line of the brand color, which forced colors keep. One size, whatever the size of the controls around it."
  >
    <GalleryRow label="path">
      <UBreadcrumb :items="path" />
    </GalleryRow>

    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest">
        <UBreadcrumb :data-spec="specOf('rest')" :items="path" />
      </GalleryItem>
      <GalleryItem caption="hover">
        <UBreadcrumb :data-spec="specOf('hover')" data-demo="hover" :items="path" />
      </GalleryItem>
      <GalleryItem caption="focus">
        <UBreadcrumb :data-spec="specOf('focus')" :items="focused" />
      </GalleryItem>
      <GalleryItem caption="current">
        <UBreadcrumb :data-spec="specOf('current')" :items="onlyPage" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="wrapping" align="start">
      <GalleryItem caption="a path longer than its line">
        <UBreadcrumb :items="longPath" class="w-72" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="colors" align="start">
      <GalleryItem
        v-for="color in ['success', 'info', 'warning', 'error', 'neutral'] as const"
        :key="color"
        :caption="color"
      >
        <UBreadcrumb :items="path" :color="color" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="with an icon" align="start">
      <GalleryItem caption="outside the spec">
        <UBreadcrumb :items="withIcon" />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
