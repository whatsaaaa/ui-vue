<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const replies = ref(false)

/** The example of the switch spec a switch is, by its id: switch.list.hover. */
const specOf = (state: string, size = 'md') =>
  ['switch', 'list', state, ...(size === 'md' ? [] : [size])].join('.')

// The examples of a state show the same setting, so that only the state tells them apart.
const setting = {
  label: 'Email me about replies',
  description: 'We send one email a day at most.',
}
</script>

<template>
  <GallerySection
    id="switch"
    title="USwitch"
    lead="A track as tall as a checkbox's box and twice as long, edged in the field border, its thumb at the start in the edge's color. On, the track fills with the interactive color and the thumb, in the color of a tick, moves to its end. Its label is a setting, in Inter, on the line the track sits on."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest">
        <div :data-spec="specOf('rest')">
          <USwitch v-model="replies" v-bind="setting" />
        </div>
      </GalleryItem>
      <GalleryItem caption="hover">
        <div :data-spec="specOf('hover')" data-demo="hover">
          <USwitch v-bind="setting" />
        </div>
      </GalleryItem>
      <GalleryItem caption="focus">
        <div :data-spec="specOf('focus')" data-demo="focus">
          <USwitch v-bind="setting" />
        </div>
      </GalleryItem>
      <GalleryItem caption="checked">
        <div :data-spec="specOf('checked')">
          <USwitch :model-value="true" v-bind="setting" />
        </div>
      </GalleryItem>
      <GalleryItem caption="disabled">
        <div :data-spec="specOf('disabled')">
          <USwitch v-bind="setting" disabled />
        </div>
      </GalleryItem>
      <GalleryItem caption="disabled, checked">
        <div :data-spec="specOf('disabled')">
          <USwitch :model-value="true" v-bind="setting" disabled />
        </div>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <div class="flex flex-col gap-3">
          <div :data-spec="specOf('rest', size)">
            <USwitch :size="size" label="Dark mode" />
          </div>
          <div :data-spec="specOf('checked', size)">
            <USwitch :size="size" :model-value="true" label="Dark mode" />
          </div>
        </div>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
