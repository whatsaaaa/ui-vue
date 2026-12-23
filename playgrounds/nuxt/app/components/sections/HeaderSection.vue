<template>
  <GallerySection
    id="header"
    title="UHeader"
    lead="An app's header, restyled lightly: a bar on the page color with a border under it, where Nuxt UI blurs the page through it, and its title the brand of the frame's tab bar, a label in mono. The frame's tab bar stays the system's shell. Below 64rem its links are in a menu that a button at its side opens."
  >
    <GalleryRow label="states">
      <GalleryItem caption="rest" class="w-full">
        <!-- a box for the screen, to which the header sticks -->
        <OthersScreen>
          <UHeader title="Sava Conf" to="#header" data-testid="header">
            <div class="flex gap-(--ws-space-4)">
              <UButton label="Program" color="neutral" variant="ghost" to="#header" />
              <UButton label="Speakers" color="neutral" variant="ghost" to="#header" />
            </div>
            <template #right>
              <UButton label="Register" />
            </template>
            <template #body>
              <div class="flex flex-col gap-(--ws-space-8)">
                <UButton label="Program" color="neutral" variant="ghost" to="#header" />
                <UButton label="Speakers" color="neutral" variant="ghost" to="#header" />
              </div>
            </template>
          </UHeader>
          <p class="px-(--ws-space-32) py-(--ws-space-24) text-body-sm">
            The page, under the header.
          </p>
        </OthersScreen>
      </GalleryItem>
      <GalleryItem caption="title, focus" class="w-full">
        <OthersScreen>
          <GalleryPart part="[data-slot=title]" :attrs="{ 'data-demo': 'focus' }">
            <UHeader title="Sava Conf" to="#header" :toggle="false">
              <template #right>
                <UButton label="Register" />
              </template>
            </UHeader>
          </GalleryPart>
          <!-- the header's own border is the only line between it and the box's edge -->
          <p class="px-(--ws-space-32) py-(--ws-space-24) text-body-sm">
            The page, under the header.
          </p>
        </OthersScreen>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
