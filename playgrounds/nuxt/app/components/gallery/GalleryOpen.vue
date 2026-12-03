<template>
  <!--
    An open list or window as a picture: a select, a select menu, a modal or a slideover held open
    with :portal="false", so it is drawn here and not in a layer at the end of the page. It takes no
    focus, as the list and the window would, so data-demo="open" draws what the focus would: the
    chosen option highlighted, and a menu's item marked with the class demo-highlighted. main.css
    lays the list and the window out in place. A popover, a tooltip, a
    toast or a dropdown menu held open the same way, with the class gallery-open--modeless, leaves
    the rest of the page as it is.
  -->
  <div class="gallery-open" data-demo="open" inert>
    <slot />
  </div>
</template>
