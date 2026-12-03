<script setup lang="ts">
/** A right click on one of these opens its menu, as on a row of a list in an app. */
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

/**
 * The actions on a registration's row, in groups, with an icon, keys, a checked item, one that opens
 * a submenu and a link to the page it is on, the gallery's registrations.
 */
const actions = [
  [
    { type: 'label' as const, label: 'Registration' },
    { label: 'Rename', icon: 'i-lucide-pencil', kbds: ['meta', 'r'] },
    { label: 'Duplicate', icon: 'i-lucide-copy', kbds: ['meta', 'd'] },
    { label: 'Move to day two', icon: 'i-lucide-calendar', disabled: true },
  ],
  [
    { label: 'Show cancelled', type: 'checkbox' as const, checked: true },
    { label: 'Show the seat', type: 'checkbox' as const, checked: false },
  ],
  [
    { label: 'Open the registration', icon: 'i-lucide-file-text', to: '/' },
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
    lead="A list of actions that opens where the pointer asks for it, with a right click or a long press: the rows of the design system's menu on a list of the overlay, a panel with a border and no shadow. An item the pointer or the arrow keys are on is raised, a disabled one faint, a group's name an overline, a checked item has the tick in the interactive color, and one that opens a submenu an arrow in an icon's color. It grows in from the pointer, and only fades in for a reader who asks for less motion. Its lists, held open in place, are on the open page."
  >
    <GalleryRow label="states">
      <GalleryItem caption="right-click to open">
        <UContextMenu :items="actions">
          <div
            class="w-64 flex h-control items-center rounded-md border-thin border-dashed border-field-border px-3 text-body-sm text-text-secondary"
            data-testid="open-context-menu"
          >
            Jelena Petrović, Belgrade
          </div>
        </UContextMenu>
      </GalleryItem>
      <GalleryItem caption="disabled">
        <UContextMenu :items="actions" disabled>
          <div
            class="w-64 flex h-control items-center rounded-md border-thin border-dashed border-field-border px-3 text-body-sm text-text-secondary"
          >
            Milan Nikolić, Novi Sad
          </div>
        </UContextMenu>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <UContextMenu :items="actions" :size="size">
          <div
            class="flex h-control items-center rounded-md border-thin border-dashed border-field-border px-3 text-body-sm text-text-secondary"
          >
            Ana Đorđević
          </div>
        </UContextMenu>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
