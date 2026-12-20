<script setup lang="ts">
import type { TimelineItem } from '@nuxt/ui'

const sizes = ['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const
const colors = ['primary', 'success', 'info', 'warning', 'error', 'neutral'] as const

/** A visitor's year at a conference: the first two done, the third under way, two to come. */
const history: TimelineItem[] = [
  { date: 'Mar 3', title: 'Registered', description: 'All three days', icon: 'i-lucide-ticket' },
  { date: 'Mar 4', title: 'Paid', description: '€420.00 by card', icon: 'i-lucide-credit-card' },
  { date: 'May 10', title: 'Checked in', description: 'Belgrade', icon: 'i-lucide-map-pin' },
  { date: 'May 11', title: 'Workshops', description: 'Forms and tables', icon: 'i-lucide-hammer' },
  {
    date: 'May 12',
    title: 'Feedback',
    description: 'Sent the day after',
    icon: 'i-lucide-message-square',
  },
]

/** Three events, without icons and descriptions, for the rows of colors and sizes. */
const short: TimelineItem[] = [{ title: 'Registered' }, { title: 'Paid' }, { title: 'Checked in' }]
</script>

<template>
  <GallerySection
    id="timeline"
    title="UTimeline"
    lead="Events in a column or a row, each an indicator, a date in the secondary text color, a title in the mono label face and a line of words. The indicator is an avatar: neutral at rest, and on the solid of the timeline's color for an event done or under way, which the line before it takes too. In forced colors those indicators are in the selection colors and the line behind is the selection color, the line ahead gray."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="a column, the third under way">
        <UTimeline :items="history" :default-value="2" class="w-72" data-testid="timeline" />
      </GalleryItem>
      <GalleryItem caption="reversed, the third under way">
        <UTimeline :items="history" :default-value="2" reverse class="w-72" />
      </GalleryItem>
      <GalleryItem caption="none under way yet">
        <UTimeline :items="short" :default-value="-1" class="w-72" />
      </GalleryItem>
      <GalleryItem caption="a row">
        <UTimeline
          :items="history.slice(0, 3)"
          :default-value="1"
          orientation="horizontal"
          class="w-[34rem] max-w-full"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="colors" align="start">
      <GalleryItem v-for="color in colors" :key="color" :caption="color">
        <UTimeline :items="short" :default-value="1" :color="color" class="w-48" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes" align="start">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <UTimeline :items="short" :default-value="1" :size="size" class="w-48" />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
