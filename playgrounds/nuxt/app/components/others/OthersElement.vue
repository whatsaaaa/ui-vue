<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'

const day = shallowRef(new CalendarDate(2027, 5, 10))

const seats = [
  { label: 'Paid', value: 24, color: 'success' },
  { label: 'Held', value: 6, color: 'warning' },
  { label: 'Free', value: 10, color: 'neutral' },
]

const reminders = ref(true)
</script>

<template>
  <OthersSample name="UAvatar">
    <UAvatar alt="Milica Jovanović" size="sm" />
    <UAvatar alt="Nikola Petrović" />
    <UAvatar alt="Jelena Marković" size="lg" />
    <UAvatar icon="i-lucide-user" size="xl" />
  </OthersSample>

  <OthersSample name="UAvatarGroup">
    <UAvatarGroup :max="3">
      <UAvatar alt="Milica Jovanović" />
      <UAvatar alt="Nikola Petrović" />
      <UAvatar alt="Jelena Marković" />
      <UAvatar alt="Stefan Ilić" />
      <UAvatar alt="Ana Đorđević" />
    </UAvatarGroup>
  </OthersSample>

  <OthersSample name="UCalendar">
    <UCalendar v-model="day" />
  </OthersSample>

  <OthersSample name="UChip">
    <UChip text="3" size="3xl">
      <UButton icon="i-lucide-bell" color="neutral" variant="outline" aria-label="Notifications" />
    </UChip>
    <UChip color="success" inset>
      <UAvatar alt="Milica Jovanović" />
    </UChip>
  </OthersSample>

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

  <OthersSample name="UToggle">
    <UToggle v-model="reminders" label="Reminders" icon="i-lucide-bell" />
    <UToggle :default-value="false" label="Newsletter" icon="i-lucide-mail" />
    <UToggle :default-value="true" icon="i-lucide-star" aria-label="Favorite, on" />
    <UToggle :default-value="false" icon="i-lucide-star" aria-label="Favorite, off" />
  </OthersSample>
</template>
