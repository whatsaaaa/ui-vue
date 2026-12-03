<script setup lang="ts">
const variants = ['outline', 'subtle', 'soft', 'solid'] as const

/** The plans of Sava Conf 2027, as a pricing page lays them side by side. */
const talks = {
  title: 'Talks',
  description: 'The first two days in Belgrade.',
  price: '€280',
  billingCycle: '/person',
  features: ['Twenty talks', 'Lunch on both days', 'The recordings'],
  button: { label: 'Register', color: 'neutral' as const, variant: 'outline' as const },
}

const allDays = {
  title: 'All three days',
  description: 'The talks and a workshop.',
  price: '€420',
  billingCycle: '/person',
  badge: 'Most chosen',
  features: ['Twenty talks', 'One workshop', 'Lunch on all three days', 'The recordings'],
  button: { label: 'Register' },
}

const team = {
  title: 'A team of five',
  description: 'All three days, for five from one company.',
  price: '€2,100',
  discount: '€1,800',
  billingCycle: '/team',
  billingPeriod: 'paid once',
  features: ['Five seats', 'Five workshops', 'An invoice for the company'],
  button: { label: 'Register the team', color: 'neutral' as const, variant: 'outline' as const },
  tagline: 'Save €300',
  terms: 'For teams from one company in Serbia, until April 1.',
}

/** A solid plan is the text color: a button drawn for the page does not read on it. */
const buttonOf = (variant: string) =>
  variant === 'solid' ? { label: 'Register' } : { ...talks.button }
</script>

<template>
  <GallerySection
    id="pricing-plan"
    title="UPricingPlan"
    lead="A plan of a pricing page, on a panel of the system as a card is: the surface in a border of the border color, with no ring and no shadow. Its name is a subsection heading in mono, its price the compact page title, its features the body's small text after a tick in the tip's color, and its badge the tag. A highlighted plan is outlined inside its edge in the interactive color. Solid, Nuxt UI's inverted panel, is outside the system, as the solid card is. In forced colors every panel has an edge."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest">
        <UPricingPlan v-bind="talks" class="w-80 max-w-full" />
      </GalleryItem>
      <GalleryItem caption="highlighted, with a badge">
        <UPricingPlan v-bind="allDays" highlight class="w-80 max-w-full" />
      </GalleryItem>
      <GalleryItem caption="with a discount, a tagline and terms">
        <UPricingPlan v-bind="team" class="w-80 max-w-full" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="variants" align="start">
      <GalleryItem v-for="variant in variants" :key="variant" :caption="variant">
        <UPricingPlan
          v-bind="talks"
          :variant="variant"
          :button="buttonOf(variant)"
          class="w-72 max-w-full"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="horizontal">
      <GalleryItem caption="horizontal" class="w-full">
        <UPricingPlan v-bind="allDays" orientation="horizontal" class="w-full" />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
