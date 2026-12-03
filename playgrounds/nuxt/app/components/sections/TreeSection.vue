<script setup lang="ts">
import type { TreeItem } from '@nuxt/ui'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

/** The file chosen in the first tree. */
const program: TreeItem = { label: 'program.vue', icon: 'i-lucide-file' }

/** The files of a conference's site: a folder open, one closed, and a file that is locked. */
const files: TreeItem[] = [
  {
    label: 'app',
    defaultExpanded: true,
    children: [
      {
        label: 'pages',
        defaultExpanded: true,
        children: [{ label: 'index.vue', icon: 'i-lucide-file' }, program],
      },
      { label: 'components', children: [{ label: 'Talk.vue', icon: 'i-lucide-file' }] },
      { label: 'app.vue', icon: 'i-lucide-file' },
    ],
  },
  { label: 'nuxt.config.ts', icon: 'i-lucide-file' },
  { label: 'pnpm-lock.yaml', icon: 'i-lucide-file-lock', disabled: true },
]

/** The same files, with the focus drawn on one of them, which the arrow keys move. */
const focused = files.map((file) =>
  file.label === 'nuxt.config.ts' ? { ...file, class: 'demo-focus' } : file,
)

/** A short tree, for each size, its first file chosen. */
const first: TreeItem = { label: 'app.vue', icon: 'i-lucide-file' }
const short: TreeItem[] = [
  {
    label: 'app',
    defaultExpanded: true,
    children: [first, { label: 'error.vue', icon: 'i-lucide-file' }],
  },
]

const chosen = ref<TreeItem>(program)
</script>

<template>
  <GallerySection
    id="tree"
    title="UTree"
    lead="Nested rows that open and close, each a row of the design system's menu: its label in the text color, its icons in the secondary one, raised under the pointer, faint when disabled. A folder's rows hang from a line of the border color. A chosen row lies on the interactive tint in its text color, or in the colors of selected text when the tree is neutral, and the focus, which the arrow keys move from row to row, is the focus ring inside the row."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="a file chosen, one locked">
        <UTree v-model="chosen" :items="files" class="w-64" data-testid="tree" />
      </GalleryItem>
      <GalleryItem caption="focus">
        <UTree :items="focused" class="w-64" />
      </GalleryItem>
      <GalleryItem caption="neutral">
        <UTree :items="short" color="neutral" :default-value="first" class="w-64" />
      </GalleryItem>
      <GalleryItem caption="disabled">
        <UTree :items="short" disabled :default-value="first" class="w-64" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes" align="start">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <UTree :items="short" :size="size" :default-value="first" class="w-48" />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
