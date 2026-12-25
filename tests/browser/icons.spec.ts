import { expect, test, type Locator, type Page } from '@playwright/test'
import { loadSpec } from '@whatsaaaa/design-system/testing'
import { open, sections } from './pages.ts'

/*
 * The icons the theme draws itself, as masks of the design system's icons, where Nuxt UI draws
 * none: the icon of each status kind of an alert or a toast that the app passes none, a field's
 * error icon and a done step's tick. Each is the icon its spec names, one of Lucide's, which the
 * system draws under that name or one of its own. The parity test measures the size and the color
 * of an icon, and leaves what it draws to the implementation.
 */

/**
 * The system's mask of each icon a spec names here. The callouts' note and warning are Lucide's
 * info and triangle-alert, as the design system's css/icons.css says.
 */
const SYSTEM_ICONS: Record<string, string> = {
  'circle-check': '--ws-icon-circle-check',
  info: '--ws-icon-note',
  'triangle-alert': '--ws-icon-warning',
  'octagon-alert': '--ws-icon-octagon-alert',
  check: '--ws-icon-check',
}

/** The spec's kind of each of Nuxt UI's status colors: its error is the spec's danger. */
const KINDS = { success: 'success', info: 'info', warning: 'warning', error: 'danger' } as const

/** The mask the system's icon of a spec's name draws, as the page computes it. */
function systemMask(page: Page, icon: string | undefined): Promise<string> {
  const variable = icon && SYSTEM_ICONS[icon]
  if (!variable) throw new Error(`the system draws no icon named ${icon}`)
  return page.evaluate((variable) => {
    const probe = document.createElement('div')
    probe.style.maskImage = `var(${variable})`
    document.body.append(probe)
    const mask = getComputedStyle(probe).maskImage
    probe.remove()
    // a variable the page does not declare would leave the probe's mask as none
    return mask === 'none' ? `${variable} is not declared` : mask
  }, variable)
}

/**
 * The icon an alert or a toast draws: the one its theme draws of its own, after its content, or
 * else the one the app passed. Where it is, how large and in what color, and where its title
 * starts, from the alert's edge.
 */
function drawnIcon(message: Locator) {
  return message.evaluate((root) => {
    const own = getComputedStyle(root, '::after')
    const passed = root.querySelector('[data-slot=icon]')
    const style = own.content === 'none' ? passed && getComputedStyle(passed) : own
    const title = root.querySelector('[data-slot=title]')!
    return {
      own: own.content !== 'none',
      mask: own.content === 'none' ? 'none' : own.maskImage,
      icon: style && {
        width: style.width,
        height: style.height,
        marginTop: style.marginTop,
        color: own.content === 'none' ? style.color : style.backgroundColor,
      },
      titleColor: getComputedStyle(title).color,
      titleStart: title.getBoundingClientRect().left - root.getBoundingClientRect().left,
      contentStart:
        parseFloat(getComputedStyle(root).borderInlineStartWidth) +
        parseFloat(getComputedStyle(root).paddingInlineStart),
    }
  })
}

for (const [component, state] of [
  ['alert', 'rest'],
  ['toast', 'open'],
] as const) {
  // The task's goal: draw the alert's status icons from the system where the spec names them,
  // and the toast's, as it takes the alert's theme.
  test(`a status ${component} passed no icon draws the one its spec names for its kind, from the system, where and as one it is passed`, async ({
    page,
  }) => {
    await open(page, sections({ gallery: [component] }))
    const spec = loadSpec(component)
    for (const [color, kind] of Object.entries(KINDS)) {
      const own = await drawnIcon(page.locator(`#${component} [data-own-icon="${color}"]`))
      const passed = await drawnIcon(page.locator(`[data-spec="${component}.${kind}.${state}"]`))
      expect(passed.own, `${kind}: the example passed the spec's icon draws none of its own`).toBe(
        false,
      )
      expect(own.own, `${kind}: draws an icon of its own`).toBe(true)
      expect(own.mask, `${kind}: the spec's ${spec.icons?.[kind]}`).toBe(
        await systemMask(page, spec.icons?.[kind]),
      )
      expect(own.icon, `${kind}: as the icon the example is passed`).toEqual(passed.icon)
      expect(own.titleStart, `${kind}: the title after it`).toBe(passed.titleStart)
    }
    // no status, no icon: the title at the start of the content
    const neutral = await drawnIcon(page.locator(`#${component} [data-own-icon="neutral"]`))
    expect(neutral.own).toBe(false)
    expect(neutral.icon).toBeNull()
    expect(neutral.titleStart).toBe(neutral.contentStart)
  })
}

test("an alert's icon of its own is in its title's color, on a solid fill and in an outline too", async ({
  page,
}) => {
  await open(page, sections({ gallery: ['alert'] }))
  const spec = loadSpec('alert')
  for (const [example, kind] of [
    ['solid', 'warning'],
    ['outline', 'danger'],
  ] as const) {
    const own = await drawnIcon(page.locator(`#alert [data-own-icon="${example}"]`))
    expect(own.own, example).toBe(true)
    expect(own.mask, example).toBe(await systemMask(page, spec.icons?.[kind]))
    expect(own.icon?.color, example).toBe(own.titleColor)
  }
})

test('an alert or a toast passed an icon, an avatar or a leading slot draws that alone', async ({
  page,
}) => {
  await open(page, sections({ gallery: ['alert', 'toast'] }))
  const passed = page.locator(
    '[data-spec^="alert."], [data-spec^="toast."], #alert [data-own-icon="avatar"], #alert [data-own-icon="leading"]',
  )
  // the six alerts and the five toasts of the specs' kinds, the alert with an avatar and the one
  // with a leading slot
  await expect(passed).toHaveCount(13)
  const drawn = await passed.evaluateAll((messages) =>
    messages.map((root) => ({
      example: root.getAttribute('data-spec') ?? root.getAttribute('data-own-icon'),
      own: getComputedStyle(root, '::after').content !== 'none',
      passed: !!root.querySelector(
        ':scope > [data-slot=icon], :scope > [data-slot=avatar], :scope > [data-leading]',
      ),
    })),
  )
  for (const { example, own, passed } of drawn)
    expect({ example, own, passed }).toEqual({ example, own: false, passed: true })
})

// The task's goal: the error icon and the tick are Lucide's octagon-alert and check, from the
// system, where its specs name them.
test("a field's error icon and a done step's tick are the system's icons their specs name", async ({
  page,
}) => {
  const fields = {
    input: 'input',
    textarea: 'textarea',
    'number-field': 'input-number',
    checkbox: 'checkbox',
    'checkbox-group': 'checkbox-group',
    'radio-group': 'radio-group',
  }
  await open(page, sections({ gallery: [...Object.values(fields), 'stepper'] }))
  for (const [name, section] of Object.entries(fields)) {
    const masks = await page
      .locator(`#${section} [data-slot=error]`)
      .evaluateAll((errors) => errors.map((error) => getComputedStyle(error, '::before').maskImage))
    expect(masks.length, `${name}: an example with an error`).toBeGreaterThan(0)
    const expected = await systemMask(page, loadSpec(name).icons?.error)
    for (const mask of masks) expect(mask, name).toBe(expected)
  }
  const ticks = await page
    .locator('#stepper [data-state=completed] [data-slot=indicator]')
    .evaluateAll((circles) =>
      circles.map((circle) => getComputedStyle(circle, '::before').maskImage),
    )
  expect(ticks.length, 'a done step').toBeGreaterThan(0)
  const tick = await systemMask(page, loadSpec('stepper').icons?.done)
  for (const mask of ticks) expect(mask, 'stepper').toBe(tick)
})
