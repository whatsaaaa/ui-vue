<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <GallerySection
    id="pagination"
    title="UPagination"
    lead="A row of the system's secondary buttons: arrows to the first, the previous, the next and the last page, and a place for each page near the current one. The current page is no primary button: it marks where you are, its edge in brand and twice as wide, its number in the text color, and in forced colors its edge is in the selection color. On a narrow screen the row keeps its arrows and only the current page, and a row without arrows keeps every place, wrapping. An app that names another active color and variant has that button for the current page."
  >
    <GalleryRow label="states">
      <GalleryItem caption="current and rest">
        <UPagination
          aria-label="Pages, current and rest"
          :total="50"
          :default-page="3"
          data-testid="pagination"
        />
      </GalleryItem>
      <GalleryItem caption="hover">
        <GalleryPart part="[data-slot=next]" :attrs="{ 'data-demo': 'hover' }">
          <UPagination aria-label="Pages, under the pointer" :total="50" :default-page="3" />
        </GalleryPart>
      </GalleryItem>
      <GalleryItem caption="focus">
        <GalleryPart part="[data-slot=next]" :attrs="{ 'data-demo': 'focus' }">
          <UPagination aria-label="Pages, with the focus" :total="50" :default-page="3" />
        </GalleryPart>
      </GalleryItem>
      <GalleryItem caption="on the first page">
        <UPagination aria-label="Pages, on the first page" :total="50" :default-page="1" />
      </GalleryItem>
      <GalleryItem caption="disabled">
        <UPagination aria-label="Pages, disabled" :total="50" :default-page="3" disabled />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="sizes">
      <GalleryItem v-for="size in sizes" :key="size" :caption="size">
        <UPagination :aria-label="`Pages, ${size}`" :total="30" :default-page="2" :size="size" />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="with its edges">
      <GalleryItem caption="the first and the last page, past an ellipsis">
        <UPagination
          aria-label="Pages, with the first and the last"
          :total="200"
          :default-page="10"
          show-edges
          :sibling-count="1"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="without its arrows">
      <GalleryItem caption="every place, on a narrow screen too">
        <UPagination
          aria-label="Pages, without arrows"
          :total="200"
          :default-page="10"
          :show-controls="false"
          show-edges
          data-testid="pagination-without-arrows"
        />
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="an app's active color and variant">
      <GalleryItem caption="the current page a primary button">
        <UPagination
          aria-label="Pages, the current one a primary button"
          :total="50"
          :default-page="3"
          active-color="primary"
          active-variant="solid"
          data-testid="pagination-active"
        />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
