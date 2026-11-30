<script setup lang="ts">
import type { ToggleGroupItem } from '@nuxt/ui'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

// two views, short enough for the row to fit a phone, as the spec's content rules ask
const views: ToggleGroupItem[] = [
  { label: 'List', value: 'list', icon: 'i-lucide-list' },
  { label: 'Board', value: 'board', icon: 'i-lucide-columns-3' },
]
const view = ref('board')

// settings that each turn on or off, a toggle with only an icon each, named by its label
const styles: ToggleGroupItem[] = [
  { value: 'bold', icon: 'i-lucide-bold', 'aria-label': 'Bold' },
  { value: 'italic', icon: 'i-lucide-italic', 'aria-label': 'Italic' },
  { value: 'underline', icon: 'i-lucide-underline', 'aria-label': 'Underline' },
]
const style = ref(['bold'])

/** The example of the toggle group spec a group is, by its id: toggle-group.segmented.hover. */
const specOf = (state: string, size = 'md') =>
  ['toggle-group', 'segmented', state, ...(size === 'md' ? [] : [size])].join('.')

/*
 * The examples of a state show the same toggles, so that only the state tells them apart. The
 * first is the one in the state; in the others the second is pressed. The focus is on one toggle
 * at a time, so the first alone shows it: data-demo on the example would ring every toggle in it.
 */
const focused: ToggleGroupItem[] = [{ ...views[0]!, class: 'demo-focus' }, views[1]!]
const disabled: ToggleGroupItem[] = [{ ...views[0]!, disabled: true }, views[1]!]
</script>

<template>
  <GallerySection
    id="toggle-group"
    title="UToggleGroup"
    lead="The system's segmented control: toggles in a row that share their edges, each a mono label after its icon, edged in the field border. The pressed one is raised, with an edge of the interactive color twice as thick."
  >
    <!-- every toggle is a stop of the Tab key, as the spec's are: no arrow keys between them -->
    <GalleryRow label="segmented">
      <UToggleGroup
        v-model="view"
        :items="views"
        attached
        :roving-focus="false"
        aria-label="View"
      />
      <UToggleGroup
        v-model="style"
        type="multiple"
        :items="styles"
        attached
        :roving-focus="false"
        aria-label="Text style"
      />
    </GalleryRow>

    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest">
        <UToggleGroup
          :data-spec="specOf('rest')"
          default-value="board"
          :items="views"
          attached
          :roving-focus="false"
          aria-label="View"
        />
      </GalleryItem>
      <GalleryItem caption="hover">
        <UToggleGroup
          :data-spec="specOf('hover')"
          data-demo="hover"
          default-value="board"
          :items="views"
          attached
          :roving-focus="false"
          aria-label="View"
        />
      </GalleryItem>
      <GalleryItem caption="focus">
        <UToggleGroup
          :data-spec="specOf('focus')"
          default-value="board"
          :items="focused"
          attached
          :roving-focus="false"
          aria-label="View"
        />
      </GalleryItem>
      <GalleryItem caption="pressed">
        <UToggleGroup
          :data-spec="specOf('pressed')"
          default-value="list"
          :items="views"
          attached
          :roving-focus="false"
          aria-label="View"
        />
      </GalleryItem>
      <GalleryItem caption="disabled">
        <UToggleGroup
          :data-spec="specOf('disabled')"
          default-value="board"
          :items="disabled"
          attached
          :roving-focus="false"
          aria-label="View"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes" align="start">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <UToggleGroup
          :data-spec="specOf('rest', size)"
          :size="size"
          default-value="board"
          :items="views"
          attached
          :roving-focus="false"
          :aria-label="`View, ${size}`"
        />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
