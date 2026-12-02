<script setup lang="ts">
const actions = [
  [{ label: 'Profile', icon: 'i-lucide-user', kbds: ['meta', 'p'] }],
  [
    { label: 'Settings', icon: 'i-lucide-settings' },
    { label: 'Show the sidebar', type: 'checkbox' as const, checked: true },
  ],
  [{ label: 'Delete registration', icon: 'i-lucide-trash', color: 'error' as const }],
]
</script>

<template>
  <OthersSample name="UContextMenu">
    <UContextMenu :items="actions">
      <div
        class="flex h-24 w-72 items-center justify-center rounded-lg border-thin border-dashed border-field-border text-body-sm text-text-secondary"
        data-testid="open-UContextMenu"
      >
        Right-click here
      </div>
    </UContextMenu>
  </OthersSample>

  <OthersSample name="UDropdownMenu">
    <OthersOpen class="h-64 w-56">
      <UDropdownMenu :items="actions" :open="true" :portal="false" :modal="false">
        <UButton
          label="Account"
          color="neutral"
          variant="outline"
          trailing-icon="i-lucide-chevron-down"
        />
      </UDropdownMenu>
    </OthersOpen>
  </OthersSample>
</template>
