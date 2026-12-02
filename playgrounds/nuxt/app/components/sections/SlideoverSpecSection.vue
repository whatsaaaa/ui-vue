<template>
  <GallerySection
    id="slideover"
    title="USlideover"
    lead="The example of the slideover spec: a task open over its dimmed page, along the end of the screen, which is a box around the window here rather than the whole screen."
  >
    <GalleryRow label="open">
      <GalleryOpen data-spec="slideover.window.open" class="w-full">
        <USlideover
          open
          :portal="false"
          :transition="false"
          title="Edit registration"
          description="A registration for the conference in Novi Sad, paid on May 12."
        >
          <template #body>
            <div class="flex flex-col gap-6">
              <UFormField label="Full name">
                <UInput model-value="Jelena Petrović" class="w-full" />
              </UFormField>
              <UFormField label="Email">
                <UInput model-value="jelena@example.com" type="email" class="w-full" />
              </UFormField>
            </div>
          </template>
          <template #footer>
            <UButton color="neutral" variant="outline" label="Cancel" />
            <UButton label="Save" />
          </template>
        </USlideover>
      </GalleryOpen>
    </GalleryRow>
  </GallerySection>
</template>
