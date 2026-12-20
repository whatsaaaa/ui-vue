<script setup lang="ts">
import type { AccordionItem } from '@nuxt/ui'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const items: AccordionItem[] = [
  {
    label: 'What do I need to bring?',
    icon: 'i-lucide-backpack',
    content: 'A laptop and its charger.',
    value: 'bring',
  },
  {
    label: 'Can I cancel?',
    icon: 'i-lucide-calendar-x',
    content: 'Up to a week before the first day.',
    value: 'cancel',
  },
  {
    label: 'Is lunch included?',
    icon: 'i-lucide-utensils',
    content: 'On all three days.',
    value: 'lunch',
  },
]

/** The example of the accordion spec a list is, by its id: accordion.plain.rest.xs. */
const specOf = (state: string, size = 'md') =>
  ['accordion', 'plain', state, ...(size === 'md' ? [] : [size])].join('.')

/*
 * The spec's helper measures the first item: an example's open item is its first, its disabled
 * item is its first, and the focus is on the first trigger alone, as Nuxt UI passes a trigger no
 * attribute, only classes.
 */
const focused: AccordionItem[] = [
  { ...items[0]!, ui: { trigger: 'demo-focus' } },
  ...items.slice(1),
]
const disabled: AccordionItem[] = [{ ...items[0]!, disabled: true }, ...items.slice(1)]
</script>

<template>
  <GallerySection
    id="accordion"
    title="UAccordion"
    lead="Sections of one page stacked under their titles, each opened and closed in place: a row of mono labels as tall as a control, a line under each item that is a real border, and the open item's text under its title. The sizes are the control's, set with data-size on the accordion."
  >
    <GalleryRow label="list">
      <UAccordion :items="items" default-value="bring" class="w-full max-w-md" />
    </GalleryRow>

    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest">
        <UAccordion :data-spec="specOf('rest')" :items="items" class="w-72" />
      </GalleryItem>
      <GalleryItem caption="hover">
        <UAccordion :data-spec="specOf('hover')" data-demo="hover" :items="items" class="w-72" />
      </GalleryItem>
      <GalleryItem caption="focus">
        <UAccordion :data-spec="specOf('focus')" :items="focused" class="w-72" />
      </GalleryItem>
      <GalleryItem caption="open">
        <UAccordion :data-spec="specOf('open')" :items="items" default-value="bring" class="w-72" />
      </GalleryItem>
      <GalleryItem caption="disabled">
        <UAccordion :data-spec="specOf('disabled')" :items="disabled" class="w-72" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes" align="start">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <UAccordion
          :data-spec="size === 'md' ? undefined : specOf('rest', size)"
          :data-size="size"
          :items="items"
          class="w-72"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="open at each size" align="start">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <UAccordion
          :data-spec="size === 'md' ? undefined : specOf('open', size)"
          :data-size="size"
          :items="items"
          default-value="bring"
          class="w-72"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="several open" align="start">
      <GalleryItem caption="type multiple">
        <UAccordion
          :items="items"
          type="multiple"
          :default-value="['bring', 'lunch']"
          class="w-72"
        />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
