<template>
  <GallerySection
    id="link"
    title="ULink"
    lead="A link in the interactive color, underlined as the system's links are: the line a pixel thick, twice as thick under the pointer, with the system's focus ring. It takes the type of the text it is in. The link to the page it is on is in the text color over a line of the brand color, twice as thick, as the system marks where you are; in forced colors its line takes the selection color. A disabled link is faint, with no line."
  >
    <GalleryRow label="states">
      <GalleryItem caption="rest">
        <ULink to="#link" :active="false" class="text-body">See the program</ULink>
      </GalleryItem>
      <GalleryItem caption="hover">
        <ULink to="#link" :active="false" data-demo="hover" class="text-body">
          See the program
        </ULink>
      </GalleryItem>
      <GalleryItem caption="focus">
        <ULink to="#link" :active="false" data-demo="focus" class="text-body">
          See the program
        </ULink>
      </GalleryItem>
      <GalleryItem caption="current">
        <ULink to="#link" active class="text-body">See the program</ULink>
      </GalleryItem>
      <GalleryItem caption="disabled">
        <ULink disabled class="text-body">See the program</ULink>
      </GalleryItem>
    </GalleryRow>

    <GalleryRow label="in a sentence">
      <p class="max-w-(--ws-size-content) text-body">
        Sava Conf takes place in Novi Sad on May 10.
        <ULink to="#link" :active="false" data-testid="link">Read the program</ULink>
        before you choose your workshops, or
        <ULink to="https://example.com" target="_blank">find a room near the venue</ULink>.
      </p>
    </GalleryRow>
  </GallerySection>
</template>
