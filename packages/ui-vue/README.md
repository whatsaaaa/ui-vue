<img src="https://raw.githubusercontent.com/whatsaaaa/ui-vue/main/.github/assets/readme-header.svg" alt="whatsaaaa" width="100%" />

# @whatsaaaa/ui-vue

[Nuxt UI](https://ui.nuxt.com) themed with the [Whatsaaaa design system](https://github.com/whatsaaaa/design-system), for Vue and Nuxt. Every component of Nuxt UI follows the design system at the level `packages/ui-vue/levels.ts` records for it: level 1 inherits its colors, radius and fonts, level 2 restyles it on the system's tiers, and level 3 holds it to a spec of the system, and a test checks each. Twenty-six core components (button, badge, alert, key cap, input, text area, number field, select and select menu, checkbox, checkbox group, radio group, switch, toggle group, slider, card, modal, slideover, popover, tooltip, dropdown menu, toast, table, tabs, stepper, breadcrumb, accordion) take the system's terminal look through Nuxt UI's central config, in both themes, held to its specs, and forty-three more (pin input, input tags, input menu, input date, input time, file upload, field group, progress bar, banner, separator, skeleton, empty state, drawer, page hero, page header, page section, page call to action, page card, page feature, page links, page anchors, context menu, listbox, command palette, tree, pricing plan, pricing table, blog post, changelog version, auth form, header, container, error page, navigation menu, pagination, link, toggle, avatar, avatar group, chip, user, timeline, calendar) are restyled on its tiers.

## Install

```sh
pnpm add @whatsaaaa/ui-vue '@whatsaaaa/design-system@^1.10.0' '@nuxt/ui@~4.13.0' tailwindcss
```

The versions are the package's peer ranges: a release works with one minor of Nuxt UI, `~4.13.0`, and the design system's range `^1.10.0`, its minors and patches up to the next major. Breaking is a change that needs an app to change: a component dropped below its level, a removed export, a new major of the design system or a new minor of Nuxt UI as the peer, or a higher Node version.

The package brings three things:

- **`theme` and `ui`** from `@whatsaaaa/ui-vue`: Nuxt UI's module options and the components' config.
- **`@whatsaaaa/ui-vue/index.css`**, the app's whole stylesheet, imported alone and first.
- **`colorModeInitScript` and `vueColorModeInitScript`** from `@whatsaaaa/ui-vue/color-mode`: the head script the design system's theme needs next to Nuxt UI's color mode, on Nuxt and on Vue.

The [repository's README](https://github.com/whatsaaaa/ui-vue#use-it) shows the setup on Nuxt and on Vue.

## License

[MIT](https://github.com/whatsaaaa/ui-vue/blob/main/LICENSE). Built on [Nuxt UI](https://ui.nuxt.com) and the [Whatsaaaa design system](https://github.com/whatsaaaa/design-system).
