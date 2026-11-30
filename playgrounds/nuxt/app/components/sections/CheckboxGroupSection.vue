<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const workshops = [
  { label: 'Vue in practice', value: 'vue', description: 'May 12, from 10 am to 2 pm.' },
  { label: 'Accessibility', value: 'a11y', description: 'May 12, from 3 pm to 6 pm.' },
  { label: 'Design tokens', value: 'tokens', description: 'May 13, from 10 am to 1 pm.' },
]
const topics = ['Releases', 'Events', 'Jobs']

// none is checked to begin with, as the content rules of the spec ask
const chosen = ref<string[]>([])
const followed = ref(['Releases', 'Events'])

/** The example of the checkbox group spec a group is, by its id: checkbox-group.list.hover. */
const specOf = (state: string, size = 'md') =>
  ['checkbox-group', 'list', state, ...(size === 'md' ? [] : [size])].join('.')
</script>

<template>
  <GallerySection
    id="checkbox-group"
    title="UCheckboxGroup"
    lead="The radio group's legend, a field label in mono, over the checkbox's boxes: each a twenty pixel box in the smallest radius, filled with the interactive color and ticked when checked. Its options are in Inter."
  >
    <!--
      the examples of a state show the same group, so that only the state tells them apart; the
      pointer and the focus are on one option at a time, so the examples of them have one. Every
      box is a stop of the Tab key, as the spec's are: no arrow keys between them
    -->
    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest">
        <UCheckboxGroup
          v-model="chosen"
          legend="Workshops"
          :items="workshops"
          :roving-focus="false"
          :data-spec="specOf('rest')"
        />
      </GalleryItem>
      <GalleryItem caption="hover">
        <UCheckboxGroup
          legend="Workshops"
          :items="workshops.slice(0, 1)"
          :roving-focus="false"
          data-demo="hover"
          :data-spec="specOf('hover')"
        />
      </GalleryItem>
      <GalleryItem caption="focus">
        <UCheckboxGroup
          legend="Workshops"
          :items="workshops.slice(0, 1)"
          :roving-focus="false"
          data-demo="focus"
          :data-spec="specOf('focus')"
        />
      </GalleryItem>
      <GalleryItem caption="checked">
        <UCheckboxGroup
          :model-value="['vue', 'tokens']"
          legend="Workshops"
          :items="workshops"
          :roving-focus="false"
          :data-spec="specOf('checked')"
        />
      </GalleryItem>
      <GalleryItem caption="disabled">
        <UCheckboxGroup
          :model-value="['a11y']"
          legend="Workshops"
          :items="workshops"
          :roving-focus="false"
          disabled
          :data-spec="specOf('disabled')"
        />
      </GalleryItem>
      <GalleryItem caption="invalid">
        <UFormField
          name="workshops"
          error="Choose at least one workshop."
          :data-spec="specOf('invalid')"
        >
          <UCheckboxGroup
            legend="Workshops"
            :items="workshops.slice(0, 2)"
            :roving-focus="false"
            required
          />
        </UFormField>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="horizontal">
      <UCheckboxGroup
        v-model="followed"
        legend="Topics"
        orientation="horizontal"
        :items="topics"
        :roving-focus="false"
      />
    </GalleryRow>

    <GalleryRow label="sizes" align="start">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <div class="flex flex-col gap-5">
          <UCheckboxGroup
            :size="size"
            :legend="`Topics, ${size}`"
            :items="topics.slice(0, 2)"
            :roving-focus="false"
            :data-spec="specOf('rest', size)"
          />
          <UCheckboxGroup
            :size="size"
            :model-value="['Releases']"
            :legend="`Topics, ${size}`"
            :items="topics.slice(0, 2)"
            :roving-focus="false"
            :data-spec="specOf('checked', size)"
          />
        </div>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
