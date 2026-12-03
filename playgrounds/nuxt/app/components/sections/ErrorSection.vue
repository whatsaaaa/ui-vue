<template>
  <GallerySection
    id="error"
    title="UError"
    lead="An error page: its status code a label in mono, what went wrong the page title's style, the sentence under it the lead, and a way back, the package's button. Its icon is the system's larger icon size."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="not found" class="w-full lg:w-[calc(50%-var(--spacing)*3)]">
        <!--
          as tall as what it holds, where a page's error fills the screen under the header, and
          not the page's main landmark, which the gallery has
        -->
        <UError
          as="div"
          class="min-h-0 w-full py-(--ws-space-40)"
          :error="{
            statusCode: 404,
            statusMessage: 'Page not found',
            message: 'The talk you are looking for has moved.',
          }"
          redirect="/"
        />
      </GalleryItem>
      <GalleryItem caption="server error" class="w-full lg:w-[calc(50%-var(--spacing)*3)]">
        <UError
          as="div"
          class="min-h-0 w-full py-(--ws-space-40)"
          :error="{
            statusCode: 500,
            statusMessage: 'Something went wrong',
            message: 'The registrations could not be loaded. Try again in a minute.',
          }"
          redirect="/"
        />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
