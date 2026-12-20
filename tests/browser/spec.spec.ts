import { test } from '@playwright/test'
import { expectSpec } from '@whatsaaaa/design-system/testing'
import { open, sections } from './pages.ts'
import { parts } from './parts.ts'

/*
 * The gallery against the design system's component specs: each example of a spec's gallery
 * contract is marked with its id in data-spec, and the helper measures each part of it, by the
 * slot ui-vue's map in parts.ts draws it with, against the spec's tokens, in both themes and in
 * forced colors. A spec a release of the design system changes fails here until the theme
 * follows it.
 */

/**
 * The specs the gallery is held to, and the section of each one's examples, which a test opens
 * alone. An open list or window holds the page it is on, and an open popover adds a stop of the
 * Tab key at each of its ends, so the select's, the select menu's, the dropdown menu's, the
 * modal's, the slideover's and the popover's are in a section of the page of the open ones.
 */
const specs: Record<keyof typeof parts, Parameters<typeof sections>[0]> = {
  accordion: { gallery: ['accordion'] },
  breadcrumb: { gallery: ['breadcrumb'] },
  alert: { gallery: ['alert'] },
  badge: { gallery: ['badge'] },
  button: { gallery: ['button'] },
  card: { gallery: ['card'] },
  kbd: { gallery: ['kbd'] },
  checkbox: { gallery: ['checkbox'] },
  'checkbox-group': { gallery: ['checkbox-group'] },
  input: { gallery: ['input'] },
  'radio-group': { gallery: ['radio-group'] },
  switch: { gallery: ['switch'] },
  'toggle-group': { gallery: ['toggle-group'] },
  slider: { gallery: ['slider'] },
  select: { open: ['select'] },
  'select-menu': { open: ['select-menu'] },
  'dropdown-menu': { open: ['dropdown-menu'] },
  modal: { open: ['modal'] },
  slideover: { open: ['slideover'] },
  popover: { open: ['popover'] },
  tooltip: { gallery: ['tooltip'] },
  toast: { gallery: ['toast'] },
  table: { gallery: ['table'] },
  tabs: { gallery: ['tabs'] },
  stepper: { gallery: ['stepper'] },
  textarea: { gallery: ['textarea'] },
  'number-field': { gallery: ['input-number'] },
}

for (const [name, named] of Object.entries(specs))
  test(`the gallery meets the ${name} spec`, async ({ page }) => {
    await open(page, sections(named))
    await expectSpec(page, name, { parts: parts[name as keyof typeof parts] })
  })
