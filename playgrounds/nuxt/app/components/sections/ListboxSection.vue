<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const tracks = [
  { label: 'Design systems', value: 'systems', icon: 'i-lucide-palette' },
  { label: 'Forms', value: 'forms', icon: 'i-lucide-text-cursor-input' },
  { label: 'Accessibility', value: 'accessibility', icon: 'i-lucide-accessibility' },
  { label: 'Tooling', value: 'tooling', icon: 'i-lucide-wrench', disabled: true },
]

/**
 * The halls of two cities, in a group each, a city's name above its halls and a line between the
 * groups. A listbox holds options and groups of them alone, so it has no separator.
 */
const halls = [
  [{ type: 'label' as const, label: 'Belgrade' }, { label: 'Hall A' }, { label: 'Hall B' }],
  [{ type: 'label' as const, label: 'Novi Sad' }, { label: 'Hall C' }],
]

const track = ref('systems')
const chosen = ref(['systems', 'accessibility'])
</script>

<template>
  <GallerySection
    id="listbox"
    title="UListbox"
    lead="A list of options on the page, to choose one or several from: the rows of the design system's menu on a list of the overlay, a panel with a border and no shadow. An option the pointer or the arrow keys are on is raised, a chosen one ticked in the interactive color, a disabled one faint, a group's name an overline. With the focus in it, it has the focus ring around it, and in an error its edge is the danger color, wider. Its search is the bare field at the control height, over a line."
  >
    <GalleryRow label="states" align="start">
      <div class="grid w-full items-start gap-x-6 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <UFormField label="Track" help="Choose the track you follow.">
          <UListbox
            v-model="track"
            :items="tracks"
            value-key="value"
            class="w-full"
            data-testid="listbox"
          />
        </UFormField>
        <UFormField label="Track" help="focus">
          <UListbox
            default-value="systems"
            :items="tracks"
            value-key="value"
            class="w-full"
            data-demo="focus"
          />
        </UFormField>
        <UFormField label="Tracks" help="Each track chosen is ticked.">
          <UListbox v-model="chosen" :items="tracks" value-key="value" multiple class="w-full" />
        </UFormField>
        <UFormField label="Track" help="Set by the organizer.">
          <UListbox
            default-value="forms"
            :items="tracks"
            value-key="value"
            disabled
            class="w-full"
          />
        </UFormField>
        <UFormField label="Track" required error="Choose the track you follow.">
          <UListbox :items="tracks" value-key="value" class="w-full" />
        </UFormField>
        <UFormField label="Hall" help="With a search, the halls by city.">
          <UListbox default-value="Hall B" :items="halls" value-key="label" filter class="w-full" />
        </UFormField>
      </div>
    </GalleryRow>

    <GalleryRow label="sizes" align="start">
      <div class="grid w-full items-start gap-x-6 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <UFormField
          v-for="size in sizes"
          :key="size"
          :size="size"
          label="Track"
          :help="`size ${size}`"
        >
          <UListbox default-value="forms" :items="tracks" value-key="value" class="w-full" />
        </UFormField>
      </div>
    </GalleryRow>
  </GallerySection>
</template>
