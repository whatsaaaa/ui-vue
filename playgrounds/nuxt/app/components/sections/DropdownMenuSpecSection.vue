<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

// Two groups with a label, each its own array, apart by the line under the first: an icon, the
// keys of a shortcut, a checked item and a disabled one. The first item is highlighted, as the
// keyboard opens the menu: the list takes no focus here, so the gallery marks it with
// demo-highlighted. Nuxt UI marks a disabled item as an item, so the gallery gives its label the
// slot of the spec's part, item-disabled.
const actions = [
  [
    { type: 'label', label: 'Registration' },
    { label: 'Rename', icon: 'i-lucide-pencil', class: 'demo-highlighted' },
    { label: 'Duplicate', icon: 'i-lucide-copy', kbds: ['ctrl', 'd'] },
    {
      label: 'Export as PDF',
      icon: 'i-lucide-file-down',
      kbds: ['ctrl', 'e'],
      disabled: true,
      slot: 'disabled' as const,
    },
  ],
  [
    { type: 'label', label: 'Notify' },
    { label: 'Email on changes', type: 'checkbox', checked: true },
    { label: 'Text message on changes', type: 'checkbox', checked: false },
  ],
] satisfies DropdownMenuItem[][]

/** The example of the spec a dropdown menu is, by its id: dropdown-menu.list.open.sm. */
const specOf = (size: string) =>
  ['dropdown-menu', 'list', 'open', ...(size === 'md' ? [] : [size])].join('.')
</script>

<template>
  <GallerySection
    id="dropdown-menu"
    title="UDropdownMenu"
    lead="The examples of the dropdown menu spec: a registration's actions open in place under their button, in each size, the first item highlighted as the keyboard opens the menu."
  >
    <GalleryRow label="open" align="start">
      <div class="grid w-full items-start gap-x-6 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <GalleryItem v-for="size in sizes" :key="size" :caption="`size ${size}`">
          <!-- held open in place under its button, the list as wide as its longest item -->
          <GalleryOpen :data-spec="specOf(size)" class="gallery-open--modeless">
            <UDropdownMenu
              :items="actions"
              :size="size"
              :open="true"
              :portal="false"
              :modal="false"
            >
              <UButton
                icon="i-lucide-ellipsis"
                color="neutral"
                variant="outline"
                :size="size"
                aria-label="Actions for Jelena Petrović"
              />
              <template #disabled-label="{ item }">
                <span data-slot="item-disabled">{{ item.label }}</span>
              </template>
            </UDropdownMenu>
          </GalleryOpen>
        </GalleryItem>
      </div>
    </GalleryRow>
  </GallerySection>
</template>
