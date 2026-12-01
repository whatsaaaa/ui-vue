<script setup lang="ts">
import type { StepperItem } from '@nuxt/ui'

const titles = ['Contact', 'Tickets', 'Review']

/*
 * The examples of a state show the same steps, so that only the state tells them apart, and the
 * spec's helper measures the first step: the current example makes it the current one, the done
 * example makes it done and the second current, and the others have no step current yet, as
 * Nuxt UI draws a stepper whose default value is before its first step.
 */
const BEFORE = -1

/** The steps of an example, the one with the focus marked, as one step of a row has it. */
const steps = (focused = false): StepperItem[] =>
  titles.map((title, index) => ({
    title,
    ...(focused && index === 0 ? { ui: { trigger: 'demo-focus' } } : {}),
  }))

/** The example of the stepper spec a stepper is, by its id: stepper.row.done. */
const specOf = (state: string) => ['stepper', 'row', state].join('.')

// The live stepper: a done step says so in its name, in text hidden on screen after its title.
const step = ref(1)

// Steps with an icon in place of the number and a description, outside the spec.
const withIcons: StepperItem[] = [
  { title: 'About you', description: 'Name and email', icon: 'i-lucide-user' },
  { title: 'Your visit', description: 'Days and meals', icon: 'i-lucide-calendar' },
  { title: 'Review', description: 'Check and send', icon: 'i-lucide-list-checks' },
]
</script>

<template>
  <GallerySection
    id="stepper"
    title="UStepper"
    lead="The steps of a form of several pages, in a row that wraps: each a number in a circle before its title in the mono label face, with no line between them. The current step is on the brand fill with a semibold title, as the system marks where you are, and a done step shows a tick. In forced colors the current step's circle is in the selection colors."
  >
    <GalleryRow label="row">
      <UStepper
        v-model="step"
        :items="titles.map((title) => ({ title }))"
        aria-label="Registration steps"
      >
        <template #title="{ item }">
          {{ item.title
          }}<span v-if="titles.indexOf(item.title!) < step" class="sr-only">, done</span>
        </template>
      </UStepper>
    </GalleryRow>

    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest">
        <UStepper
          :data-spec="specOf('rest')"
          :items="steps()"
          :default-value="BEFORE"
          aria-label="Registration steps"
        />
      </GalleryItem>
      <GalleryItem caption="hover">
        <UStepper
          :data-spec="specOf('hover')"
          data-demo="hover"
          :items="steps()"
          :default-value="BEFORE"
          aria-label="Registration steps"
        />
      </GalleryItem>
      <GalleryItem caption="focus">
        <UStepper
          :data-spec="specOf('focus')"
          :items="steps(true)"
          :default-value="BEFORE"
          aria-label="Registration steps"
        />
      </GalleryItem>
      <GalleryItem caption="current">
        <UStepper
          :data-spec="specOf('current')"
          :items="steps()"
          :default-value="0"
          aria-label="Registration steps"
        />
      </GalleryItem>
      <GalleryItem caption="done">
        <UStepper
          :data-spec="specOf('done')"
          :items="steps()"
          :default-value="1"
          aria-label="Registration steps"
        >
          <template #title="{ item }">
            {{ item.title }}<span v-if="item.title === titles[0]" class="sr-only">, done</span>
          </template>
        </UStepper>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="outside the spec">
      <UStepper :items="withIcons" :default-value="1" aria-label="Registration steps">
        <template #title="{ item }">
          {{ item.title
          }}<span v-if="item.title === withIcons[0]!.title" class="sr-only">, done</span>
        </template>
      </UStepper>
    </GalleryRow>
  </GallerySection>
</template>
