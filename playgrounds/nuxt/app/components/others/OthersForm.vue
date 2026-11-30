<script setup lang="ts">
const color = ref('#9ccfd8')
const rating = ref(4)
const track = ref('systems')
const tracks = [
  { label: 'Design systems', value: 'systems' },
  { label: 'Forms', value: 'forms' },
  { label: 'Accessibility', value: 'accessibility' },
  { label: 'Tooling', value: 'tooling' },
]

const state = reactive({ name: 'Milica Jovanović', email: 'milica@example.com' })
</script>

<template>
  <OthersSample name="UColorPicker">
    <UColorPicker v-model="color" />
  </OthersSample>

  <OthersSample name="UForm">
    <UForm :state="state" class="flex w-72 flex-col gap-4">
      <UFormField label="Full name" name="name">
        <UInput v-model="state.name" class="w-full" />
      </UFormField>
      <UFormField label="Email address" name="email">
        <UInput v-model="state.email" type="email" class="w-full" />
      </UFormField>
      <UButton type="submit" label="Save" class="self-start" />
    </UForm>
  </OthersSample>

  <OthersSample name="UInputRating">
    <UFormField label="How was the workshop?">
      <UInputRating v-model="rating" />
    </UFormField>
  </OthersSample>

  <OthersSample name="UListbox">
    <UListbox v-model="track" :items="tracks" value-key="value" class="w-56" aria-label="Track" />
  </OthersSample>
</template>
