<script setup lang="ts">
/** A drawer from each other side of the screen, and what it holds. */
const sides = [
  {
    direction: 'top',
    label: 'Show the notice',
    icon: 'i-lucide-panel-top-open',
    title: 'Venue change',
    description: 'Day two moves to the Sava Centre, Belgrade.',
  },
  {
    direction: 'right',
    label: 'Show the registration',
    icon: 'i-lucide-panel-right-open',
    title: 'Jelena Petrović',
    description: 'Registered on March 3, 2027.',
  },
  {
    direction: 'left',
    label: 'Show the program',
    icon: 'i-lucide-panel-left-open',
    title: 'Program',
    description: 'Three days in Belgrade, May 10 to 12.',
  },
] as const
</script>

<template>
  <GallerySection
    id="drawer"
    title="UDrawer"
    lead="A window of the overlay along a side of the screen, the modal's window: the surface with the overlay's edge, a border, on the sides that face the page, and the window's radius at its corners there, with no shadow. Its title and description are the modal's, its handle a bar in the edge's color, and the page behind it is dimmed in its own color. It slides in from its side, and fades in where it stands for a reader who asks for less motion. The drawers, held open in place, are on the open page."
  >
    <GalleryRow label="states">
      <GalleryItem caption="with a handle">
        <UDrawer title="Your ticket" description="Sava Conf 2027, Belgrade, May 10 to 12.">
          <UButton
            label="Show the ticket"
            color="neutral"
            variant="outline"
            icon="i-lucide-ticket"
            data-testid="open-drawer"
          />
          <template #body>
            <p class="text-body-sm">All three days, with lunch. Show this ticket at the door.</p>
          </template>
          <template #footer>
            <UButton label="Download" icon="i-lucide-download" />
          </template>
        </UDrawer>
      </GalleryItem>
      <GalleryItem caption="with a close button">
        <UDrawer
          :handle="false"
          close
          title="Your seat"
          description="Hall A, row 4, seat 12, on all three days."
        >
          <UButton
            label="Show the seat"
            color="neutral"
            variant="outline"
            icon="i-lucide-armchair"
          />
          <template #body>
            <p class="text-body-sm">
              The doors open at 9:00. Lunch is served in the hall upstairs.
            </p>
          </template>
        </UDrawer>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="directions">
      <GalleryItem v-for="side in sides" :key="side.direction" :caption="side.direction">
        <UDrawer :direction="side.direction" :title="side.title" :description="side.description">
          <UButton :label="side.label" color="neutral" variant="outline" :icon="side.icon" />
          <template #body>
            <p class="max-w-80 text-body-sm">
              All three days, with lunch. Milica Jovanović speaks on the first day.
            </p>
          </template>
        </UDrawer>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="variants">
      <GalleryItem caption="inset">
        <UDrawer inset title="Your badge" description="Pick it up at the desk in the hall.">
          <UButton
            label="Show the badge"
            color="neutral"
            variant="outline"
            icon="i-lucide-id-card"
          />
          <template #body>
            <p class="text-body-sm">Bring the ID you registered with: Milan Nikolić, Novi Sad.</p>
          </template>
          <template #footer>
            <UButton label="Add to the calendar" icon="i-lucide-calendar-plus" />
          </template>
        </UDrawer>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
