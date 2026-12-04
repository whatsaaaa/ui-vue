<script setup lang="ts">
/*
 * Each fill of the raised color holds the neutral parts, and so does each of another color inside a
 * raised panel: each example says which it is by data-raised, which the browser tests read. An
 * example whose parts lie on fills that change with their state says so: a pill's tabs, of which
 * the current one is raised, and a timeline, whose indicators of the steps done and under way are
 * in its color.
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

const speaker = { alt: 'Ana Marković' }

const toggles = [
  { value: 'ana', label: 'Ana', avatar: speaker },
  { value: 'milan', label: 'Milan', avatar: { alt: 'Milan Petrović' } },
]

const tabs = [
  { label: 'Ana', avatar: speaker },
  { label: 'Milan', avatar: { alt: 'Milan Petrović' } },
]

const steps = [
  { title: 'Registered', icon: 'i-lucide-check' },
  { title: 'Paid', icon: 'i-lucide-credit-card' },
  { title: 'Attended', icon: 'i-lucide-ticket' },
]

/**
 * A file that is not an image, which the file upload draws as an icon in an avatar. The page makes
 * it once it runs, as the file upload's section does: the file upload shows a file from a URL of
 * the browser's own, which a file made in the server's render would not have.
 */
const program = shallowRef<File[]>([])
onMounted(() => {
  program.value = [new File(['Talks and workshops'], 'program.txt', { type: 'text/plain' })]
})
</script>

<template>
  <GallerySection
    id="raised"
    title="bg-raised"
    lead="The raised color is the fill of the neutral tag and of an avatar without an image, and of many a panel and control. On a fill of that color, a subtle or soft panel, a neutral alert or banner, a highlighted plan's column, a neutral soft or subtle button, a neutral tag, a soft or subtle field, the current pill tab, the item under the pointer, the tag and the avatar have a thin edge in the border color, inside their size, so that they keep their shape. On any other fill, even inside a raised panel, they have none, and neither has a tag of another color or an avatar with an image."
  >
    <GalleryRow label="card" align="start">
      <GalleryItem v-for="variant in variants" :key="variant" :caption="variant" data-raised="on">
        <UCard :variant="variant" class="w-72">
          <GalleryNeutralParts />
        </UCard>
      </GalleryItem>
      <GalleryItem caption="a naked empty state on a soft card, its avatar" data-raised="on">
        <UCard variant="soft" class="w-72">
          <UEmpty variant="naked" icon="i-lucide-inbox" title="No talks yet" />
        </UCard>
      </GalleryItem>
      <GalleryItem caption="an outlined button at rest on a soft card" data-raised="on">
        <UCard variant="soft" class="w-72">
          <UButton color="neutral" variant="outline" :avatar="speaker" label="Ana" />
        </UCard>
      </GalleryItem>
      <GalleryItem caption="a soft input on a soft card" data-raised="on">
        <UCard variant="soft" class="w-72">
          <UInput variant="soft" :avatar="speaker" model-value="Ana Marković" class="w-full" />
        </UCard>
      </GalleryItem>
      <GalleryItem caption="a ghost tag field on a soft card" data-raised="on">
        <UCard variant="soft" class="w-72">
          <UInputTags variant="ghost" :model-value="['Draft']" aria-label="Labels" class="w-full" />
        </UCard>
      </GalleryItem>
      <GalleryItem caption="a ghost input menu of several values on a soft card" data-raised="on">
        <UCard variant="soft" class="w-72">
          <UInputMenu
            variant="ghost"
            multiple
            :items="['Draft', 'Release']"
            :model-value="['Draft']"
            aria-label="Labels"
            class="w-full"
          />
        </UCard>
      </GalleryItem>
      <GalleryItem caption="a solid toggle group at rest on a soft card" data-raised="on">
        <UCard variant="soft" class="w-72">
          <UToggleGroup color="neutral" variant="solid" :items="toggles" aria-label="Speakers" />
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

    <GalleryRow label="control" align="start">
      <GalleryItem
        v-for="variant in variants"
        :key="variant"
        :caption="`a neutral ${variant} button`"
        data-raised="on"
      >
        <UButton color="neutral" :variant="variant" :avatar="speaker" label="Ana" />
      </GalleryItem>
      <GalleryItem caption="a soft input" data-raised="on">
        <UInput variant="soft" :avatar="speaker" model-value="Ana Marković" class="w-56" />
      </GalleryItem>
      <GalleryItem caption="a subtle input" data-raised="on">
        <UInput variant="subtle" :avatar="speaker" model-value="Ana Marković" class="w-56" />
      </GalleryItem>
      <GalleryItem caption="a subtle select menu" data-raised="on">
        <USelectMenu
          variant="subtle"
          :avatar="speaker"
          :items="['Ana Marković']"
          model-value="Ana Marković"
          aria-label="Speaker"
          class="w-56"
        />
      </GalleryItem>
      <GalleryItem caption="a neutral tag's avatar" data-raised="on">
        <UBadge color="neutral" size="lg" :avatar="speaker" label="Ana Marković" />
      </GalleryItem>
      <GalleryItem caption="pill tabs, the current one" data-raised="state">
        <UTabs color="neutral" variant="pill" :items="tabs" :content="false" class="w-56" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="timeline" align="start">
      <GalleryItem
        caption="on a soft card, the steps done and under way in its color"
        data-raised="state"
      >
        <UCard variant="soft" class="w-72">
          <UTimeline :items="steps" :default-value="1" />
        </UCard>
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
      <GalleryItem caption="an outlined input on a soft card" data-raised="off">
        <UCard variant="soft" class="w-72">
          <UInput :avatar="speaker" model-value="Ana Marković" class="w-full" />
        </UCard>
      </GalleryItem>
      <GalleryItem caption="a ghost input at rest" data-raised="off">
        <UInput variant="ghost" :avatar="speaker" model-value="Ana Marković" class="w-56" />
      </GalleryItem>
      <GalleryItem caption="a soft toggle group at rest" data-raised="off">
        <UToggleGroup color="neutral" variant="soft" :items="toggles" aria-label="Speakers" />
      </GalleryItem>
      <GalleryItem caption="a ghost tag field at rest" data-raised="off">
        <UInputTags variant="ghost" :model-value="['Draft']" aria-label="Labels" class="w-56" />
      </GalleryItem>
      <GalleryItem caption="a soft tag field, its tags on the field's color" data-raised="off">
        <UInputTags variant="soft" :model-value="['Draft']" aria-label="Labels" class="w-56" />
      </GalleryItem>
      <GalleryItem caption="an outlined select menu on a soft card" data-raised="off">
        <UCard variant="soft" class="w-72">
          <USelectMenu
            :avatar="speaker"
            :items="['Ana Marković']"
            model-value="Ana Marković"
            aria-label="Speaker"
            class="w-full"
          />
        </UCard>
      </GalleryItem>
      <GalleryItem caption="a solid button on a soft card" data-raised="off">
        <UCard variant="soft" class="w-72">
          <UButton color="neutral" :avatar="speaker" label="Ana" />
        </UCard>
      </GalleryItem>
      <GalleryItem caption="a file upload on a soft card, a file of text in it" data-raised="off">
        <UCard variant="soft" class="w-72">
          <UFileUpload :model-value="program" multiple label="The program" class="w-full" />
        </UCard>
      </GalleryItem>
      <GalleryItem caption="a soft page card with a spotlight" data-raised="off">
        <UPageCard variant="soft" spotlight title="Workshops" class="w-72">
          <template #footer>
            <GalleryNeutralParts />
          </template>
        </UPageCard>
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
