<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const notify = ref(true)

// a registration's actions, and a setting of how it is followed: a group each, named by its label
const actions = computed<DropdownMenuItem[][]>(() => [
  [
    { type: 'label', label: 'Registration' },
    { label: 'Rename', icon: 'i-lucide-pencil' },
    { label: 'Duplicate', icon: 'i-lucide-copy', kbds: ['ctrl', 'd'] },
    { label: 'Export as PDF', icon: 'i-lucide-file-down', kbds: ['ctrl', 'e'], disabled: true },
    { label: 'Move to the waiting list', icon: 'i-lucide-list-end' },
  ],
  [
    { type: 'label', label: 'Notify' },
    {
      label: 'Email on changes',
      type: 'checkbox',
      checked: notify.value,
      onUpdateChecked: (checked: boolean) => (notify.value = checked),
    },
  ],
])
</script>

<template>
  <GallerySection
    id="dropdown-menu"
    title="UDropdownMenu"
    lead="A list of actions that opens from a button, on the select's list of the overlay: each item a row with its label, and an icon, its keys as key caps or a tick where it has one, in groups apart by a line, a group's name an overline. The item the pointer or the arrow keys are on is raised, at once. A disabled item is faint, its icon and its keys too, and the arrow keys move past it. In forced colors its edge and its line are borders and the highlighted item is outlined. Its spec's examples, open in place, are on the open page."
  >
    <GalleryRow label="opening">
      <GalleryItem caption="a registration's actions">
        <UDropdownMenu :items="actions" :content="{ align: 'start' }">
          <UButton
            icon="i-lucide-ellipsis"
            color="neutral"
            variant="outline"
            aria-label="Actions for Jelena Petrović"
            data-testid="dropdown-menu"
          />
        </UDropdownMenu>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
