<script setup lang="ts">
const name = ref('Jelena Petrović')
const email = ref('jelena@example.com')
</script>

<template>
  <GallerySection
    id="slideover"
    title="USlideover"
    lead="The modal's window along a side of the screen, for a longer task or the whole of one item: the surface in the overlay's edge with the window's corners, a margin in from the screen's edges, its header a bar on the page color. The page behind it is dimmed in its own color. It slides in from its side, or only fades for a reader who asks for less motion. Its spec's example, open in place, is on the open page."
  >
    <GalleryRow label="opening">
      <GalleryItem caption="a longer task">
        <USlideover
          title="Edit registration"
          description="A registration for the conference in Novi Sad, paid on May 12."
        >
          <UButton
            color="neutral"
            variant="outline"
            icon="i-lucide-pencil"
            label="Edit all fields"
          />
          <template #body>
            <div class="flex flex-col gap-6">
              <UFormField label="Full name">
                <UInput v-model="name" class="w-full" />
              </UFormField>
              <UFormField label="Email">
                <UInput v-model="email" type="email" class="w-full" />
              </UFormField>
              <UCheckbox label="I need accommodation" />
            </div>
          </template>
          <template #footer="{ close }">
            <UButton color="neutral" variant="outline" label="Cancel" @click="close" />
            <UButton label="Save" @click="close" />
          </template>
        </USlideover>
      </GalleryItem>
      <GalleryItem caption="one item, from the start">
        <USlideover
          side="left"
          title="Jelena Petrović"
          description="Registered for all three days in Novi Sad."
        >
          <UButton
            color="neutral"
            variant="outline"
            icon="i-lucide-user"
            label="Show registration"
          />
          <template #body>
            <dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-body-sm">
              <dt class="text-text-secondary">Days</dt>
              <dd>All three, with lunch</dd>
              <dt class="text-text-secondary">Paid</dt>
              <dd>€420.00 by card, on May 12</dd>
              <dt class="text-text-secondary">Workshop</dt>
              <dd>Forms that work</dd>
            </dl>
          </template>
        </USlideover>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
