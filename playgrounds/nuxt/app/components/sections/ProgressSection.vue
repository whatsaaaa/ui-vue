<script setup lang="ts">
// Nuxt UI's seven: the system has five, and 2xs draws as xs and 2xl as xl
const sizes = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const
const colors = ['primary', 'success', 'info', 'warning', 'error', 'neutral'] as const

const steps = ['Sent', 'Paid', 'Confirmed', 'Checked in']

// The bar's name, on the element with the role progressbar: Nuxt UI puts an aria-label on the
// root around it, which has no role, and Reka UI names the bar by its percent, and an
// indeterminate one not at all. The percent is the bar's value already, in aria-valuenow.
const named = (name: string) => () => name
</script>

<template>
  <GallerySection
    id="progress"
    title="UProgress"
    lead="How much of a task is done: the range's track in the border color, which a slider shares, and the fill up to the value in the interactive color, as tall as the track at each size and round at its ends. In the light theme the system gives every status the text color, so the colors other than primary draw alike there, where the dark theme tells them apart: a status is given in text too, as each color's name is here. The system has five sizes, so Nuxt UI's 2xs draws as xs and its 2xl as xl. The figure over the bar and the names of its steps are labels in the mono face. In forced colors the track is the page color with an edge in the text color, and the fill the selection color. With less motion asked for, the fill moves to a new value at once, and an indeterminate one fades in place."
  >
    <GalleryRow label="states">
      <GalleryItem caption="value">
        <UProgress :model-value="60" :get-value-label="named('Seats taken')" class="w-64" />
      </GalleryItem>
      <GalleryItem caption="status">
        <UProgress :model-value="60" status :get-value-label="named('Seats taken')" class="w-64" />
      </GalleryItem>
      <GalleryItem caption="steps">
        <!-- the value read as the step's name, not its number -->
        <UProgress
          :model-value="2"
          :max="steps"
          :get-value-label="named('Registration')"
          :get-value-text="
            (value: number | null | undefined) => (value == null ? undefined : steps[value])
          "
          class="w-64"
        />
      </GalleryItem>
      <GalleryItem caption="indeterminate">
        <UProgress
          :model-value="null"
          :get-value-label="named('Loading the program')"
          class="w-64"
        />
      </GalleryItem>
      <GalleryItem caption="complete">
        <UProgress :model-value="100" status :get-value-label="named('Seats taken')" class="w-64" />
      </GalleryItem>
      <GalleryItem caption="inverted">
        <UProgress
          :model-value="60"
          status
          inverted
          :get-value-label="named('Seats left')"
          class="w-64"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="colors">
      <GalleryItem v-for="color in colors" :key="color" :caption="color">
        <UProgress
          :model-value="60"
          :color="color"
          :get-value-label="named('Seats taken')"
          class="w-40"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes">
      <GalleryItem v-for="size in sizes" :key="size" :caption="`size ${size}`">
        <UProgress
          :model-value="60"
          :size="size"
          status
          :get-value-label="named('Seats taken')"
          class="w-40"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="vertical">
      <GalleryItem v-for="size in sizes" :key="size" :caption="`size ${size}`">
        <UProgress
          :model-value="60"
          :size="size"
          orientation="vertical"
          status
          :get-value-label="named('Seats taken')"
          class="h-32"
        />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
