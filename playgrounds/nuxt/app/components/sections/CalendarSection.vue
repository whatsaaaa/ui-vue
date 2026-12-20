<script setup lang="ts">
import { CalendarDate, type DateValue } from '@internationalized/date'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const colors = ['primary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['solid', 'outline', 'soft', 'subtle'] as const

/**
 * The month of every example, fixed, and well in the past: the gallery is built as a static site
 * on the day it is built, which marks that day, and a screenshot is the same on every day only
 * when no month and no page of years shown holds it.
 */
const MAY = new CalendarDate(2021, 5, 1)

/** The day chosen in the first calendar, which the keys move. */
const day = shallowRef(new CalendarDate(2021, 5, 10))

/** One day chosen in a calendar for each variant and color. */
const chosen = new CalendarDate(2021, 5, 12)

const range = shallowRef({
  start: new CalendarDate(2021, 5, 10),
  end: new CalendarDate(2021, 5, 14),
})

/** No talks on a weekend. */
const weekend = (date: DateValue) => date.toDate('UTC').getUTCDay() % 6 === 0

const YEARS = new CalendarDate(2013, 5, 1)
const year = shallowRef(YEARS)
</script>

<template>
  <GallerySection
    id="calendar"
    title="UCalendar"
    lead="A month's days in a grid, each a small control, under the month and the weekdays in the mono label face. A day under the pointer or the arrow keys is on the raised color; a chosen day is by its variant and color; today is underlined, so that it is not marked by color alone; a day outside the month is in the secondary text color and a day that is disabled is faint and one that is unavailable is faint and struck through. The focus is the system's ring, two pixels, three out from the day. In forced colors a chosen day is in the selection colors."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="a day chosen">
        <UCalendar v-model="day" :default-placeholder="MAY" data-testid="calendar" />
      </GalleryItem>
      <GalleryItem caption="weekends unavailable, a range chosen">
        <UCalendar
          v-model="range"
          range
          :default-placeholder="MAY"
          :is-date-unavailable="weekend"
        />
      </GalleryItem>
      <GalleryItem caption="week numbers, the early days disabled">
        <UCalendar
          :default-value="chosen"
          :default-placeholder="MAY"
          week-numbers
          :min-value="new CalendarDate(2021, 5, 5)"
        />
      </GalleryItem>
      <GalleryItem caption="all disabled">
        <UCalendar :default-value="chosen" :default-placeholder="MAY" disabled />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="years" align="start">
      <GalleryItem caption="a year chosen">
        <UCalendar v-model="year" type="year" :default-placeholder="YEARS" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow
      v-for="variant in variants"
      :key="variant"
      :label="`${variant}, in each color`"
      align="start"
    >
      <GalleryItem v-for="color in colors" :key="color" :caption="color">
        <UCalendar
          :default-value="chosen"
          :default-placeholder="MAY"
          :color="color"
          :variant="variant"
          size="xs"
          :month-controls="false"
          :year-controls="false"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes" align="start">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <UCalendar :default-value="chosen" :default-placeholder="MAY" :size="size" />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
