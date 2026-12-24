import { expect, test, type Locator, type Page } from '@playwright/test'
import { open, playground, resolveColor, sections } from './pages.ts'

/** The length a CSS value resolves to, in pixels. */
function resolveLength(page: Page, value: string) {
  return page.evaluate((value) => {
    const probe = document.createElement('div')
    probe.style.width = value
    document.body.append(probe)
    const width = probe.getBoundingClientRect().width
    probe.remove()
    return width
  }, value)
}

/**
 * The contrast of an element's text against what is behind it, by WCAG's formula: the colors are
 * drawn on a canvas to have them in sRGB, whatever space the stylesheet gives them in. What is
 * behind it is every fill from the page down to the element's own, painted one over the other as
 * the browser does, so that a fill that lets the one under it through, as a ghost button's under
 * the pointer, is read over that one.
 */
function contrastOf(page: Page, selector: string) {
  return page.locator(selector).evaluateAll((elements) => {
    const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
    const rgb = (colors: string[]) => {
      canvas.clearRect(0, 0, 1, 1)
      for (const color of colors) {
        canvas.fillStyle = color
        canvas.fillRect(0, 0, 1, 1)
      }
      // Array.from, not the pixels' own map: theirs is a Uint8ClampedArray, which rounds what map
      // returns to a whole number, so a channel divided by 255 would be 0 or 1
      return Array.from(
        canvas.getImageData(0, 0, 1, 1).data.slice(0, 3),
        (channel) => channel / 255,
      )
    }
    const luminance = (colors: string[]) => {
      const [r, g, b] = rgb(colors).map((c) =>
        c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
      )
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
    }
    return elements.map((element) => {
      const fills: string[] = []
      for (let under: Element | null = element; under; under = under.parentElement)
        fills.unshift(getComputedStyle(under).backgroundColor)
      const [lighter, darker] = [
        luminance([getComputedStyle(element).color]),
        luminance(fills),
      ].sort((a, b) => b - a)
      return (lighter! + 0.05) / (darker! + 0.05)
    })
  })
}

/** A field of the gallery, by its help or its error: the form field around it. */
function example(page: Page, section: string, text: string) {
  return page
    .locator(`${section} [data-slot="root"]`)
    .filter({ has: page.getByText(text, { exact: true }) })
}

/**
 * Where a field lays out its value and its icons, in pixels in from its outer edges, to the
 * hundredth: the value from each side, past the edge and the padding, and each icon's near and far
 * side from its own side of the field. And the edge's width. An input's icons sit beside it, as
 * a field of tags' do, a select's inside it.
 */
function layoutOf(field: Locator) {
  return field.evaluate((field) => {
    const round = (pixels: number) => Math.round(pixels * 100) / 100
    const box = field.getBoundingClientRect()
    const style = getComputedStyle(field)
    const around = field.parentElement!
    const icon = (slot: string, side: 'leading' | 'trailing') => {
      const icon = around.querySelector(`[data-slot="${slot}"]`)?.getBoundingClientRect()
      if (!icon) return undefined
      return side === 'leading'
        ? { start: round(icon.left - box.left), end: round(icon.right - box.left) }
        : { start: round(box.right - icon.right), end: round(box.right - icon.left) }
    }
    return {
      edge: parseFloat(style.borderTopWidth),
      value: {
        start: round(parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft)),
        end: round(parseFloat(style.borderRightWidth) + parseFloat(style.paddingRight)),
      },
      leadingIcon: icon('leadingIcon', 'leading'),
      trailingIcon: icon('trailingIcon', 'trailing'),
    }
  })
}

test("a field's icons start where a field's value does, the control's gap from its own value", async ({
  page,
}) => {
  await open(
    page,
    sections({
      gallery: ['input', 'select', 'input-tags', 'input-date', 'input-time', 'input-menu'],
    }),
  )
  for (const size of ['xs', 'sm', 'md', 'lg', 'xl']) {
    const gap = await resolveLength(page, `var(--ws-control-gap-${size})`)
    // a text field with an icon on each side and a select with its chevron and no icon before;
    // and the fields that draw their icons inside their edge: a field of tags, a date and a time
    // field with an icon before, and an input menu of several values with its chevron
    const input = await layoutOf(example(page, '#input', `size ${size}`).getByRole('textbox'))
    const select = await layoutOf(example(page, '#select', `size ${size}`).getByRole('combobox'))
    const leading = {
      tags: await layoutOf(
        example(page, '#input-tags', `size ${size}`).locator('[data-slot="root"]'),
      ),
      date: await layoutOf(example(page, '#input-date', `size ${size}`).getByRole('group')),
      time: await layoutOf(example(page, '#input-time', `size ${size}`).getByRole('group')),
    }
    const menu = await layoutOf(
      example(page, '#input-menu', `size ${size}, several values`).locator('[data-slot="base"]'),
    )
    expect(input.value.start - input.leadingIcon!.end, size).toBe(gap)
    expect(input.value.end - input.trailingIcon!.end, size).toBe(gap)
    expect(select.value.end - select.trailingIcon!.end, size).toBe(gap)
    for (const [field, { value, leadingIcon }] of Object.entries(leading))
      expect(value.start - leadingIcon!.end, `${field}, ${size}`).toBe(gap)
    expect(menu.value.end - menu.trailingIcon!.end, `menu, ${size}`).toBe(gap)
    expect(
      [
        input.leadingIcon!.start,
        input.trailingIcon!.start,
        select.trailingIcon!.start,
        ...Object.values(leading).map(({ leadingIcon }) => leadingIcon!.start),
        menu.trailingIcon!.start,
      ],
      size,
    ).toEqual(Array.from({ length: 7 }, () => select.value.start))
  }
})

test("a field's value and its icons stay where they are when its edge widens in an error", async ({
  page,
}) => {
  await open(page, sections({ gallery: ['input', 'select', 'input-date'] }))
  const edges = [
    await resolveLength(page, 'var(--ws-control-border-width-rest)'),
    await resolveLength(page, 'var(--ws-control-border-width-invalid)'),
  ]
  for (const [section, role, rest, invalid] of [
    [
      '#input',
      'textbox',
      'As on your ID.',
      'Enter an email address with a domain, such as maya@example.com.',
    ],
    [
      '#select',
      'combobox',
      'Where the conference takes place.',
      'Choose the day you are registering for.',
    ],
    // a field that draws its icon inside its edge
    ['#input-date', 'group', 'As on your ticket.', 'Choose a day of the conference.'],
  ] as const) {
    const atRest = await layoutOf(example(page, section, rest).getByRole(role))
    // the field of the states row, at the default size, before the sizes of the error
    const inError = await layoutOf(example(page, section, invalid).getByRole(role).first())
    expect([atRest.edge, inError.edge], section).toEqual(edges)
    expect({ ...inError, edge: undefined }, section).toEqual({ ...atRest, edge: undefined })
  }
})

test("a bare field's icon starts where its value would, the control's gap from its value", async ({
  page,
}) => {
  // a list that does not grow as it opens, to measure in
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page, sections({ gallery: ['select'] }))
  const gap = await resolveLength(page, 'var(--ws-control-gap-md)')
  // where a bare field's value starts: its padding, with no edge before it
  const padding = await resolveLength(page, 'var(--ws-space-12)')
  const list = page.locator('[data-slot="content"]:has([role="listbox"])')
  // a select menu's search, a field with no edge of its own: the default one, and one an app
  // passes with its placeholder and the icon
  for (const help of [
    "Search by the city's name.",
    'Several cities at once, the search naming what it searches.',
  ]) {
    await example(page, '#select', help).locator('button[aria-haspopup="listbox"]').click()
    const search = await layoutOf(list.locator('input'))
    expect(search.leadingIcon, help).toBeDefined()
    expect(search.leadingIcon!.start, help).toBe(padding)
    expect(search.value.start - search.leadingIcon!.end, help).toBe(gap)
    await page.keyboard.press('Escape')
    await expect(list).toHaveCount(0)
  }
})

/**
 * The room on each side of a date's or a time's separators, in pixels to the hundredth: each
 * literal that is drawn, a slash or a colon, from the value before it to the value after it, and
 * the dash of a range. Not the space before the half of the day, nor the empty literal after it,
 * which draw nothing.
 */
function separatorsOf(field: Locator) {
  return field.evaluate((field) => {
    const round = (pixels: number) => Math.round(pixels * 100) / 100
    const text = (element: Element) => {
      const range = document.createRange()
      range.selectNodeContents(element)
      return range.getBoundingClientRect()
    }
    const parts = [
      ...field.querySelectorAll('[data-slot="segment"], [data-slot="separatorIcon"]'),
    ].filter((part) => part.getAttribute('data-slot') !== 'segment' || part.textContent?.trim())
    return parts.flatMap((part, index) => {
      const slot = part.getAttribute('data-slot')
      if (slot === 'segment' && part.getAttribute('data-segment') !== 'literal') return []
      const box = slot === 'segment' ? text(part) : part.getBoundingClientRect()
      return [
        {
          separator: slot === 'segment' ? part.textContent!.trim() : 'dash',
          before: round(box.left - text(parts[index - 1]!).right),
          after: round(text(parts[index + 1]!).left - box.right),
        },
      ]
    })
  })
}

test("a date's and a time's separators have the same room on each side, one figure or two", async ({
  page,
}) => {
  await open(page, sections({ gallery: ['input-date', 'input-time'] }))
  // the room of the tint around a value, which a literal follows straight after; the dash of a
  // range has its own margin of the same room on each side, beyond the tint
  const room = await resolveLength(page, 'var(--ws-space-4)')
  const even = (separators: { separator: string }[]) =>
    separators.map(({ separator }) => {
      const side = separator === 'dash' ? 2 * room : room
      return { separator, before: side, after: side }
    })
  for (const section of ['#input-date', '#input-time']) {
    // 5/10/2027 and 9:30 AM, a month and an hour of one figure, at every size; the range, from
    // 5/10/2027 to 5/12/2027, a month of one figure after its dash, and from 9:30 AM to
    // 11:00 AM, an hour of two
    const fields = [
      ...['xs', 'sm', 'md', 'lg', 'xl'].map((size) => `size ${size}`),
      'From the first to the last.',
    ]
    for (const help of fields) {
      const separators = await separatorsOf(
        example(page, section, help).locator('[data-slot="base"]'),
      )
      expect(separators.length, `${section}, ${help}`).toBeGreaterThan(0)
      expect(separators, `${section}, ${help}`).toEqual(even(separators))
    }
    // the month and the hour typed up to two figures, 12/10/2027 and 10:30 AM
    const field = example(page, section, 'As on your ticket.').locator('[data-slot="base"]')
    await field.locator('[data-slot="segment"]').first().focus()
    for (let step = 0; step < (section === '#input-date' ? 7 : 1); step++)
      await page.keyboard.press('ArrowUp')
    await expect(field.locator('[data-slot="segment"]').first()).toHaveText(
      section === '#input-date' ? '12' : '10',
    )
    const separators = await separatorsOf(field)
    expect(separators, `${section}, two figures`).toEqual(even(separators))
  }
})

test("a date's and a time's focus tint has the same room on each side of a value, one figure or two", async ({
  page,
}) => {
  // a tint that is drawn at once as the focus comes, not faded in
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page, sections({ gallery: ['input-date', 'input-time'] }))
  const room = await resolveLength(page, 'var(--ws-space-4)')
  for (const section of ['#input-date', '#input-time']) {
    for (const size of ['xs', 'sm', 'md', 'lg', 'xl']) {
      // 5/10/2027 and 9:30 AM: each value with the focus in turn, of one figure, two or four
      const values = example(page, section, `size ${size}`).locator(
        '[data-slot="segment"]:not([data-segment="literal"])',
      )
      for (let index = 0; index < (await values.count()); index++) {
        const value = values.nth(index)
        await value.focus()
        const tint = await value.evaluate((value) => {
          const round = (pixels: number) => Math.round(pixels * 100) / 100
          const range = document.createRange()
          range.selectNodeContents(value)
          const [box, text] = [value.getBoundingClientRect(), range.getBoundingClientRect()]
          return {
            drawn: getComputedStyle(value).backgroundColor !== 'rgba(0, 0, 0, 0)',
            before: round(text.left - box.left),
            after: round(box.right - text.right),
          }
        })
        expect(tint, `${section}, ${size}, ${await value.textContent()}`).toEqual({
          drawn: true,
          before: room,
          after: room,
        })
      }
    }
  }
})

test("a field's and a button's corners follow the tier's control radius as it changes", async ({
  page,
}) => {
  await open(page, sections({ gallery: ['input', 'select', 'button'] }))
  // a radius no token has, on the page's tier
  await page.evaluate(() =>
    document.documentElement.style.setProperty('--ws-control-radius', '7px'),
  )
  for (const control of [
    page.locator('#input').getByRole('textbox').first(),
    page.locator('#select').getByRole('combobox').first(),
    page.getByTestId('select-menu'),
    page.locator('[data-spec="button.primary.rest"]').first(),
  ])
    await expect(control).toHaveCSS('border-radius', '7px')
})

test("a badge takes the tag's colors, room and radius from the tier as it changes", async ({
  page,
}) => {
  await open(page, sections({ gallery: ['badge'] }))
  // values no token has, on the page's tier
  const tier = {
    '--ws-tag-success-bg-rest': 'rgb(1, 2, 3)',
    '--ws-tag-danger-text-rest': 'rgb(4, 5, 6)',
    '--ws-tag-outline-text-rest': 'rgb(7, 8, 9)',
    '--ws-tag-radius': '7px',
    '--ws-tag-padding-inline-md': '11px',
    '--ws-tag-outline-padding-block-md': '9px',
  }
  await page.evaluate((tier) => {
    for (const [name, value] of Object.entries(tier))
      document.documentElement.style.setProperty(name, value)
  }, tier)
  const example = (id: string) => page.locator(`[data-spec="${id}"]`).first()

  await expect(example('badge.success.rest')).toHaveCSS(
    'background-color',
    tier['--ws-tag-success-bg-rest'],
  )
  await expect(example('badge.danger.rest')).toHaveCSS('color', tier['--ws-tag-danger-text-rest'])
  await expect(example('badge.outline.rest')).toHaveCSS('color', tier['--ws-tag-outline-text-rest'])
  await expect(example('badge.primary.rest')).toHaveCSS('padding-inline', '11px')
  // the outlined tag's edge is inside its padding-block
  await expect(example('badge.outline.rest')).toHaveCSS('padding-block', '8px')
  for (const id of ['badge.primary.rest', 'badge.outline.rest.xl'])
    await expect(example(id), id).toHaveCSS('border-radius', '7px')
})

test("a progress bar's track and fill are the range's track at each size, 2xs as xs and 2xl as xl, along the line and up the page, as the tier changes", async ({
  page,
}) => {
  await open(page, sections({ gallery: ['progress'] }))
  // Nuxt UI's seven, each as the system size it draws as
  const sizes = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const
  const drawnAs = ['xs', 'xs', 'sm', 'md', 'lg', 'xl', 'xl'] as const
  const row = (label: string) =>
    page
      .locator('section#progress div')
      .filter({ has: page.locator(':scope > h3', { hasText: new RegExp(`^${label}$`) }) })
  /** The thickness of each bar of a row and of its fill: the height along, the width up. */
  const thickness = (label: string, side: 'height' | 'width') =>
    Promise.all(
      sizes.map((size) =>
        row(label)
          .locator('figure', { hasText: `size ${size}` })
          .getByRole('progressbar')
          .evaluate(
            (bar, side) =>
              [bar, bar.querySelector('[data-slot=indicator]')!].map(
                (part) => part.getBoundingClientRect()[side],
              ),
            side,
          ),
      ),
    )
  const check = async (expected: number[]) => {
    for (const [label, side] of [
      ['sizes', 'height'],
      ['vertical', 'width'],
    ] as const) {
      const found = await thickness(label, side)
      for (const [index, size] of sizes.entries())
        expect(found[index], `${label} ${size}`).toEqual([expected[index], expected[index]])
    }
  }
  // 4, 6, 8, 10 and 12 px, 2xs as xs and 2xl as xl
  await check(
    await Promise.all(
      drawnAs.map((size) => resolveLength(page, `var(--ws-range-track-height-${size})`)),
    ),
  )
  // heights no token has, on the page's tier: 2xs and 2xl follow xs and xl
  await page.evaluate(() => {
    const tier = document.documentElement.style
    tier.setProperty('--ws-range-track-height-xs', '3px')
    tier.setProperty('--ws-range-track-height-md', '7px')
    tier.setProperty('--ws-range-track-height-xl', '13px')
  })
  await check([3, 3, 6, 7, 10, 13, 13])
})

test("a checkbox's tick is drawn at the system's icon size, and at four fifths of each box", async ({
  page,
}) => {
  await open(page, sections({ gallery: ['checkbox'] }))
  const icon = await resolveLength(page, 'var(--ws-size-icon)')
  const check = await resolveLength(page, 'var(--ws-size-check)')
  // every checked box of the gallery, of every size
  const sizes = await page
    .locator('#checkbox [data-slot="base"][data-state="checked"]')
    .evaluateAll((boxes) =>
      boxes.map((box) => ({
        box: box.getBoundingClientRect().width,
        tick: box.querySelector('[data-slot="icon"]')!.getBoundingClientRect().width,
      })),
    )
  expect(sizes.filter(({ box }) => box === check).length).toBeGreaterThan(1)
  for (const { box, tick } of sizes) {
    if (box === check) expect(tick).toBe(icon)
    expect(Math.abs(tick - box * 0.8)).toBeLessThanOrEqual(1)
  }
})

test('a card without its control centers its label in the card: the hidden control takes no room', async ({
  page,
}) => {
  await open(page, sections({ gallery: ['radio-group'] }))
  // the cards of the radio group without the circle, each label's block from the card's padding
  const cards = page
    .locator('#radio-group fieldset')
    .filter({ has: page.getByText('Session', { exact: true }) })
    .locator('[data-slot="item"]')
  await expect(cards).toHaveCount(3)
  const insets = await cards.evaluateAll((cards) =>
    cards.map((card) => {
      const round = (pixels: number) => Math.round(pixels * 100) / 100
      const box = card.getBoundingClientRect()
      const style = getComputedStyle(card)
      const left = box.left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft)
      const right = box.right - parseFloat(style.borderRightWidth) - parseFloat(style.paddingRight)
      const wrapper = card.querySelector('[data-slot="wrapper"]')!.getBoundingClientRect()
      return { start: round(wrapper.left - left), end: round(right - wrapper.right) }
    }),
  )
  expect(insets).toEqual(insets.map(() => ({ start: 0, end: 0 })))
})

/**
 * Where the controls of each field group of the gallery meet: the edges the two draw there, the
 * edge of a text field being its field's, not its root's, and how far they lie over each other.
 * And whether the one drawn on top at the seam is the one with the wider edge.
 */
function seams(page: Page) {
  return page.locator('#field-group [data-orientation]').evaluateAll((groups) =>
    groups.flatMap((group) => {
      // in view, where the point of the seam is drawn
      group.scrollIntoView({ block: 'center' })
      const vertical = group.getAttribute('data-orientation') === 'vertical'
      const edgeOf = (item: Element) =>
        item.matches('[data-slot=root]') ? item.querySelector('[data-slot=base]')! : item
      const items = [...group.children].map(edgeOf)
      return items.slice(1).map((after, index) => {
        const before = items[index]!
        const [a, b] = [before.getBoundingClientRect(), after.getBoundingClientRect()]
        const width = (element: Element, side: string) =>
          parseFloat(getComputedStyle(element).getPropertyValue(`border-${side}-width`))
        const edges = vertical
          ? [width(before, 'bottom'), width(after, 'top')]
          : [width(before, 'right'), width(after, 'left')]
        const overlap = vertical ? a.bottom - b.top : a.right - b.left
        // the middle of the line the two edges share
        const [x, y] = vertical
          ? [(b.left + b.right) / 2, b.top + overlap / 2]
          : [b.left + overlap / 2, (b.top + b.bottom) / 2]
        const top = document.elementFromPoint(x, y)
        const wider = edges[0]! > edges[1]! ? before : edges[1]! > edges[0]! ? after : undefined
        return {
          seam: `${group.closest('figure')?.querySelector('figcaption')?.textContent}, ${index + 1}`,
          edges,
          overlap: Math.round(overlap * 100) / 100,
          widerOnTop: wider ? !!top && (wider === top || wider.contains(top)) : true,
        }
      })
    }),
  )
}

for (const forcedColors of ['none', 'active'] as const) {
  test.describe(`forced colors: ${forcedColors}`, () => {
    test.use({ forcedColors })

    test("a card's and an empty state's variants take the same room for their edge, drawn or not, so their content stays in place and the empty states are one height; a soft card takes none across, so its lines reach its sides", async ({
      page,
    }) => {
      await open(page, sections({ gallery: ['card', 'empty'] }))
      for (const [kind, panels] of [
        ['card', page.locator('#card .grid > *')],
        [
          'empty state',
          page
            .locator('#empty h3', { hasText: /^variants$/ })
            .locator('xpath=..')
            .locator('figure > :first-child'),
        ],
      ] as const) {
        const found = await panels.evaluateAll((panels) =>
          panels.map((panel) => {
            const round = (pixels: number) => Math.round(pixels * 100) / 100
            const box = panel.getBoundingClientRect()
            const content = panel.firstElementChild!.getBoundingClientRect()
            return {
              soft: panel.textContent!.includes('The soft variant.'),
              // where the content starts, and the room the edge takes across and down the panel
              top: round(content.top - box.top),
              across: round(box.width - panel.clientWidth),
              down: round(box.height - panel.clientHeight),
              height: round(box.height),
            }
          }),
        )
        // outline, subtle, soft and solid, and the empty state's naked
        expect(found.length, kind).toBe(kind === 'card' ? 4 : 5)
        const [outline] = found
        for (const panel of found) {
          expect(panel.top, kind).toBe(outline!.top)
          // the soft card's lines between its parts reach the sides of its fill, so it has an edge
          // across only in forced colors, where every card is outlined all round
          const soft = kind === 'card' && panel.soft && forcedColors === 'none'
          expect(panel.across, kind).toBe(soft ? 0 : outline!.across)
          expect(panel.down, kind).toBe(outline!.down)
          // the cards are in a grid, which stretches each to its row; the empty states, whose
          // content is the same, are as tall as their content makes them
          if (kind === 'empty state') expect(panel.height, kind).toBe(outline!.height)
        }
      }
    })

    test('where two controls of a field group meet, their edges lie over each other as one line, at every size', async ({
      page,
    }) => {
      await open(page, sections({ gallery: ['field-group'] }))
      const found = await seams(page)
      // the rows of states and controls, the five sizes and the two columns
      expect(found.length).toBeGreaterThanOrEqual(14)
      for (const { seam, edges, overlap, widerOnTop } of found) {
        expect(Math.min(...edges), seam).toBeGreaterThanOrEqual(1)
        // the narrower edge lies wholly on the wider one, which is drawn over it
        expect(overlap, seam).toBe(Math.min(...edges))
        expect(widerOnTop, seam).toBe(true)
      }
    })
  })
}

for (const colorScheme of ['dark', 'light'] as const) {
  test.describe(`on a ${colorScheme} system`, () => {
    test.use({ colorScheme })

    test("a select's placeholder is the secondary text, at 4.5:1 or more", async ({ page }) => {
      await open(page, sections({ gallery: ['select'] }))
      const placeholders = page.locator('#select [data-slot="placeholder"]')
      // a select and a select menu
      await expect(placeholders).toHaveCount(2)
      const secondary = await resolveColor(page, 'var(--ws-color-text-secondary)')
      for (const placeholder of await placeholders.all())
        await expect(placeholder).toHaveCSS('color', secondary)
      for (const contrast of await contrastOf(page, '#select [data-slot="placeholder"]'))
        expect(contrast).toBeGreaterThanOrEqual(4.5)
    })

    // a tag is a shape: on what it lies on, it shows by a fill of another color or by an edge
    test("a blog post's badge and its authors' pictures stand apart from what they lie on, in every variant, and keep the color and the size they are given", async ({
      page,
    }) => {
      await open(page, sections({ gallery: ['blog-post'] }))
      const { unseen, pictures, badges, widths } = await page
        .locator('#blog-post')
        .evaluate((section) => {
          const clear = (color: string) =>
            color === 'transparent' || /^rgba\((?:[^,]+,){3}\s*0\)$|\/\s*0\)$/.test(color)
          // a picture without an image is the circle around its initials
          const pictures = [...section.querySelectorAll('[data-slot=fallback]')].map(
            (initials) => initials.parentElement!,
          )
          const badges = [...section.querySelectorAll('[data-slot=badge]')]
          const unseen = [...badges, ...pictures].flatMap((part) => {
            let behind = 'rgba(0, 0, 0, 0)'
            for (
              let under = part.parentElement;
              under && clear(behind);
              under = under.parentElement
            )
              behind = getComputedStyle(under).backgroundColor
            const style = getComputedStyle(part)
            const filled = !clear(style.backgroundColor) && style.backgroundColor !== behind
            const shows = (color: string) => !clear(color) && color !== behind
            // a border, or an outline drawn inside the part
            const edged =
              (parseFloat(style.borderTopWidth) > 0 && shows(style.borderTopColor)) ||
              (parseFloat(style.outlineWidth) > 0 &&
                style.outlineStyle === 'solid' &&
                parseFloat(style.outlineOffset) < 0 &&
                shows(style.outlineColor))
            if (filled || edged) return []
            const post = part.closest('article')!
            return [
              `${part.textContent?.trim()} on ${post.className.match(/bg-\S+/)?.[0] ?? 'no fill'}: ${style.backgroundColor} on ${behind}, border ${style.borderTopWidth}`,
            ]
          })
          const widths = [
            ...new Set(pictures.map((picture) => (picture as HTMLElement).offsetWidth)),
          ]
          return { unseen, pictures: pictures.length, badges: badges.length, widths }
        })
      expect(badges).toBeGreaterThan(0)
      expect(pictures).toBeGreaterThan(0)
      expect(unseen).toEqual([])
      // every picture is the size it is given, the same with an edge on a raised panel or without
      expect(widths).toHaveLength(1)
      // on a raised panel, a badge given a color and a size is that color's tag, in that size's
      // room, with no edge: its tint is its shape
      const release = page.locator('#blog-post [data-slot=badge]', { hasText: 'Release' })
      await expect(release).toHaveCSS(
        'background-color',
        await resolveColor(page, 'var(--ws-tag-primary-bg-rest)'),
      )
      await expect(release).toHaveCSS(
        'color',
        await resolveColor(page, 'var(--ws-tag-primary-text-rest)'),
      )
      await expect(release).toHaveCSS(
        'padding-inline',
        `${await resolveLength(page, 'var(--ws-tag-padding-inline-xs)')}px`,
      )
      await expect(release).toHaveCSS('padding-block', '0px')
      await expect(release).toHaveCSS('border-top-width', '0px')
      await expect(release).toHaveCSS('outline-style', 'none')
    })

    test("a pagination's current page marks where you are on the secondary button, or is the button an app names by its active color and variant, its number at 4.5:1 or more", async ({
      page,
    }) => {
      await open(page, sections({ gallery: ['pagination'] }))
      const currentOf = (id: string) => page.getByTestId(id).locator('[aria-current=page]')
      // the theme's: the secondary button, its edge in brand and twice as wide, its number in
      // the text color, on no fill
      const marked = currentOf('pagination')
      await expect(marked).toHaveCSS('color', await resolveColor(page, 'var(--ws-color-text)'))
      await expect(marked).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
      await expect(marked).toHaveCSS(
        'border-top-color',
        await resolveColor(page, 'var(--ws-color-brand)'),
      )
      await expect(marked).toHaveCSS(
        'border-top-width',
        `${await resolveLength(page, 'var(--ws-border-width-medium)')}px`,
      )
      // an app's primary solid: the primary button whole, its fill, its edge in the fill and its
      // number in the fill's text color
      const named = currentOf('pagination-active')
      const fill = await resolveColor(page, 'var(--ws-button-primary-bg-rest)')
      await expect(named).toHaveCSS('background-color', fill)
      await expect(named).toHaveCSS('border-top-color', fill)
      await expect(named).toHaveCSS(
        'border-top-width',
        `${await resolveLength(page, 'var(--ws-control-border-width-rest)')}px`,
      )
      await expect(named).toHaveCSS(
        'color',
        await resolveColor(page, 'var(--ws-button-primary-text-rest)'),
      )
      for (const id of ['pagination', 'pagination-active']) {
        const contrasts = await contrastOf(
          page,
          `[data-testid=${id}] [aria-current=page] [data-slot=label]`,
        )
        expect(contrasts, id).toHaveLength(1)
        for (const contrast of contrasts) expect(contrast, id).toBeGreaterThanOrEqual(4.5)
      }
    })

    // WCAG's 4.5:1 for text: a link in a chosen row is text on the selection color, as the row's
    // own text is, which the table spec holds at 4.5:1 or more. So is the label of an outline or
    // ghost button of the primary color or a status, which has no fill of its own, and under the
    // pointer it is on the button's tint over that color.
    test("a chosen row's ULink, its neutral, primary, info and error links, and its outline and ghost buttons of the primary and the status colors read at 4.5:1 or more on its fill, under the pointer too, and keep their colors in a row that is not chosen", async ({
      page,
    }) => {
      // no transition: what the pointer changes, it changes at once
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await open(page, sections({ gallery: ['table'] }))
      // each control by its role and its name in the first row, chosen, and in the second, not
      // chosen, with the color it keeps there
      const controls = [
        ['table-links', 'link', '', 'var(--ws-color-interactive)'],
        ['table-links', 'button', 'View ', 'var(--ws-color-text-secondary)'],
        ['table-links', 'button', 'Edit ', 'var(--ws-button-quiet-text-rest)'],
        ['table-links', 'button', 'Remind ', 'var(--ws-color-note-text)'],
        ['table-links', 'button', 'Cancel ', 'var(--ws-color-danger-text)'],
        ['table-buttons', 'button', 'Edit ', 'var(--ws-color-interactive)'],
        ['table-buttons', 'button', 'Message ', 'var(--ws-color-interactive)'],
        ['table-status-outline', 'button', 'Confirm ', 'var(--ws-color-tip-text)'],
        ['table-status-outline', 'button', 'Remind ', 'var(--ws-color-note-text)'],
        ['table-status-outline', 'button', 'Hold ', 'var(--ws-color-warning-text)'],
        ['table-status-outline', 'button', 'Cancel ', 'var(--ws-button-danger-text-rest)'],
        ['table-status-ghost', 'button', 'Confirm ', 'var(--ws-color-tip-text)'],
        ['table-status-ghost', 'button', 'Remind ', 'var(--ws-color-note-text)'],
        ['table-status-ghost', 'button', 'Hold ', 'var(--ws-color-warning-text)'],
        ['table-status-ghost', 'button', 'Cancel ', 'var(--ws-color-danger-text)'],
      ] as const
      for (const [id, role, action, color] of controls) {
        const rows = page.getByTestId(id).locator('tbody tr')
        const chosen = rows.first()
        await expect(chosen).toHaveAttribute('data-selected', 'true')
        const name = `${action}Maya Collins`
        const text =
          role === 'link'
            ? `[data-testid=${id}] tr[data-selected=true] a`
            : `[data-testid=${id}] [aria-label="${name}"] [data-slot=label]`
        await page.mouse.move(0, 0)
        const [rest] = await contrastOf(page, text)
        expect(rest, `${id}, ${name}, at rest`).toBeGreaterThanOrEqual(4.5)
        await chosen.getByRole(role, { name, exact: true }).hover()
        const [hovered] = await contrastOf(page, text)
        expect(hovered, `${id}, ${name}, under the pointer`).toBeGreaterThanOrEqual(4.5)

        await page.mouse.move(0, 0)
        const other = rows.nth(1)
        await expect(other).not.toHaveAttribute('data-selected', 'true')
        await expect(
          other.getByRole(role, { name: `${action}Daniel Brooks`, exact: true }),
        ).toHaveCSS('color', await resolveColor(page, color))
      }
    })

    test("every required mark is the system's red: a field's, a checkbox's and a radio group's", async ({
      page,
    }) => {
      await open(page, sections({ gallery: ['input', 'select', 'checkbox', 'radio-group'] }))
      const red = await resolveColor(page, 'var(--ws-field-required-text-rest)')
      for (const section of ['#input', '#select', '#checkbox', '#radio-group']) {
        // the asterisk after a label or a legend
        const marks = await page.locator(section).evaluate((section) =>
          [...section.querySelectorAll('*')]
            .map((element) => getComputedStyle(element, '::after'))
            .filter((after) => after.content === '"*"')
            .map((after) => after.color),
        )
        expect(marks.length, section).toBeGreaterThan(0)
        for (const mark of marks) expect(mark, section).toBe(red)
      }
    })

    test("a breadcrumb's slashes stand on the same line, top to bottom, as its parts", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The breadcrumbs are in the gallery')
      await open(page, sections({ gallery: ['breadcrumb'] }))
      // a part carries a 2 px foot for its current line; the slash's item must have the same box,
      // or the slash sits a pixel off the labels' baseline
      const boxes = await page.locator('[data-spec="breadcrumb.slash.rest"]').evaluate((list) => {
        const box = (element: Element) => {
          const { top, bottom } = element.getBoundingClientRect()
          return { top, bottom }
        }
        return {
          part: box(list.querySelector('[data-slot=link]')!),
          slashes: [...list.querySelectorAll('[data-slot=separator]')].map(box),
        }
      })
      expect(boxes.slashes).toHaveLength(2)
      for (const slash of boxes.slashes) expect(slash).toEqual(boxes.part)
    })
  })
}

/*
 * The six data components at level 2. An avatar keeps Nuxt UI's nine sizes, which Nuxt UI reads from
 * its size-N class to size the image it loads, with the system's smallest text styles for its
 * initials; a chip with a count is a pill at least a pill's height; a calendar marks today by more
 * than its color.
 */
test("an avatar's nine sizes are 16 to 48 px, its initials in mono in the system's text styles, its icon at the system's icon sizes", async ({
  page,
}) => {
  await open(page, sections({ gallery: ['avatar'] }))
  const sizes = ['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
  const widths = [16, 20, 24, 28, 32, 36, 40, 44, 48]
  // the initials' size in px by size: the caption style to sm, the small label at md, the label
  // from lg to 2xl and the small body at 3xl
  const types = [12, 12, 12, 12, 13, 14, 14, 14, 15]
  for (const [index, size] of sizes.entries()) {
    const avatar = page
      .locator('#avatar figure', { has: page.getByText(size, { exact: true }) })
      .first()
      .locator('[data-slot=root]')
    const box = await avatar.boundingBox()
    expect.soft(box?.width, size).toBe(widths[index])
    expect.soft(box?.height, size).toBe(widths[index])
    const initials = avatar.locator('[data-slot=fallback]')
    await expect.soft(initials, size).toHaveCSS('font-size', `${types[index]}px`)
    await expect.soft(initials, size).toHaveCSS('font-family', /mono/i)
    // the icon is one of the system's two sizes: 16 px up to xl, 20 px above
    const icon = page
      .locator('#avatar figure', { has: page.getByText(size, { exact: true }) })
      .nth(1)
      .locator('[data-slot=icon]')
    const iconBox = await icon.boundingBox()
    expect.soft(iconBox?.width, `${size} icon`).toBe(index <= 6 ? 16 : 20)
    expect.soft(iconBox?.height, `${size} icon`).toBe(index <= 6 ? 16 : 20)
  }
})

test("a file upload's drop-area icon is the control's icon size, 20 px at lg and xl", async ({
  page,
}) => {
  await open(page, sections({ gallery: ['file-upload'] }))
  for (const size of ['lg', 'xl']) {
    const field = page
      .getByText(`size ${size}`, { exact: true })
      .locator('xpath=ancestor::*[@data-slot="root"][1]')
    const box = await field.locator('[data-slot=avatar] [data-slot=icon]').boundingBox()
    expect.soft([box?.width, box?.height], size).toEqual([20, 20])
  }
})

test('a chip is a dot of its size, and one with a count a pill at least 16 px tall and as wide', async ({
  page,
}) => {
  await open(page, sections({ gallery: ['chip'] }))
  const dot = page.locator('#chip figure', { hasText: 'standalone' }).locator('[data-slot=base]')
  const dotBox = await dot.boundingBox()
  expect([dotBox?.width, dotBox?.height]).toEqual([8, 8])
  const pill = (caption: string) =>
    page.locator('#chip figure', { hasText: caption }).locator('[data-slot=base]')
  for (const caption of ['a count', 'a count of two figures']) {
    const box = await pill(caption).first().boundingBox()
    expect(box?.height, caption).toBeGreaterThanOrEqual(16)
    expect(box?.width, caption).toBeGreaterThanOrEqual(16)
  }
  // two figures are wider than one
  const [one, two] = await Promise.all(
    ['a count', 'a count of two figures'].map((caption) => pill(caption).first().boundingBox()),
  )
  expect(two!.width).toBeGreaterThan(one!.width)
  // the page color cuts the chip out of what it marks, as an outline
  await expect(pill('a count').first()).toHaveCSS('outline-width', '2px')
  await expect(pill('a count').first()).toHaveCSS(
    'outline-color',
    await resolveColor(page, 'var(--ws-color-bg)'),
  )
})

test('today in a calendar is underlined and semibold, in the interactive color, so that color is not its only mark', async ({
  page,
}) => {
  // the clock is set before the page loads: Reka asks the browser for the date
  await page.clock.install({ time: new Date(2021, 4, 20, 9, 0) })
  await open(page, sections({ gallery: ['calendar'] }))
  const today = page.getByTestId('calendar').locator('[data-slot=cellTrigger][data-today]')
  await expect(today).toHaveText('20')
  await expect(today).toHaveCSS('text-decoration-line', 'underline')
  await expect(today).toHaveCSS('font-weight', '600')
  await expect(today).toHaveCSS('color', await resolveColor(page, 'var(--ws-color-interactive)'))
})
