<script setup lang="ts">
const sections = [
  { id: 'select', label: 'USelect' },
  { id: 'select-menu', label: 'USelectMenu' },
  { id: 'input-menu', label: 'UInputMenu' },
  { id: 'modal', label: 'UModal' },
  { id: 'drawer', label: 'UDrawer' },
  { id: 'context-menu', label: 'UContextMenu' },
  { id: 'slideover', label: 'USlideover' },
  { id: 'popover', label: 'UPopover' },
  { id: 'dropdown-menu', label: 'UDropdownMenu' },
]
</script>

<template>
  <GalleryFrame
    title="Lists and windows, open"
    lead="The examples of the select, select menu, modal, slideover, popover and dropdown menu specs, the input menu's list, the drawers and the context menu's lists, with the lists, the windows, the popover and the menus held open in place. An open list or window holds the page as it does in an app: it hides the rest from assistive technology and locks the page's scroll and pointer. So they have a page of their own, where each open one is a picture that takes no focus."
  >
    <div class="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
      <nav aria-labelledby="contents-title" class="min-w-0">
        <h2 id="contents-title" class="ws-prompt">ls components</h2>
        <ul class="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-label">
          <li v-for="section in sections" :key="section.id">
            <a :href="`#${section.id}`">{{ section.label }}</a>
          </li>
        </ul>
      </nav>
      <GalleryColorMode />
    </div>

    <SectionsSelectSpecSection component="select" />
    <SectionsSelectSpecSection component="select-menu" />
    <SectionsInputMenuOpenSection />
    <SectionsModalSpecSection />
    <SectionsDrawerOpenSection />
    <SectionsContextMenuOpenSection />
    <SectionsSlideoverSpecSection />
    <SectionsPopoverSpecSection />
    <SectionsDropdownMenuSpecSection />
  </GalleryFrame>
</template>
