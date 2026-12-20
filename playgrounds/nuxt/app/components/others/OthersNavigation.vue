<script setup lang="ts">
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
  <OthersSample name="UFooterColumns">
    <UFooterColumns :columns="columns" class="w-full max-w-md" />
  </OthersSample>
</template>
