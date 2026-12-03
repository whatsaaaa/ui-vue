<script setup lang="ts">
const color = ref('#9ccfd8')
const rating = ref(4)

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
</template>
