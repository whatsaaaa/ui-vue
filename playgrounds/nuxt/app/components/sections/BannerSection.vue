<script setup lang="ts">
const colors = [
  {
    color: 'primary',
    icon: 'i-lucide-megaphone',
    title: 'Registration for Sava Conf 2027 is open.',
  },
  {
    color: 'success',
    icon: 'i-lucide-circle-check',
    title: 'Your seat at Sava Conf 2027 is booked.',
  },
  { color: 'info', icon: 'i-lucide-info', title: 'The program for Novi Sad is out on May 3.' },
  {
    color: 'warning',
    icon: 'i-lucide-triangle-alert',
    title: 'Early registration ends on April 1.',
  },
  { color: 'error', icon: 'i-lucide-octagon-alert', title: 'The payment for your seat failed.' },
  { color: 'neutral', icon: 'i-lucide-megaphone', title: 'The venue moves to Belgrade this year.' },
] as const

/** A solid and an outline button, Nuxt UI's neutral ones, as a banner's actions. */
const actions = [{ label: 'Register' }, { label: 'Details', variant: 'outline' as const }]
</script>

<template>
  <GallerySection
    id="banner"
    title="UBanner"
    lead="A message across the top of the page, on the status group the alert and the callout read: the tint of its kind, and its title and icon in the color of the kind's text, a label in mono. Error is the danger kind, and primary, for which the status group has no kind, the neutral one. Its buttons are Nuxt UI's neutral ones, which read on every tint, the outline one in the text color. In forced colors it has an edge in the text color, so it stays apart from the page. A banner that is a link underlines its title under the pointer."
  >
    <GalleryRow label="states">
      <GalleryItem caption="rest" class="w-full">
        <UBanner icon="i-lucide-megaphone" title="Registration for Sava Conf 2027 is open." />
      </GalleryItem>
      <GalleryItem caption="actions and close" class="w-full">
        <UBanner
          icon="i-lucide-megaphone"
          title="Registration for Sava Conf 2027 is open."
          :actions="actions"
          close
        />
      </GalleryItem>
      <GalleryItem caption="link" class="w-full">
        <UBanner
          icon="i-lucide-megaphone"
          title="Registration for Sava Conf 2027 is open."
          to="#banner"
        />
      </GalleryItem>
      <GalleryItem caption="link, hover" class="w-full">
        <!-- the pointer over the banner: its root, which is not the link -->
        <GalleryPart part="[data-slot=root]" :attrs="{ 'data-demo': 'hover' }">
          <UBanner
            icon="i-lucide-megaphone"
            title="Registration for Sava Conf 2027 is open."
            to="#banner"
          />
        </GalleryPart>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="colors">
      <GalleryItem v-for="item in colors" :key="item.color" :caption="item.color" class="w-full">
        <UBanner
          :color="item.color"
          :icon="item.icon"
          :title="item.title"
          :actions="actions"
          close
        />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
