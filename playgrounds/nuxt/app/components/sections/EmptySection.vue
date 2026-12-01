<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const variants = ['outline', 'subtle', 'soft', 'solid', 'naked'] as const

/** The primary action, and a secondary one, Nuxt UI's neutral outline. */
const actions = [
  { label: 'Invite', icon: 'i-lucide-plus' },
  { label: 'Import', color: 'neutral' as const, variant: 'outline' as const },
]

/**
 * A solid empty state is the text color: a button drawn for the page does not read on it, so it
 * has the primary action alone, which has a fill of its own.
 */
const actionsOf = (variant: string) => (variant === 'solid' ? actions.slice(0, 1) : actions)
</script>

<template>
  <GallerySection
    id="empty"
    title="UEmpty"
    lead="What a list or a view shows while it has nothing: a panel of the system, an icon on the raised color at the system's icon sizes, a title that is a minor heading in mono and a sentence in the body's small text. Outline, the default, is a card's panel. In forced colors every panel but the naked one has an edge. While it loads, its icon turns, and rests for a reader who asks for less motion."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest">
        <UEmpty
          icon="i-lucide-inbox"
          title="No registrations yet"
          description="They show here as they come in."
          :actions="actions"
          class="w-80 max-w-full"
        />
      </GalleryItem>
      <GalleryItem caption="loading">
        <UEmpty
          icon="i-lucide-inbox"
          loading
          title="Loading the registrations"
          description="Those from Novi Sad come in first."
          class="w-80 max-w-full"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="variants" align="start">
      <GalleryItem v-for="variant in variants" :key="variant" :caption="variant">
        <UEmpty
          :variant="variant"
          icon="i-lucide-inbox"
          title="No registrations yet"
          description="They show here as they come in."
          :actions="actionsOf(variant)"
          class="w-80 max-w-full"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes" align="start">
      <GalleryItem v-for="size in sizes" :key="size" :caption="`size ${size}`">
        <UEmpty
          :size="size"
          icon="i-lucide-inbox"
          title="No registrations yet"
          description="They show here as they come in."
          :actions="actions.slice(0, 1)"
          class="w-72 max-w-full"
        />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
