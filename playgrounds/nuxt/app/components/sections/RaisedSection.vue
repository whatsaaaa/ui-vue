<script setup lang="ts">
/*
 * Each panel on the raised color holds the neutral parts, and so does each that is not, in the
 * last row: each example says which it is by data-raised, which the browser tests read.
 */
const variants = ['subtle', 'soft'] as const

const post = {
  title: 'The program is out',
  description: 'Three days in Belgrade.',
  date: '2027-02-20',
  badge: 'Draft',
  authors: [{ name: 'Ana Marković', avatar: { alt: 'Ana Marković' } }],
}

const tiers = [
  { id: 'talks', title: 'Talks', price: '€280' },
  {
    id: 'all',
    title: 'All three days',
    price: '€420',
    badge: { label: 'Draft', color: 'neutral' as const },
    highlight: true,
  },
]

const sections = [
  { title: 'The program', features: [{ title: 'Workshops', tiers: { talks: false, all: 1 } }] },
]
</script>

<template>
  <GallerySection
    id="raised"
    title="bg-raised"
    lead="The raised color is the fill of the neutral tag and of an avatar without an image, and of the subtle and soft panels. On a panel of that color, a card's, a page card's, a call to action's, an empty state's, a pricing plan's, a highlighted plan's column, a blog post's, or a neutral alert's or banner's, the tag and the avatar have a thin edge in the border color, inside their size, so that they keep their shape. A tag of another color, an avatar with an image, and either off the raised color stay as they are."
  >
    <GalleryRow label="card" align="start">
      <GalleryItem v-for="variant in variants" :key="variant" :caption="variant" data-raised="on">
        <UCard :variant="variant" class="w-72">
          <GalleryNeutralParts />
        </UCard>
      </GalleryItem>
      <GalleryItem caption="a ghost page card on a soft card" data-raised="on">
        <UCard variant="soft" class="w-72">
          <UPageCard variant="ghost" title="Workshops">
            <template #footer>
              <GalleryNeutralParts />
            </template>
          </UPageCard>
        </UCard>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="page card" align="start">
      <GalleryItem v-for="variant in variants" :key="variant" :caption="variant" data-raised="on">
        <UPageCard :variant="variant" title="Workshops" class="w-72">
          <template #footer>
            <GalleryNeutralParts />
          </template>
        </UPageCard>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="call to action" align="start">
      <GalleryItem v-for="variant in variants" :key="variant" :caption="variant" data-raised="on">
        <UPageCTA :variant="variant" title="Register" class="w-72">
          <template #links>
            <GalleryNeutralParts />
          </template>
        </UPageCTA>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="empty state" align="start">
      <GalleryItem v-for="variant in variants" :key="variant" :caption="variant" data-raised="on">
        <UEmpty :variant="variant" title="No talks yet" class="w-72">
          <template #actions>
            <GalleryNeutralParts />
          </template>
        </UEmpty>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="pricing plan" align="start">
      <GalleryItem
        v-for="variant in variants"
        :key="variant"
        :caption="`${variant}, a neutral badge of its own`"
        data-raised="on"
      >
        <UPricingPlan
          :variant="variant"
          title="Talks"
          price="€280"
          :badge="{ label: 'Draft', color: 'neutral' }"
          class="w-72"
        >
          <template #footer>
            <GalleryNeutralParts />
          </template>
        </UPricingPlan>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="pricing table" align="start">
      <GalleryItem
        caption="a highlighted plan's column, its neutral badge"
        data-raised="on"
        class="w-full"
      >
        <UPricingTable :tiers="tiers" :sections="sections" class="w-full" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="blog post" align="start">
      <GalleryItem
        v-for="variant in variants"
        :key="variant"
        :caption="`${variant}, its badge and its author`"
        data-raised="on"
      >
        <UBlogPost v-bind="post" :variant="variant" class="w-72" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="alert" align="start">
      <GalleryItem
        v-for="variant in variants"
        :key="variant"
        :caption="`neutral, ${variant}, an avatar of its own`"
        data-raised="on"
      >
        <UAlert
          color="neutral"
          :variant="variant"
          title="A seat is held for you"
          :avatar="{ alt: 'Ana Marković' }"
          class="w-72"
        >
          <template #description>
            <GalleryNeutralParts />
          </template>
        </UAlert>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="banner">
      <GalleryItem caption="neutral" data-raised="on" class="w-full">
        <UBanner color="neutral" class="w-full">
          <template #title>
            <GalleryNeutralParts />
          </template>
        </UBanner>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="off the raised color" align="start">
      <GalleryItem caption="an outlined card" data-raised="off">
        <UCard class="w-72">
          <GalleryNeutralParts />
        </UCard>
      </GalleryItem>
      <GalleryItem caption="an outlined card on a soft card" data-raised="off">
        <UCard variant="soft" class="w-72">
          <UCard>
            <GalleryNeutralParts />
          </UCard>
        </UCard>
      </GalleryItem>
      <GalleryItem caption="an info alert, an avatar of its own" data-raised="off">
        <UAlert
          color="info"
          title="A seat is held for you"
          :avatar="{ alt: 'Ana Marković' }"
          class="w-72"
        >
          <template #description>
            <GalleryNeutralParts />
          </template>
        </UAlert>
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
