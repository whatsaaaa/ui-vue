<script setup lang="ts">
import type { ToastProps } from '@nuxt/ui'

/*
 * The kinds of the toast spec, each with every part but its actions, which are buttons, held to
 * the button spec: an icon, a title, a description and the close button. Each passes the icon the
 * spec names for its kind, as the parity test reads an icon the app passes: a status kind draws
 * the same one of its own without it, as the row of the icon of its kind shows. The spec's danger
 * kind is Nuxt UI's error color. The spec names the close button Dismiss, where Nuxt UI names it
 * Close.
 */
const kinds = [
  {
    kind: 'success',
    color: 'success',
    icon: 'i-lucide-circle-check',
    title: 'Registration saved',
    description: 'Marko Jovanović is registered for Novi Sad.',
  },
  {
    kind: 'info',
    color: 'info',
    icon: 'i-lucide-info',
    title: 'The export is ready',
    description: 'All 214 registrations are in the file.',
  },
  {
    kind: 'warning',
    color: 'warning',
    icon: 'i-lucide-triangle-alert',
    title: 'Your session ends soon',
    description: 'Save the registration in the next five minutes.',
  },
  {
    kind: 'danger',
    color: 'error',
    icon: 'i-lucide-octagon-alert',
    title: 'Payment failed',
    description: 'The card was declined. Nothing was charged.',
  },
  {
    kind: 'neutral',
    color: 'neutral',
    icon: 'i-lucide-link',
    title: 'Link copied',
    description: 'Anyone with the link can see the program.',
  },
] as const

/** Toasts passed no icon: each status kind draws the one of its kind, and neutral none. */
const ownIcons = [
  { color: 'success', title: 'Registration saved' },
  { color: 'info', title: 'The export is ready' },
  { color: 'warning', title: 'Your session ends soon' },
  { color: 'error', title: 'Payment failed' },
  { color: 'neutral', title: 'Link copied' },
] as const

// A button takes its name as an attribute, which Nuxt UI's type of the close button leaves out.
const dismiss = { 'aria-label': 'Dismiss' } as ToastProps['close']
</script>

<template>
  <GallerySection
    id="toast"
    title="UToast"
    lead="An alert on a panel of the overlay: the surface in the overlay's edge on every side, with a bar of its status color at its start inside the edge, an icon of its kind and a title in the color of its status, and a sentence under it. A status kind draws the icon of its kind from the design system unless it is passed an icon of its own. The kinds are the alert's, but the outline: Nuxt UI's default color, primary, draws as the neutral kind. Here the toasts stand in place; in an app they stack at the edge of the screen and go by themselves. In forced colors the bar goes, and each kind keeps its icon and the title that says it."
  >
    <GalleryRow label="kinds">
      <!--
        a toaster of its own, held in place, so that each toast is drawn here and stays, as a
        picture that takes no focus
      -->
      <GalleryOpen class="gallery-open--modeless w-full">
        <UToaster :portal="false" class="gallery-toasts">
          <UToast
            v-for="example in kinds"
            :key="example.kind"
            :data-spec="`toast.${example.kind}.open`"
            :color="example.color"
            :icon="example.icon"
            :title="example.title"
            :description="example.description"
            :close="dismiss"
            :duration="0"
            :open="true"
          />
        </UToaster>
      </GalleryOpen>
    </GalleryRow>

    <GalleryRow label="the icon of its kind">
      <GalleryOpen class="gallery-open--modeless w-full">
        <UToaster :portal="false" class="gallery-toasts">
          <UToast
            v-for="example in ownIcons"
            :key="example.color"
            :data-own-icon="example.color"
            :color="example.color"
            :title="example.title"
            :duration="0"
            :open="true"
            :close="dismiss"
          />
        </UToaster>
      </GalleryOpen>
    </GalleryRow>

    <GalleryRow label="actions">
      <GalleryOpen class="gallery-open--modeless w-full">
        <UToaster :portal="false" class="gallery-toasts">
          <UToast
            color="success"
            icon="i-lucide-circle-check"
            title="Registration deleted"
            description="Ana Nikolić's registration for Novi Sad is gone."
            :actions="[{ label: 'Undo', color: 'neutral', variant: 'outline' }]"
            :close="dismiss"
            :duration="0"
            :open="true"
          />
          <UToast
            icon="i-lucide-download"
            title="The export is ready"
            orientation="horizontal"
            :actions="[{ label: 'Download', color: 'neutral', variant: 'outline' }]"
            :close="dismiss"
            :duration="0"
            :open="true"
          />
        </UToaster>
      </GalleryOpen>
    </GalleryRow>
  </GallerySection>
</template>
