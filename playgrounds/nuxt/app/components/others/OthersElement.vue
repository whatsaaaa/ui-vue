<script setup lang="ts">
const seats = [
  { label: 'Paid', value: 24, color: 'success' },
  { label: 'Held', value: 6, color: 'warning' },
  { label: 'Free', value: 10, color: 'neutral' },
]
</script>

<template>
  <OthersSample name="UCollapsible">
    <UCollapsible :default-open="true" class="w-64">
      <UButton
        label="What is included"
        color="neutral"
        variant="outline"
        trailing-icon="i-lucide-chevron-down"
        block
      />
      <template #content>
        <p class="pt-2 text-body-sm">Lunch on all three days, and the recordings afterwards.</p>
      </template>
    </UCollapsible>
  </OthersSample>

  <OthersSample name="UIcon">
    <UIcon name="i-lucide-ticket" class="size-icon" />
    <UIcon name="i-lucide-map-pin" class="size-icon-lg" />
    <UIcon name="i-lucide-calendar" class="size-8 text-text-secondary" />
  </OthersSample>

  <OthersSample name="UProgressGroup">
    <UProgressGroup :items="seats" :max="40" class="w-64" aria-label="Seats" />
  </OthersSample>
</template>
