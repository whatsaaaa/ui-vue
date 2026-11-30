import { join } from 'node:path'
import { expect, test, type Locator } from '@playwright/test'
import { createTV } from 'tailwind-variants'
import { ui } from '../../packages/ui-vue/src/index.ts'
import { open, playground } from './pages.ts'

/*
 * What a control draws of the props a UFormField gives it, where its spec has no error and no
 * required mark: the switch. A UFormField with an error passes the switch in it the color error
 * and highlight, as Nuxt UI's useFormField does, and required is the switch's own prop. The
 * gallery's switches have neither, so each takes the classes Nuxt UI gives a switch with them,
 * from Nuxt UI's theme with the package's merged onto it as Nuxt UI merges them, and is drawn as
 * it was without them.
 *
 * Nuxt UI's theme of the switch is the one `nuxt prepare` writes for the gallery, which pnpm
 * install runs.
 */

const NUXT_UI_SWITCH = join(import.meta.dirname, '../../playgrounds/nuxt/.nuxt/ui/switch.ts')

/** The classes of each part of a switch with the props given, as Nuxt UI merges the themes. */
async function switchClasses(props: object): Promise<Record<string, string>> {
  const { default: nuxtUi } = (await import(NUXT_UI_SWITCH)) as { default: object }
  const tv = createTV(ui.tv)
  const component = tv({ extend: tv(nuxtUi as never), ...ui.switch } as never) as unknown as (
    props: object,
  ) => Record<string, () => string>
  return Object.fromEntries(
    Object.entries(component(props)).map(([slot, classes]) => [slot, classes()]),
  )
}

/** What a switch draws: its track's edge and color, its fill, its thumb and its label's mark. */
function drawn(root: Locator) {
  return root.evaluate((root) => {
    const track = root.querySelector('[data-slot=base]')!
    const fill = getComputedStyle(track, '::before')
    return {
      edge: getComputedStyle(track).borderTopColor,
      track: getComputedStyle(track).backgroundColor,
      fill: fill.content === 'none' ? 'none' : fill.backgroundColor,
      thumb: getComputedStyle(root.querySelector('[data-slot=thumb]')!).backgroundColor,
      mark: getComputedStyle(root.querySelector('[data-slot=label]')!, '::after').content,
    }
  })
}

// colors read at once, not on their way
test.use({ reducedMotion: 'reduce' })

test('a switch draws no required mark, and no error in a form field with one', async ({
  page,
}, testInfo) => {
  test.skip(playground(testInfo) !== 'nuxt', 'The switches are in the gallery')
  await open(page)
  // off and on, and disabled, at md
  const switches = await page
    .locator(
      '#switch :is([data-spec="switch.list.rest"], [data-spec="switch.list.checked"], [data-spec="switch.list.disabled"]) [data-slot=root]',
    )
    .all()
  expect(switches.length).toBeGreaterThanOrEqual(4)
  for (const root of switches) {
    const track = root.getByRole('switch')
    const disabled = await track.isDisabled()
    const on = (await track.getAttribute('aria-checked')) === 'true'
    const label = `${on ? 'on' : 'off'}${disabled ? ', disabled' : ''}`
    const before = await drawn(root)
    // the props Nuxt UI passes the switch's theme, in a form field with an error, and required
    const classes = await switchClasses({
      size: 'md',
      color: 'error',
      highlight: true,
      required: true,
      loading: false,
      disabled,
    })
    await root.evaluate((root, classes) => {
      for (const part of [root, ...root.querySelectorAll('[data-slot]')]) {
        const slot = part.getAttribute('data-slot')!
        if (slot in classes) part.setAttribute('class', classes[slot]!)
      }
    }, classes)
    expect.soft(await drawn(root), label).toEqual(before)
  }
})
