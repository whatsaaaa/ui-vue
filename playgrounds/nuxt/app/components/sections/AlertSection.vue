<script setup lang="ts">
import type { AlertProps } from '@nuxt/ui'

/*
 * The kinds of the alert spec, each with every part but its actions, which are buttons, held to
 * the button spec: an icon, a title, a description and the close button. Each passes the icon the
 * spec names for its kind, as the parity test reads an icon the app passes: a status kind draws
 * the same one of its own without it, as the row of the icon of its kind shows. The spec's danger
 * kind is Nuxt UI's error color, and the outlined one its neutral outline. The spec names the
 * close button Dismiss, where Nuxt UI names it Close.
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

/** Alerts passed no icon: each status kind draws the one of its kind, and neutral none. */
const ownIcons = [
  { color: 'success', title: 'Your seat is saved' },
  { color: 'info', title: 'Registration closes on Friday' },
  { color: 'warning', title: 'Two seats left' },
  { color: 'error', title: 'The card was declined' },
  { color: 'neutral', title: 'The program is out' },
] as const

// A button takes its name as an attribute, which Nuxt UI's type of the close button leaves out.
const dismiss = { 'aria-label': 'Dismiss' } as AlertProps['close']
</script>

<template>
  <GallerySection
    id="alert"
    title="UAlert"
    lead="The design system's callout as a component: a tint of its status with a bar of its color at its start, an icon of its kind, a title in the mono label face and a sentence under it, or a plain message in the border color's edge. The kinds are the badge's, and soft is the default. A status kind draws the icon of its kind from the design system unless it is passed an icon or an avatar of its own. Nuxt UI's default color, primary, has no kind of its own and draws as the neutral kind. An alert on a solid fill keeps working, its status color as the text color, as a solid badge's. In forced colors the bar and the edge are borders, and the icon is in the text color."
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

    <GalleryRow label="the icon of its kind">
      <div class="grid w-full gap-3 lg:grid-cols-2">
        <UAlert
          v-for="example in ownIcons"
          :key="example.color"
          :data-own-icon="example.color"
          :color="example.color"
          :title="example.title"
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
          data-own-icon="solid"
          color="warning"
          variant="solid"
          title="Two seats left"
          description="The workshop on forms is nearly full."
          :close="dismiss"
        />
        <UAlert
          data-own-icon="outline"
          color="error"
          variant="outline"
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
        <UAlert
          data-own-icon="avatar"
          color="success"
          :avatar="{ alt: 'Milica Petrović' }"
          title="Milica Petrović is registered"
          description="She has a seat in the workshop on forms."
        />
        <UAlert
          data-own-icon="leading"
          color="info"
          title="The program is in your inbox"
          description="Nikola Jovanović sent it to milica@example.com."
        >
          <template #leading="{ ui }">
            <UIcon data-leading name="i-lucide-mail" :class="ui.icon()" />
          </template>
        </UAlert>
      </div>
    </GalleryRow>
  </GallerySection>
</template>
