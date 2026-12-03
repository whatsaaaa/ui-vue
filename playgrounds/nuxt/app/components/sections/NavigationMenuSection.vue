<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const to = '#navigation-menu'

/*
 * The flyout opens once the menu is drawn: Reka draws a flyout open from the start in place, as
 * its panel is not there yet, and not in the panel.
 */
const open = ref('')
onMounted(() => (open.value = 'workshops'))

/*
 * The examples of a state show the same two links, so that only the state tells them apart. The
 * first is the one in the state; in the others the second is the current link. The focus is on
 * one link at a time, so the first link alone shows it, by the class demo-focus: data-demo on the
 * example would ring every link in it.
 */
const program = { label: 'Program', icon: 'i-lucide-calendar', to }
const speakers = { label: 'Speakers', icon: 'i-lucide-mic', to }
const pair = (first: Partial<NavigationMenuItem>): NavigationMenuItem[] => [
  { ...program, active: false, ...first },
  { ...speakers, active: true },
]

/** A conference's site: the program current, the workshops with a flyout, the speakers counted. */
const site: NavigationMenuItem[] = [
  { ...program, active: true },
  {
    label: 'Workshops',
    icon: 'i-lucide-presentation',
    value: 'workshops',
    children: [
      {
        label: 'Forms',
        description: 'Fields that check themselves',
        icon: 'i-lucide-text-cursor-input',
        to,
        active: true,
      },
      {
        label: 'Tables',
        description: 'Rows, sorting and paging',
        icon: 'i-lucide-table',
        to,
        active: false,
      },
      {
        label: 'Motion',
        description: 'Transitions that respect the reader',
        icon: 'i-lucide-wind',
        to,
        active: false,
      },
      {
        label: 'Belgrade by bus',
        description: 'Getting to the venue',
        icon: 'i-lucide-bus',
        to: 'https://example.com',
        target: '_blank',
      },
    ],
  },
  { ...speakers, active: false, badge: '20' },
]

/**
 * The same site in a column: a group's name, a link's children unfolded, and a second list. Each
 * column names its unfolded group apart, as a page's regions are named apart.
 */
const column = (group: string, children: string[]): NavigationMenuItem[][] => [
  [
    { label: 'Sava Conf', type: 'label' },
    { ...program, active: false },
    {
      label: group,
      icon: 'i-lucide-presentation',
      defaultOpen: true,
      children: children.map((label, index) => ({
        label,
        to,
        active: index === 0,
        disabled: index === 2,
      })),
    },
    { ...speakers, active: false, badge: '20' },
  ],
  [{ label: 'Venue in Novi Sad', icon: 'i-lucide-map-pin', to, active: false }],
]
</script>

<template>
  <GallerySection
    id="navigation-menu"
    title="UNavigationMenu"
    lead="The system sets navigation in mono: each link a label at the control height, in the secondary text color and the text color under the pointer, with the system's focus ring inside it. The current link is in the text color over a bar of the brand color, as the current tab is, along its foot in a row and its start in a column. A link's children open in a list of the overlay, a border and no shadow, whose rows are a menu's. A pill is raised under the pointer and where you are."
  >
    <GalleryRow label="states">
      <GalleryItem caption="rest">
        <UNavigationMenu :items="pair({})" aria-label="At rest" />
      </GalleryItem>
      <GalleryItem caption="hover">
        <GalleryPart part="[data-slot=link]" :attrs="{ 'data-demo': 'hover' }">
          <UNavigationMenu :items="pair({})" aria-label="Under the pointer" />
        </GalleryPart>
      </GalleryItem>
      <GalleryItem caption="focus">
        <UNavigationMenu :items="pair({ class: 'demo-focus' })" aria-label="With the focus" />
      </GalleryItem>
      <GalleryItem caption="current">
        <UNavigationMenu :items="pair({ active: true })" aria-label="Current" />
      </GalleryItem>
      <GalleryItem caption="disabled">
        <UNavigationMenu :items="pair({ disabled: true })" aria-label="Disabled" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="horizontal, its flyout open">
      <div class="h-88 w-full max-w-2xl sm:h-52">
        <UNavigationMenu
          v-model="open"
          :items="site"
          aria-label="Sava Conf"
          data-testid="navigation-menu"
        />
      </div>
    </GalleryRow>

    <GalleryRow label="vertical" align="start">
      <GalleryItem caption="link" class="w-64">
        <UNavigationMenu
          :items="column('Workshops', ['Forms', 'Tables', 'Motion'])"
          orientation="vertical"
          aria-label="Sava Conf, in a column"
          class="w-full"
        />
      </GalleryItem>
      <GalleryItem caption="pill" class="w-64">
        <UNavigationMenu
          :items="column('Talks', ['Design', 'Code', 'Teams'])"
          orientation="vertical"
          variant="pill"
          aria-label="Sava Conf, in a column of pills"
          class="w-full"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="pill">
      <UNavigationMenu :items="site" variant="pill" aria-label="Sava Conf, in pills" />
    </GalleryRow>
  </GallerySection>
</template>
