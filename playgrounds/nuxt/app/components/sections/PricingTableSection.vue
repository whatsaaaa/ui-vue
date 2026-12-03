<script setup lang="ts">
const tiers = [
  {
    id: 'talks',
    title: 'Talks',
    description: 'The first two days.',
    price: '€280',
    billingCycle: '/person',
    button: { label: 'Register', color: 'neutral' as const, variant: 'outline' as const },
  },
  {
    id: 'all',
    title: 'All three days',
    description: 'The talks and a workshop.',
    price: '€420',
    billingCycle: '/person',
    badge: 'Most chosen',
    highlight: true,
    button: { label: 'Register' },
  },
  {
    id: 'team',
    title: 'A team of five',
    description: 'All three days, for five.',
    price: '€2,100',
    discount: '€1,800',
    billingCycle: '/team',
    button: { label: 'Register', color: 'neutral' as const, variant: 'outline' as const },
  },
]

const sections = [
  {
    title: 'The program',
    features: [
      { title: 'Talks', tiers: { talks: 20, all: 20, team: 20 } },
      { title: 'Workshops', tiers: { talks: false, all: 1, team: 5 } },
      { title: 'The recordings', tiers: { talks: true, all: true, team: true } },
    ],
  },
  {
    title: 'In Belgrade',
    features: [
      { title: 'Lunch', tiers: { talks: 'Two days', all: 'Three days', team: 'Three days' } },
      { title: 'A boat on the Sava', tiers: { talks: false, all: true, team: true } },
    ],
  },
]
</script>

<template>
  <GallerySection
    id="pricing-table"
    title="UPricingTable"
    lead="The plans side by side over what each holds. What it draws as a table reads the table tier: a cell's padding and its small body text, a section's title in the head's overline and the lines between the rows, borders of the border color. A plan at the head of its column is the pricing plan's, and a highlighted one's column is on the raised color in a border. A feature a plan holds is a tick in the tip's color, and one it does not a dash. Below 48rem it is a list of panels."
  >
    <GalleryRow label="states">
      <GalleryItem caption="rest, the middle plan highlighted" class="w-full">
        <UPricingTable :tiers="tiers" :sections="sections" class="w-full" />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
