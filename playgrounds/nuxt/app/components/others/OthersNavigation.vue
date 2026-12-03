<script setup lang="ts">
const crumbs = [
  { label: 'Home', icon: 'i-lucide-house', to: '#navigation' },
  { label: 'Workshops', to: '#navigation' },
  { label: 'Forms that check themselves' },
]

const columns = [
  {
    label: 'Conference',
    children: [
      { label: 'Program', to: '#navigation' },
      { label: 'Speakers', to: '#navigation' },
      { label: 'Venue', to: '#navigation' },
    ],
  },
  {
    label: 'Help',
    children: [
      { label: 'Questions', to: '#navigation' },
      { label: 'Code of conduct', to: '#navigation' },
    ],
  },
]
</script>

<template>
  <OthersSample name="UBreadcrumb">
    <UBreadcrumb :items="crumbs" />
  </OthersSample>

  <OthersSample name="UFooterColumns">
    <UFooterColumns :columns="columns" class="w-full max-w-md" />
  </OthersSample>
</template>
