<template>
  <!--
    The parts whose fill is the raised color: the neutral tag and an avatar without an image, its
    initials on Nuxt UI's neutral fill, and beside them an avatar with an image, which keeps none.
  -->
  <span class="inline-flex flex-wrap items-center gap-2" data-testid="neutral-parts">
    <UBadge color="neutral" label="Draft" />
    <UAvatar alt="Ana Marković" />
    <UAvatar src="/posts/river.svg" alt="The Sava at dusk" />
  </span>
</template>
