<script setup lang="ts">
import type { AlertProps } from '@nuxt/ui'

/*
 * The kinds of the alert spec, each with every part but its actions, which are buttons, held to
 * the button spec: an icon of its own for each status kind, a title, a description and the close
 * button. The spec's danger kind is Nuxt UI's error color, and the outlined one its neutral
 * outline. The spec names the close button Dismiss, where Nuxt UI names it Close.
 */
const kinds = [
  {
    kind: 'success',
    color: 'success',
    icon: 'i-lucide-circle-check',
    title: 'Your seat is saved',
    description: 'We sent the ticket to milica@example.com.',
  },
  {
    kind: 'info',
    color: 'info',
    icon: 'i-lucide-info',
    title: 'Registration closes on Friday',
    description: 'After April 1 the price goes up to €480.',
  },
  {
    kind: 'warning',
    color: 'warning',
    icon: 'i-lucide-triangle-alert',
    title: 'Two seats left',
    description: 'The workshop on forms is nearly full.',
  },
  {
    kind: 'danger',
    color: 'error',
    icon: 'i-lucide-octagon-alert',
    title: 'The card was declined',
    description: 'Nothing was charged. Try another card.',
  },
  {
    kind: 'neutral',
    color: 'neutral',
    icon: 'i-lucide-calendar',
    title: 'The program is out',
    description: 'Three days, twenty talks and four workshops.',
  },
  {
    kind: 'outline',
    color: 'neutral',
    variant: 'outline',
    icon: 'i-lucide-map-pin',
    title: 'The workshops are in hall B',
    description: 'On the first floor, past the registration desk.',
  },
] as const

// A button takes its name as an attribute, which Nuxt UI's type of the close button leaves out.
const dismiss = { 'aria-label': 'Dismiss' } as AlertProps['close']
</script>

<template>
  <GallerySection
    id="alert"
    title="UAlert"
    lead="The design system's callout as a component: a tint of its status with a bar of its color at its start, an icon of its kind, a title in the mono label face and a sentence under it, or a plain message in the border color's edge. The kinds are the badge's, and soft is the default. Nuxt UI's default color, primary, has no kind of its own and draws as the neutral kind. An alert on a solid fill keeps working, its status color as the text color, as a solid badge's. In forced colors the bar and the edge are borders, and the icon is in the text color."
  >
    <GalleryRow label="kinds">
      <div class="grid w-full gap-3 lg:grid-cols-2">
        <UAlert
          v-for="example in kinds"
          :key="example.kind"
          :data-spec="`alert.${example.kind}.rest`"
          :color="example.color"
          :variant="'variant' in example ? example.variant : undefined"
          :icon="example.icon"
          :title="example.title"
          :description="example.description"
          :close="dismiss"
        />
      </div>
    </GalleryRow>

    <GalleryRow label="actions">
      <div class="grid w-full gap-3 lg:grid-cols-2">
        <UAlert
          color="error"
          icon="i-lucide-octagon-alert"
          title="The payment failed"
          description="Check the card's number and try again."
          :actions="[
            { label: 'Update card' },
            { label: 'Pay later', color: 'neutral', variant: 'ghost' },
          ]"
          :close="dismiss"
        />
        <UAlert
          color="info"
          icon="i-lucide-info"
          title="The export runs at night"
          description="The file is ready by 6 am."
          orientation="horizontal"
          :actions="[{ label: 'See exports', color: 'neutral', variant: 'outline' }]"
        />
      </div>
    </GalleryRow>

    <GalleryRow label="fewer parts">
      <div class="grid w-full gap-3 lg:grid-cols-2">
        <UAlert color="success" description="Your seat in the workshop on forms is saved." />
        <UAlert color="neutral" variant="outline" title="Doors open at 9 am" />
      </div>
    </GalleryRow>

    <GalleryRow label="outside the spec">
      <div class="grid w-full gap-3 lg:grid-cols-2">
        <UAlert
          color="warning"
          variant="solid"
          icon="i-lucide-triangle-alert"
          title="Two seats left"
          description="The workshop on forms is nearly full."
          :close="dismiss"
        />
        <UAlert
          color="error"
          variant="outline"
          icon="i-lucide-octagon-alert"
          title="The card was declined"
          description="Nothing was charged. Try another card."
        />
        <UAlert
          color="success"
          variant="subtle"
          icon="i-lucide-circle-check"
          title="Your seat is saved"
          description="We sent the ticket to nikola@example.com."
        />
      </div>
    </GalleryRow>
  </GallerySection>
</template>
