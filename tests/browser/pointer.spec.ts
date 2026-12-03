import { expect, test, type Locator } from '@playwright/test'
import { open, playground, resolveColor } from './pages.ts'

/** The fill and the border of an element, as computed. */
function colors(element: Locator) {
  return element.evaluate((element) => {
    const style = getComputedStyle(element)
    return { fill: style.backgroundColor, border: style.borderTopColor }
  })
}

test('a checkbox card and a radio card or table option raise under the pointer', async ({
  page,
}, testInfo) => {
  test.skip(playground(testInfo) !== 'nuxt', 'The cards are in the gallery')
  await open(page)
  // the design system's color of a hovered item, at half, and the outline of a field
  const raised = {
    fill: await resolveColor(page, 'color-mix(in oklab, var(--ws-color-raised) 50%, transparent)'),
    border: await resolveColor(page, 'var(--ws-color-field-border)'),
  }
  // An option drawn as a card is a label around its control.
  const cards = [
    page.locator('label', {
      has: page.getByRole('checkbox', { name: 'Workshop: accessibility' }),
    }),
    ...(await page
      .locator('label', { has: page.getByRole('radio', { name: 'Bank transfer' }) })
      .all()),
  ]
  expect(cards).toHaveLength(3)
  for (const card of cards) {
    expect(await colors(card)).not.toEqual(raised)
    await card.hover()
    await expect.poll(() => colors(card)).toEqual(raised)
  }
})

test('a loading button keeps its look under the pointer, the look of the kind at rest', async ({
  page,
}, testInfo) => {
  test.skip(playground(testInfo) !== 'nuxt', 'The buttons are in the gallery')
  // no transition: what the pointer changes, it changes at once
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page)
  for (const kind of ['primary', 'secondary', 'ghost', 'danger']) {
    const rest = await colors(page.locator(`[data-spec="button.${kind}.rest"]`).first())
    const loading = page.locator(`[data-spec="button.${kind}.loading"]`)
    await loading.hover()
    expect(await colors(loading), kind).toEqual(rest)
  }
})

test('a checkbox and a radio group take the choice colors from the tier as it changes, with the pointer on a label too', async ({
  page,
}, testInfo) => {
  test.skip(playground(testInfo) !== 'nuxt', 'The examples are in the gallery')
  // no transition: what the pointer changes, it changes at once
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page)
  // colors no token has, on the page's tier
  const tier = {
    '--ws-choice-control-border-rest': 'rgb(1, 2, 3)',
    '--ws-choice-control-border-hover': 'rgb(4, 5, 6)',
    '--ws-choice-indicator-bg-checked': 'rgb(7, 8, 9)',
    '--ws-choice-indicator-bg-indeterminate': 'rgb(10, 11, 12)',
    '--ws-choice-indicator-bg-disabled': 'rgb(13, 14, 15)',
  }
  await page.evaluate((tier) => {
    for (const [name, value] of Object.entries(tier))
      document.documentElement.style.setProperty(name, value)
  }, tier)
  const example = (id: string) => page.locator(`[data-spec="${id}"]`).first()

  // The control and its label take the pointer as one: the edge lightens on either, and in a
  // group only the edge of the option under the pointer.
  const box = example('checkbox.list.rest').locator('[data-slot="base"]')
  await expect(box).toHaveCSS('border-color', tier['--ws-choice-control-border-rest'])
  await example('checkbox.list.rest').locator('[data-slot="label"]').hover()
  await expect(box).toHaveCSS('border-color', tier['--ws-choice-control-border-hover'])
  const group = example('radio-group.list.rest')
  await group.getByText('Bank transfer').hover()
  const circles = group.locator('[data-slot="base"]')
  await expect(circles.nth(1)).toHaveCSS('border-color', tier['--ws-choice-control-border-hover'])
  for (const other of [circles.nth(0), circles.nth(2)])
    await expect(other).toHaveCSS('border-color', tier['--ws-choice-control-border-rest'])

  // the fills, a disabled one too, whether checked or indeterminate
  const fills: [string, string][] = [
    ['checkbox.list.checked', tier['--ws-choice-indicator-bg-checked']],
    ['checkbox.list.indeterminate', tier['--ws-choice-indicator-bg-indeterminate']],
    ['radio-group.list.checked', tier['--ws-choice-indicator-bg-checked']],
    ['radio-group.list.disabled', tier['--ws-choice-indicator-bg-disabled']],
  ]
  for (const [id, fill] of fills)
    await expect(example(id).locator('[data-slot="indicator"]'), id).toHaveCSS(
      'background-color',
      fill,
    )
  const disabled = page.locator('[data-spec="checkbox.list.disabled"] [data-slot="indicator"]')
  await expect(disabled).toHaveCount(2)
  for (const indicator of await disabled.all())
    await expect(indicator).toHaveCSS('background-color', tier['--ws-choice-indicator-bg-disabled'])
})

test("a table's rows take the table colors from the tier as it changes: raised under the pointer, and chosen by their checkbox", async ({
  page,
}, testInfo) => {
  test.skip(playground(testInfo) !== 'nuxt', 'The tables are in the gallery')
  // no transition: what the pointer changes, it changes at once
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page)
  // colors and a padding no token has, on the page's tier
  const tier = {
    '--ws-table-head-bg-rest': 'rgb(1, 2, 3)',
    '--ws-table-row-bg-hover': 'rgb(4, 5, 6)',
    '--ws-table-row-bg-selected': 'rgb(7, 8, 9)',
    '--ws-table-cell-padding-inline': '13px',
  }
  await page.evaluate((tier) => {
    for (const [name, value] of Object.entries(tier))
      document.documentElement.style.setProperty(name, value)
  }, tier)
  const table = page.locator('[data-spec="table.selectable.rest"]')
  await expect(table.locator('th').first()).toHaveCSS(
    'background-color',
    tier['--ws-table-head-bg-rest'],
  )
  await expect(table.locator('td').first()).toHaveCSS('padding-inline-start', '13px')
  const row = table.locator('tbody tr').first()
  await expect(row).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await row.getByText('Lisbon').hover()
  await expect(row).toHaveCSS('background-color', tier['--ws-table-row-bg-hover'])
  // chosen, the row keeps the selection color under the pointer
  await row.getByRole('checkbox').click()
  await row.getByText('Lisbon').hover()
  await expect(row).toHaveCSS('background-color', tier['--ws-table-row-bg-selected'])
})

test("a checkbox's box and a radio's circle lighten with the pointer on them or their label, not on the line about them", async ({
  page,
}, testInfo) => {
  test.skip(playground(testInfo) !== 'nuxt', 'The examples are in the gallery')
  // no transition: what the pointer changes, it changes at once
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page)
  // the design system's edge of a control at rest and under the pointer
  const edge = {
    rest: await resolveColor(page, 'var(--ws-choice-control-border-rest)'),
    hover: await resolveColor(page, 'var(--ws-choice-control-border-hover)'),
  }
  expect(edge.hover).not.toEqual(edge.rest)
  // an option of each in the list: Send me news, and Bank transfer
  const options = [
    page.locator('[data-spec="checkbox.list.rest"]').first(),
    page
      .locator('[data-spec="radio-group.list.rest"]')
      .first()
      .locator('[data-slot="item"]')
      .nth(1),
  ]
  for (const option of options) {
    const control = option.locator('[data-slot="base"]')
    const label = option.locator('[data-slot="label"]')
    const description = option.locator('[data-slot="description"]')
    const pointer: [Locator, string][] = [
      [description, edge.rest],
      [label, edge.hover],
      [description, edge.rest],
      [control, edge.hover],
    ]
    for (const [target, color] of pointer) {
      await target.hover()
      await expect(control).toHaveCSS('border-color', color)
    }
  }
})

test("a select's trigger takes the field's colors from the tier as it changes, under the pointer too", async ({
  page,
}, testInfo) => {
  test.skip(playground(testInfo) !== 'nuxt', 'The selects are in the gallery')
  // no transition: what the pointer changes, it changes at once
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page)
  // colors no token has, on the page's tier
  const tier = {
    '--ws-field-bg-rest': 'rgb(1, 2, 3)',
    '--ws-field-icon-rest': 'rgb(4, 5, 6)',
    '--ws-field-text-disabled': 'rgb(7, 8, 9)',
  }
  await page.evaluate((tier) => {
    for (const [name, value] of Object.entries(tier))
      document.documentElement.style.setProperty(name, value)
  }, tier)
  // a select and a select menu, at rest and under the pointer
  for (const trigger of [
    page.locator('#select').getByRole('combobox').first(),
    page.getByTestId('select-menu'),
  ]) {
    await expect(trigger).toHaveCSS('background-color', tier['--ws-field-bg-rest'])
    await expect(trigger.locator('[data-slot="trailingIcon"]')).toHaveCSS(
      'color',
      tier['--ws-field-icon-rest'],
    )
    await trigger.hover()
    await expect(trigger).toHaveCSS('background-color', tier['--ws-field-bg-rest'])
  }
  await expect(page.locator('#select').getByRole('combobox', { disabled: true })).toHaveCSS(
    'color',
    tier['--ws-field-text-disabled'],
  )
})

test('a click on a number field step button keeps the focus in the field, at a limit too, where it does nothing', async ({
  page,
}, testInfo) => {
  test.skip(playground(testInfo) !== 'nuxt', 'The number fields are in the gallery')
  await open(page)
  const section = page.locator('#input-number')
  const focused = () =>
    page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? '')
  // the click a person makes, at the middle of the button, whatever is under the pointer there
  const press = async (button: Locator) => {
    await button.scrollIntoViewIfNeeded()
    const box = (await button.boundingBox())!
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  }

  const tickets = section.locator('[data-spec="number-field.outline.rest"]').first()
  const ticketsField = tickets.getByRole('spinbutton')
  await press(tickets.getByRole('button', { name: 'Increase Tickets' }))
  await expect(ticketsField).toBeFocused()
  await expect(ticketsField).toHaveValue('3')
  // the arrow keys go on stepping the value
  await page.keyboard.press('ArrowDown')
  await expect(ticketsField).toHaveValue('2')

  // At its minimum the decrement is disabled: a click passes to the field, and steps nothing.
  const nights = section.getByRole('spinbutton', { name: 'Nights' }).first()
  const decrease = section.getByRole('button', { name: 'Decrease Nights' }).first()
  await expect(nights).toHaveValue('1')
  await expect(decrease).toBeDisabled()
  for (const from of ['the field', 'the page']) {
    if (from === 'the field') await nights.focus()
    else await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
    await press(decrease)
    await expect(nights, `a click from ${from}`).toBeFocused()
    await expect(nights).toHaveValue('1')
    expect(await focused()).not.toBe('Decrease Nights')
  }
})

test("a click on a number field beside a step button's fill keeps the focus in the field, at every size", async ({
  page,
}, testInfo) => {
  test.skip(playground(testInfo) !== 'nuxt', 'The number fields are in the gallery')
  await open(page)
  const section = page.locator('#input-number')
  for (const size of ['xs', 'sm', 'md', 'lg', 'xl']) {
    const example = section
      .locator(`[data-spec="number-field.outline.rest${size === 'md' ? '' : `.${size}`}"]`)
      .first()
    const field = example.getByRole('spinbutton')
    await field.scrollIntoViewIfNeeded()
    const edge = (await field.boundingBox())!
    const value = await field.inputValue()
    for (const name of ['Decrease Tickets', 'Increase Tickets']) {
      const fill = (await example.getByRole('button', { name }).boundingBox())!
      // the field's own area around the fill, which is transparent at rest: halfway from the
      // field's outer edge to the fill, across toward the near side and above it
      const across =
        name === 'Decrease Tickets'
          ? (edge.x + fill.x) / 2
          : (fill.x + fill.width + edge.x + edge.width) / 2
      for (const [where, x, y] of [
        ['across', across, fill.y + fill.height / 2],
        ['above', fill.x + fill.width / 2, (edge.y + fill.y) / 2],
      ] as const) {
        await field.focus()
        await page.mouse.click(x, y)
        await expect(field, `${size}, ${where} the fill of ${name}`).toBeFocused()
        await expect(field).toHaveValue(value)
      }
    }
  }
})

test("a number field keeps its hover while the pointer is on a step button, in an error its edge's color", async ({
  page,
}, testInfo) => {
  test.skip(playground(testInfo) !== 'nuxt', 'The number fields are in the gallery')
  await open(page)
  const section = page.locator('#input-number')
  const edge = (field: Locator) => field.evaluate((input) => getComputedStyle(input).borderTopColor)
  for (const [id, token] of [
    ['number-field.outline.rest', 'var(--ws-field-border-hover)'],
    ['number-field.outline.invalid', 'var(--ws-field-border-invalid)'],
  ] as const) {
    const example = section.locator(`[data-spec="${id}"]`).first()
    const field = example.getByRole('spinbutton')
    const color = await resolveColor(page, token)
    await field.hover({ position: { x: 80, y: 8 } })
    await expect.poll(() => edge(field), `${id}, on the value`).toBe(color)
    await example.getByRole('button', { name: 'Increase Tickets' }).hover()
    await expect.poll(() => edge(field), `${id}, on the step button`).toBe(color)
  }
})

for (const colorScheme of ['dark', 'light'] as const) {
  test(`a header's title, the app's name, keeps the text color and no line under the pointer on a page it does not link to, ${colorScheme}`, async ({
    page,
  }, testInfo) => {
    test.skip(playground(testInfo) !== 'nuxt', 'The header is on the page of the others')
    // at once, so that the color read under the pointer is the one it ends at
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await open(page, '/others')
    // the brand of the frame's tab bar, which stays in the text color: the layout's header links
    // its title home, so it is not where you are on this page
    const title = page.locator('a[data-slot=title]', { hasText: 'Sava Conf' })
    await expect(title).toHaveCount(1)
    await expect(title).not.toHaveAttribute('aria-current')
    const text = await resolveColor(page, 'var(--ws-color-text)')
    const look = () =>
      title.evaluate((title) => {
        const style = getComputedStyle(title)
        return { color: style.color, line: style.textDecorationLine }
      })
    expect(await look()).toEqual({ color: text, line: 'none' })
    await title.hover()
    await expect.poll(() => title.evaluate((title) => title.matches(':hover'))).toBe(true)
    expect(await look()).toEqual({ color: text, line: 'none' })
  })
}
