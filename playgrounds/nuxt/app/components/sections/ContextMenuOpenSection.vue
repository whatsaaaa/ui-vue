<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

// an open menu highlights its first item, as the keyboard opens it: a group with a label, icons,
// the keys of a shortcut, a disabled item, a checked one and one that is not, an item that opens a
// submenu, and an item in a color
const actions = [
  [
    { type: 'label' as const, label: 'Registration' },
    { label: 'Rename', icon: 'i-lucide-pencil', kbds: ['meta', 'r'], class: 'demo-highlighted' },
    { label: 'Duplicate', icon: 'i-lucide-copy', kbds: ['meta', 'd'] },
    { label: 'Move to day two', icon: 'i-lucide-calendar', disabled: true },
  ],
  [
    { label: 'Show cancelled', type: 'checkbox' as const, checked: true },
    { label: 'Show the seat', type: 'checkbox' as const, checked: false },
  ],
  [
    {
      label: 'Send the ticket',
      icon: 'i-lucide-send',
      children: [
        { label: 'By email', icon: 'i-lucide-mail' },
        { label: 'By text message', icon: 'i-lucide-message-square' },
      ],
    },
    { label: 'Delete', icon: 'i-lucide-trash', color: 'error' as const },
  ],
]
</script>

<template>
  <GallerySection
    id="context-menu"
    title="UContextMenu"
    lead="The context menu's lists, open under the row they were asked for on, in each size: the first item highlighted, as the keyboard opens it, a group's name an overline, a disabled item faint, a checked one ticked in the interactive color, the keys of a shortcut as key caps, an item that opens a submenu with an arrow in an icon's color, and an action in the danger color."
  >
    <GalleryRow label="open" align="start">
      <div class="grid w-full items-start gap-x-6 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <GalleryItem v-for="size in sizes" :key="size" :caption="`size ${size}`">
          <GalleryOpen class="gallery-open--modeless">
            <UContextMenu :items="actions" :size="size" open :portal="false" :modal="false">
              <div
                class="flex h-control w-64 items-center rounded-md border-thin border-dashed border-field-border px-3 text-body-sm text-text-secondary"
              >
                Jelena Petrović, Belgrade
              </div>
            </UContextMenu>
          </GalleryOpen>
        </GalleryItem>
      </div>
    </GalleryRow>
  </GallerySection>
</template>
