<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

/**
 * The pages and the people of a conference's app: a page with the keys of its shortcut, one that
 * is not open yet, and people with the city after their name.
 */
const groups = [
  {
    id: 'pages',
    label: 'Pages',
    items: [
      { label: 'Program', icon: 'i-lucide-calendar', kbds: ['meta', 'p'] },
      { label: 'Registrations', icon: 'i-lucide-ticket', kbds: ['meta', 'r'] },
      { label: 'Venue', icon: 'i-lucide-map-pin', suffix: 'Sava Centre, Belgrade' },
      { label: 'Call for talks', icon: 'i-lucide-mic', suffix: 'Opens in March', disabled: true },
    ],
  },
  {
    id: 'people',
    label: 'People',
    items: [
      { label: 'Jelena Petrović', icon: 'i-lucide-user', suffix: 'Belgrade' },
      { label: 'Milan Nikolić', icon: 'i-lucide-user', suffix: 'Novi Sad' },
      { label: 'Ana Đorđević', icon: 'i-lucide-user', suffix: 'Niš' },
    ],
  },
]

/** The parts of a result that match the search, which Nuxt UI marks once it is asked to. */
const marked = { fuseOptions: { includeMatches: true } }

/** Fewer, so that each size is short. */
const short = [{ ...groups[0]!, items: groups[0]!.items.slice(0, 3) }]

const search = ref('')
</script>

<template>
  <!-- each palette lies on a panel, as it would in the modal an app opens it in -->
  <GallerySection
    id="command-palette"
    title="UCommandPalette"
    lead="A search over the pages and the people of an app, which it opens in a modal or lays on a page: its search the bare field of a form at the control height, over a line, and its results the rows of the design system's menu, in groups named by an overline. A result the pointer or the arrow keys are on is raised, a disabled one faint, the words after a result in the secondary text color, and the part of a result that matches what is typed is marked on the interactive tint."
  >
    <GalleryRow label="states" align="start">
      <div class="grid w-full items-start gap-x-6 gap-y-6 lg:grid-cols-2">
        <GalleryItem caption="the first result highlighted, one disabled">
          <UCommandPalette
            v-model:search-term="search"
            :groups="groups"
            placeholder="Search pages and people"
            :autofocus="false"
            class="w-full rounded-md border-thin border-field-border bg-surface"
            data-testid="command-palette"
          />
        </GalleryItem>
        <GalleryItem caption="searching">
          <UCommandPalette
            search-term="nov"
            :fuse="marked"
            :groups="groups"
            placeholder="Search pages and people"
            :autofocus="false"
            class="w-full rounded-md border-thin border-field-border bg-surface"
          />
        </GalleryItem>
        <GalleryItem caption="loading">
          <UCommandPalette
            :groups="groups"
            loading
            placeholder="Search pages and people"
            :autofocus="false"
            class="w-full rounded-md border-thin border-field-border bg-surface"
          />
        </GalleryItem>
      </div>
    </GalleryRow>

    <GalleryRow label="sizes" align="start">
      <div class="grid w-full items-start gap-x-6 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <GalleryItem v-for="size in sizes" :key="size" :caption="size">
          <UCommandPalette
            :groups="short"
            :size="size"
            placeholder="Search pages"
            :autofocus="false"
            class="w-full rounded-md border-thin border-field-border bg-surface"
          />
        </GalleryItem>
      </div>
    </GalleryRow>
  </GallerySection>
</template>
