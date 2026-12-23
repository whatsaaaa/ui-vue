<script setup lang="ts">
defineProps<{ caption: string }>()
</script>

<template>
  <!-- An example, named under it. -->
  <!-- an example fixed at a width, w-72, is held to the column's width on a narrow screen -->
  <figure class="m-0 flex min-w-0 flex-col items-start gap-2 *:not-[figcaption]:max-w-full">
    <slot />
    <figcaption class="font-mono text-caption text-text-secondary">{{ caption }}</figcaption>
  </figure>
</template>
