<script setup lang="ts">
import type { Component } from 'vue'
import { type SectionPage, sections } from '~/sections'

/** The sections of a page, in its order: all of them, or the ones of the ids given. */
const props = defineProps<{ page: SectionPage; only?: string[] }>()

const components = import.meta.glob<Component>('../sections/*.vue', {
  eager: true,
  import: 'default',
})

const shown = computed(() =>
  sections[props.page]
    .filter((section) => !props.only || props.only.includes(section.id))
    .map((section) => {
      const is = components[`../sections/${section.component}.vue`]
      if (!is) throw new Error(`No section component ${section.component}`)
      return { ...section, is }
    }),
)
</script>

<template>
  <component :is="section.is" v-for="section in shown" :key="section.id" v-bind="section.props" />
</template>
