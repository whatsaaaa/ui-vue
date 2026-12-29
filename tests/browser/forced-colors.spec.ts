import { expect, test, type Locator, type Page } from '@playwright/test'
import { edges, icons, openWithSystemColors, painted, settle } from './forced.ts'
import { expectDrawn, playground, sections, waitForNoFindings } from './pages.ts'

/*
 * The parts of the pages in forced colors that the theme draws again in the system's colors: a
 * field keeps the border it draws its edge with, a checked control and the current tab are in
 * the selection color. Every part with a ring keeps an edge and every icon is painted, which
 * forced.ts reads.
 */

/** What is wrong, one line for each part. */
type Findings = string[]

/**
 * The search at the top of a list: the input slot right inside a listbox's or a command palette's
 * root, a select menu's focus scope or a dropdown menu's content. An auth form's fields are in an
 * input slot too, but inside their form fields, and are fields as any other is.
 */
const SEARCHES =
  ':is([data-slot=root], [data-slot=focusScope], [data-slot=content]) > [data-slot=input]'

/**
 * Every field has an edge: a text field, the trigger of a select or a select menu, a field whose
 * text field is inside it, as a tag field's is, a date field and a file upload's area. A field
 * draws it as a border, not a ring, so the parts with a ring leave it out. The button that opens
 * an input menu's list is inside its field.
 *
 * The search at the top of a list, a listbox's or a command palette's, is the bare field: its edge
 * is the line under it, which parts it from the list's options, a border too.
 */
function fieldEdges(within: Locator): Promise<Findings> {
  return within.evaluate((root, searches) => {
    const findings: string[] = []
    for (const search of root.querySelectorAll<HTMLElement>(`${searches}:has(> input)`)) {
      if (!search.checkVisibility()) continue
      const style = getComputedStyle(search)
      if (
        parseFloat(style.borderBottomWidth) < 1 ||
        style.borderBottomStyle !== 'solid' ||
        style.borderBottomColor === window.systemColor(search, 'Canvas')
      )
        findings.push(
          `the search ${search.querySelector('input')!.placeholder}: its line is ${style.borderBottomWidth} ${style.borderBottomStyle} ${style.borderBottomColor}`,
        )
    }
    const parts = root.querySelectorAll<HTMLElement>(
      `input:not([type=checkbox], [type=radio], [type=hidden], ${searches} > input), button[role=combobox], button[aria-haspopup=listbox]:not([data-slot=trailing]), [data-slot=base]:has(> [data-slot=segment]), [data-slot=base][data-dragging]`,
    )
    // the field a text field is in, where the field draws the edge around it and its tags
    const fields = [...parts].map((part) =>
      part.matches('[data-slot=input], [data-slot=tagsInput]')
        ? part.closest<HTMLElement>('[data-slot=root], [data-slot=base]')!
        : part,
    )
    for (const field of new Set(fields)) {
      const box = field.getBoundingClientRect()
      if (box.width <= 2 || box.height <= 2 || !field.checkVisibility({ opacityProperty: true }))
        continue
      if (!window.hasBorder(field)) {
        const style = getComputedStyle(field)
        findings.push(
          `${field.localName} ${field.id}: border ${style.borderWidth} ${style.borderStyle} ${style.borderColor}`,
        )
      }
    }
    return findings
  }, SEARCHES)
}

/**
 * A checkbox or a radio that is checked, or a checkbox that is indeterminate, is filled with the
 * selection color, gray when it is disabled, its mark in the selection's text color, the page
 * color when it is disabled. One that is not has no fill. A card without its control shows the
 * state by its border, in the selection color.
 */
function checked(page: Page): Promise<Findings> {
  return page.evaluate(() => {
    const findings: string[] = []
    for (const control of document.querySelectorAll<HTMLElement>('[role=checkbox], [role=radio]')) {
      if (!control.checkVisibility()) continue
      const disabled = control.hasAttribute('disabled')
      const label = `${control.getAttribute('role')} ${control.id} ${control.dataset.state}${disabled ? ', disabled' : ''}`
      const on = ['checked', 'indeterminate'].includes(control.dataset.state ?? '')
      const highlight = window.systemColor(control, 'Highlight')

      // a control that is not shown, as sr-only hides it: clipped away, whatever its size
      if (getComputedStyle(control).clipPath === 'inset(50%)') {
        const card = control.closest<HTMLElement>('[data-slot=root], [data-slot=item]')!
        const border = getComputedStyle(card).borderTopColor
        if ((border === highlight) !== on) findings.push(`${label}: the card's border is ${border}`)
        continue
      }

      const indicator = control.querySelector<HTMLElement>('[data-slot=indicator]')
      const fill = indicator && getComputedStyle(indicator).backgroundColor
      if (!on) {
        if (fill && fill !== 'rgba(0, 0, 0, 0)' && fill !== window.systemColor(control, 'Canvas'))
          findings.push(`${label}: filled ${fill}`)
        continue
      }
      if (fill !== (disabled ? window.systemColor(control, 'GrayText') : highlight))
        findings.push(`${label}: filled ${fill}`)
      // the mark, a checkbox's icon or a radio's dot, in the fill's text color
      const icon = indicator?.querySelector('[data-slot=icon]')
      const mark = !icon
        ? getComputedStyle(indicator!, '::after').backgroundColor
        : icon instanceof SVGElement
          ? getComputedStyle(icon).color
          : getComputedStyle(icon).backgroundColor
      if (mark !== window.systemColor(control, disabled ? 'Canvas' : 'HighlightText'))
        findings.push(`${label}: its mark is ${mark}`)
    }
    return findings
  })
}

/**
 * Every row of tabs marks its current tab in the selection color, over the tab: a pill's outline
 * or a link's line.
 */
function currentTabs(page: Page): Promise<Findings> {
  return page.evaluate(() => {
    const findings: string[] = []
    for (const list of document.querySelectorAll<HTMLElement>('[role=tablist]')) {
      if (!list.checkVisibility()) continue
      const current = list.querySelector<HTMLElement>('[role=tab][data-state=active]')
      const indicator = list.querySelector<HTMLElement>('[data-slot=indicator]')
      const label = `the tabs of ${current?.innerText}`
      if (!current || !indicator) {
        findings.push(`${label}: no current tab or no indicator`)
        continue
      }
      const style = getComputedStyle(indicator)
      const highlight = window.systemColor(indicator, 'Highlight')
      if (![style.backgroundColor, style.borderTopColor].includes(highlight))
        findings.push(
          `${label}: the indicator is ${style.backgroundColor}, ${style.borderTopColor}`,
        )
      const tab = current.getBoundingClientRect()
      const marker = indicator.getBoundingClientRect()
      const over =
        list.getAttribute('aria-orientation') === 'vertical'
          ? Math.abs(marker.top - tab.top) < 2 && Math.abs(marker.height - tab.height) < 2
          : Math.abs(marker.left - tab.left) < 2 && Math.abs(marker.width - tab.width) < 2
      if (!over) findings.push(`${label}: the indicator is not over the current tab`)
    }
    return findings
  })
}

/**
 * Every segment of a date or a time field that draws an outline: Nuxt UI's outline-hidden, which
 * forced colors draw in the text color, around every segment at rest.
 */
function outlinedSegments(within: Locator): Promise<Findings> {
  return within.evaluate((root) => {
    const findings: string[] = []
    for (const segment of root.querySelectorAll<HTMLElement>('[data-slot=segment]')) {
      if (!segment.checkVisibility()) continue
      const style = getComputedStyle(segment)
      if (
        style.outlineStyle !== 'none' &&
        parseFloat(style.outlineWidth) > 0 &&
        !['rgba(0, 0, 0, 0)', window.systemColor(segment, 'Canvas')].includes(style.outlineColor)
      )
        findings.push(
          `${segment.closest('section[id]')?.id} ${segment.dataset.segment} ${segment.innerText}: outline ${style.outlineWidth} ${style.outlineStyle} ${style.outlineColor}`,
        )
    }
    return findings
  })
}

/**
 * Whether the option or the item of an open list the pointer or the arrow keys are on is outlined
 * in the selection color: the box of its fill, drawn before it, in a solid border of a pixel or
 * more on every side.
 */
function outlinedInHighlight(highlighted: Locator): Promise<boolean> {
  return highlighted.evaluate((item) => {
    const style = getComputedStyle(item, '::before')
    const highlight = window.systemColor(item, 'Highlight')
    return ['top', 'right', 'bottom', 'left'].every(
      (side) =>
        parseFloat(style.getPropertyValue(`border-${side}-width`)) >= 1 &&
        style.getPropertyValue(`border-${side}-style`) === 'solid' &&
        style.getPropertyValue(`border-${side}-color`) === highlight,
    )
  })
}

/**
 * The contrast of a text as the browser paints it, by WCAG's formula: between the lightest and
 * the darkest pixels inside the box of its characters, a pixel in from its edges. Forced colors
 * draw a backplate in the page color behind text; text in that color on it has none.
 */
async function paintedContrast(page: Page, text: Locator): Promise<number> {
  const box = await text.evaluate((element) => {
    const range = document.createRange()
    range.selectNodeContents(element)
    return range.getBoundingClientRect().toJSON() as DOMRect
  })
  const png = await page.screenshot({
    clip: { x: box.x + 1, y: box.y + 1, width: box.width - 2, height: box.height - 2 },
  })
  return page.evaluate(async (png) => {
    const bytes = Uint8Array.from(atob(png), (character) => character.charCodeAt(0))
    const image = await createImageBitmap(new Blob([bytes], { type: 'image/png' }))
    const canvas = new OffscreenCanvas(image.width, image.height).getContext('2d')!
    canvas.drawImage(image, 0, 0)
    const pixels = canvas.getImageData(0, 0, image.width, image.height).data
    const linear = (channel: number) =>
      channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    let [lightest, darkest] = [0, 1]
    for (let i = 0; i < pixels.length; i += 4) {
      const [r, g, b] = [pixels[i]!, pixels[i + 1]!, pixels[i + 2]!].map((c) => linear(c / 255))
      const luminance = 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
      lightest = Math.max(lightest, luminance)
      darkest = Math.min(darkest, luminance)
    }
    return (lightest + 0.05) / (darkest + 0.05)
  }, png.toString('base64'))
}

/**
 * The line under a link as the browser paints it: the rows of pixels it covers across most of the
 * link, and the median contrast, by WCAG's formula, of its pixels with what is under them. The
 * line is what changes between a screenshot of the link and one without its line; it lies a fifth
 * of the type under the baseline, which can be under the link's box.
 */
async function paintedLine(link: Locator): Promise<{ rows: number; contrast: number }> {
  const page = link.page()
  const box = (await link.boundingBox())!
  const clip = { x: box.x, y: box.y, width: box.width, height: box.height + 8 }
  const lined = await page.screenshot({ clip, scale: 'css' })
  await link.evaluate((link: HTMLElement) => (link.style.textDecorationLine = 'none'))
  const bare = await page.screenshot({ clip, scale: 'css' })
  await link.evaluate((link: HTMLElement) => link.style.removeProperty('text-decoration-line'))
  return page.evaluate(
    async (pngs) => {
      const [lined, bare] = await Promise.all(
        pngs.map(async (png) => {
          const bytes = Uint8Array.from(atob(png), (character) => character.charCodeAt(0))
          const image = await createImageBitmap(new Blob([bytes], { type: 'image/png' }))
          const canvas = new OffscreenCanvas(image.width, image.height).getContext('2d')!
          canvas.drawImage(image, 0, 0)
          return canvas.getImageData(0, 0, image.width, image.height)
        }),
      )
      const { width, height } = lined!
      const linear = (channel: number) =>
        channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
      const luminance = (data: Uint8ClampedArray, at: number) => {
        const [r, g, b] = [data[at]!, data[at + 1]!, data[at + 2]!].map((c) => linear(c / 255))
        return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
      }
      let rows = 0
      const contrasts: number[] = []
      for (let y = 0; y < height; y++) {
        const changed: number[] = []
        for (let x = 0; x < width; x++) {
          const at = (y * width + x) * 4
          if ([0, 1, 2].some((channel) => lined!.data[at + channel] !== bare!.data[at + channel]))
            changed.push(at)
        }
        if (changed.length <= width / 2) continue
        rows++
        for (const at of changed) {
          const [one, other] = [luminance(lined!.data, at), luminance(bare!.data, at)]
          contrasts.push((Math.max(one, other) + 0.05) / (Math.min(one, other) + 0.05))
        }
      }
      contrasts.sort((one, other) => one - other)
      return { rows, contrast: contrasts[Math.floor(contrasts.length / 2)] ?? 1 }
    },
    [lined.toString('base64'), bare.toString('base64')],
  )
}

/**
 * The colors the browser paints at points of a part of the page, each from the part's top left
 * corner: the pixels of its screenshot, as rgb(r, g, b).
 */
async function paintedAt(part: Locator, points: { x: number; y: number }[]): Promise<string[]> {
  const png = await part.screenshot({ animations: 'disabled', scale: 'css' })
  return part.page().evaluate(
    async ({ png, points }) => {
      const bytes = Uint8Array.from(atob(png), (character) => character.charCodeAt(0))
      const image = await createImageBitmap(new Blob([bytes], { type: 'image/png' }))
      const canvas = new OffscreenCanvas(image.width, image.height).getContext('2d')!
      canvas.drawImage(image, 0, 0)
      const { data, width } = canvas.getImageData(0, 0, image.width, image.height)
      return points.map(({ x, y }) => {
        const at = (Math.floor(y) * width + Math.floor(x)) * 4
        return `rgb(${data[at]}, ${data[at + 1]}, ${data[at + 2]})`
      })
    },
    { png: png.toString('base64'), points },
  )
}

/** A point of a part where the spec names the system color it is painted in. */
interface Spot {
  what: string
  x: number
  y: number
  /** The system color, or, with a !, one it is not painted in: !Canvas is a color not the page's. */
  color: string
  /** The system color under it, where that is not the page's: a fill lies on its track. */
  on?: string
}

/**
 * Whether a part is painted in the system color each spot names, near it on the page: within a
 * few levels of each channel, as a color can be smoothed at a pixel. A system color can be partly
 * transparent, as Chromium's Highlight is, and is then painted over what is under it. What is wrong, one
 * line for each spot.
 */
async function paintedIn(part: Locator, label: string, spots: Spot[]): Promise<Findings> {
  const painted = await paintedAt(part, spots)
  const named = await part.evaluate(
    (part, spots) => {
      const channels = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number)
      return spots.map(({ color, on }) => {
        const under = channels(window.systemColor(part, on))
        const [r, g, b, alpha = 1] = channels(window.systemColor(part, color.replace('!', '')))
        const over = [r!, g!, b!].map((channel, index) =>
          Math.round(channel * alpha + under[index]! * (1 - alpha)),
        )
        return `rgb(${over.join(', ')})`
      })
    },
    spots.map(({ color, on = 'Canvas' }) => ({ color, on })),
  )
  const channels = (color: string) => (color.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number)
  const near = (one: string, other: string) =>
    channels(one).every((channel, index) => Math.abs(channel - channels(other)[index]!) <= 8)
  return spots.flatMap(({ what, color }, index) =>
    near(painted[index]!, named[index]!) === !color.startsWith('!')
      ? []
      : [
          `${label}: ${what} is ${painted[index]}, ${color.startsWith('!') ? 'in' : 'not in'} ${color.replace('!', '')}`,
        ],
  )
}

/**
 * Every switch is painted in the system colors its spec names: a switch that is on keeps its fill
 * in the selection color, under a thumb in the selection's text color, and one that is off keeps
 * its thumb in the text color, on a track of the page color. Disabled, the fill and the thumb that
 * is off are gray, and a thumb that is on is the page color on its gray fill. The thumb is read
 * at its middle, the track at the end the thumb is not at.
 */
async function switches(page: Page): Promise<Findings> {
  const findings: Findings = []
  for (const track of await page.locator('#switch [role=switch]').all()) {
    await track.scrollIntoViewIfNeeded()
    await settle(page)
    const { on, disabled, name, height, width, thumb } = await track.evaluate((track) => {
      const box = track.getBoundingClientRect()
      const thumb = track.querySelector('[data-slot=thumb]')!.getBoundingClientRect()
      return {
        on: track.getAttribute('aria-checked') === 'true',
        disabled: track.hasAttribute('disabled'),
        name: track.closest('[data-spec]')?.getAttribute('data-spec') ?? track.id,
        height: box.height,
        width: box.width,
        thumb: {
          x: thumb.left - box.left + thumb.width / 2,
          y: thumb.top - box.top + thumb.height / 2,
        },
      }
    })
    const label = `${name}, ${on ? 'on' : 'off'}${disabled ? ', disabled' : ''}`
    // the end of the track the thumb is not at, as far in from its end as the thumb is
    const away = { x: on ? height / 2 : width - height / 2, y: height / 2 }
    findings.push(
      ...(await paintedIn(track, label, [
        {
          what: 'the thumb',
          ...thumb,
          color: on
            ? disabled
              ? 'Canvas'
              : 'HighlightText'
            : disabled
              ? 'GrayText'
              : 'CanvasText',
        },
        {
          what: 'the track beside the thumb',
          ...away,
          color: on ? (disabled ? 'GrayText' : 'Highlight') : 'Canvas',
        },
      ])),
    )
    // the edge of a switch that is off: a border, gray when it is disabled
    const edge = await track.evaluate(
      (track, disabled) =>
        window.hasBorder(track) &&
        (!disabled ||
          getComputedStyle(track).borderTopColor === window.systemColor(track, 'GrayText')),
      disabled,
    )
    if (!on && !edge) findings.push(`${label}: the track has no edge in its system color`)
  }
  return findings
}

/**
 * Every slider is painted in the system colors its spec names: its track in the text color past
 * the thumb, its fill in the selection color before it, both gray when it is disabled, and the
 * thumb on the page color with an edge that is not, gray when it is disabled.
 */
async function sliders(page: Page): Promise<Findings> {
  const findings: Findings = []
  for (const thumb of await page.locator('#slider [role=slider]').all()) {
    const root = thumb.locator('xpath=ancestor::*[@data-slot="root"][1]')
    await root.scrollIntoViewIfNeeded()
    await settle(page)
    const { disabled, name, track, at } = await root.evaluate((root) => {
      const box = root.getBoundingClientRect()
      const relative = (element: Element) => {
        const { left, right, top, bottom } = element.getBoundingClientRect()
        return {
          left: left - box.left,
          right: right - box.left,
          middle: (top + bottom) / 2 - box.top,
        }
      }
      return {
        disabled: root.hasAttribute('data-disabled'),
        name: root.getAttribute('data-spec') ?? root.id,
        track: relative(root.querySelector('[data-slot=track]')!),
        at: relative(root.querySelector('[role=slider]')!),
      }
    })
    const label = `${name}${disabled ? ', disabled' : ''}`
    findings.push(
      ...(await paintedIn(root, label, [
        {
          what: 'the track past the thumb',
          x: (at.right + track.right) / 2,
          y: track.middle,
          color: disabled ? 'GrayText' : 'CanvasText',
        },
        {
          what: 'the fill before the thumb',
          x: (track.left + at.left) / 2,
          y: track.middle,
          color: disabled ? 'GrayText' : 'Highlight',
          on: disabled ? 'GrayText' : 'CanvasText',
        },
        { what: "the thumb's middle", x: (at.left + at.right) / 2, y: at.middle, color: 'Canvas' },
        {
          what: "the thumb's edge",
          x: at.left + 1,
          y: at.middle,
          color: disabled ? 'GrayText' : '!Canvas',
        },
      ])),
    )
  }
  return findings
}

for (const colorScheme of ['dark', 'light'] as const) {
  test.describe(`in forced colors, on a ${colorScheme} system`, () => {
    test.use({ colorScheme, forcedColors: 'active' })

    test('every part with a ring and every field has an edge, and every icon is painted', async ({
      page,
    }) => {
      await openWithSystemColors(page)
      const body = page.locator('body')
      expect(await edges(body)).toEqual([])
      expect(await fieldEdges(body)).toEqual([])
      expect(await icons(body)).toEqual([])
    })

    test('a checked control and the current tab are in the selection color', async ({ page }) => {
      await openWithSystemColors(page)
      expect(await checked(page)).toEqual([])
      expect(await currentTabs(page)).toEqual([])
    })

    // The parity test reads no fill in forced colors: a slider whose track and fill are painted
    // as the page, or a switch whose thumb is, would pass it.
    test('a switch and a slider are painted in the system colors their specs name', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The switches and the sliders are in the gallery')
      await openWithSystemColors(page, sections({ gallery: ['switch', 'slider'] }))
      expect.soft(await switches(page)).toEqual([])
      expect.soft(await sliders(page)).toEqual([])
    })

    // The parity helper reads the color of an icon drawn as an SVG alone, where the gallery draws
    // its icons as masks, holds a current or a done step only to look unlike one at rest, and
    // takes an outline for an edge.
    test('an alert, a step and a key cap are painted in the system colors their specs name', async ({
      page,
    }, testInfo) => {
      test.skip(
        playground(testInfo) !== 'nuxt',
        'The alerts, steppers and key caps are in the gallery',
      )
      await openWithSystemColors(page, sections({ gallery: ['alert', 'stepper', 'kbd'] }))
      await painted(page.locator('#alert'))
      await settle(page)
      const findings = await page.evaluate(() => {
        const findings: string[] = []
        const system = (near: Element, name: string) => window.systemColor(near, name)

        // each status kind of alert draws an icon of its own, in the text color: a mask by its
        // fill, an SVG by its color
        const images = new Map<string, string>()
        for (const kind of ['success', 'info', 'warning', 'danger', 'neutral', 'outline']) {
          const icon = document.querySelector<HTMLElement>(
            `[data-spec="alert.${kind}.rest"] [data-slot=icon]`,
          )
          if (!icon) {
            findings.push(`alert ${kind}: no icon`)
            continue
          }
          const style = getComputedStyle(icon)
          const painted = icon instanceof SVGElement ? style.color : style.backgroundColor
          if (painted !== system(icon, 'CanvasText'))
            findings.push(`alert ${kind}: the icon is ${painted}`)
          if (kind !== 'neutral' && kind !== 'outline') images.set(kind, style.maskImage)
        }
        if (new Set(images.values()).size !== images.size)
          findings.push(`the status kinds share an icon: ${[...images.keys()].join(', ')}`)

        // a status alert passed no icon draws its kind's own after its content, a mask, in the
        // text color too, on a solid fill and in an outline as well
        for (const example of ['success', 'info', 'warning', 'error', 'solid', 'outline']) {
          const alert = document.querySelector(`#alert [data-own-icon="${example}"]`)!
          const icon = getComputedStyle(alert, '::after')
          if (icon.content === 'none') findings.push(`alert ${example} without an icon: none`)
          else if (icon.backgroundColor !== system(alert, 'CanvasText'))
            findings.push(`alert ${example} without an icon: the icon is ${icon.backgroundColor}`)
        }

        // the current step's circle in the selection colors, kept as they are, under its
        // semibold title
        const current = document.querySelector(
          '[data-spec="stepper.row.current"] [data-slot=item]',
        )!
        const circle = current.querySelector('[data-slot=indicator]')!
        const drawn = getComputedStyle(circle)
        for (const [property, color] of [
          ['backgroundColor', 'Highlight'],
          ['borderTopColor', 'Highlight'],
          ['color', 'HighlightText'],
        ] as const)
          if (drawn[property] !== system(circle, color))
            findings.push(`current step: ${property} is ${drawn[property]}, not ${color}`)
        if (drawn.forcedColorAdjust !== 'none')
          findings.push(`current step: forced-color-adjust is ${drawn.forcedColorAdjust}`)
        const title = getComputedStyle(current.querySelector('[data-slot=title]')!).fontWeight
        if (Number(title) < 600) findings.push(`current step: the title's weight is ${title}`)

        // an icon in the current step's circle, in place of its number, in its text color
        const stepIcon = document.querySelector<HTMLElement>(
          '#stepper [data-slot=item][data-state=active] [data-slot=icon]',
        )
        if (!stepIcon) findings.push('current step: no icon')
        else {
          const style = getComputedStyle(stepIcon)
          const painted = stepIcon instanceof SVGElement ? style.color : style.backgroundColor
          if (painted !== system(stepIcon, 'HighlightText'))
            findings.push(`current step: the icon is ${painted}, not HighlightText`)
        }

        // a done step's tick, a mask, in the color of its text, in a button ButtonText
        const done = document.querySelector(
          '[data-spec="stepper.row.done"] [data-slot=item] [data-slot=indicator]',
        )!
        const tick = getComputedStyle(done, '::before')
        if (tick.content === 'none' || tick.maskImage === 'none')
          findings.push('done step: no tick')
        else if (
          ![system(done, 'ButtonText'), system(done, 'CanvasText')].includes(tick.backgroundColor)
        )
          findings.push(`done step: the tick is ${tick.backgroundColor}`)

        // a key cap's edge is a border on every side, in the text color
        for (const cap of document.querySelectorAll<HTMLElement>('#kbd kbd:not(:has(kbd))')) {
          const style = getComputedStyle(cap)
          if (!window.hasBorder(cap) || style.borderTopColor !== system(cap, 'CanvasText'))
            findings.push(
              `key cap ${cap.textContent}: the edge is ${style.borderTopWidth} ${style.borderTopStyle} ${style.borderTopColor}`,
            )
        }
        return findings
      })
      expect(findings).toEqual([])
    })

    // The parity helper reads the color of an icon drawn as an SVG alone, where the gallery draws
    // its icons as masks, and holds a current part only to look unlike one at rest.
    test("an accordion's lines and icons and a breadcrumb's current line and slash are painted in the system colors their specs name", async ({
      page,
    }, testInfo) => {
      test.skip(
        playground(testInfo) !== 'nuxt',
        'The accordions and the breadcrumbs are in the gallery',
      )
      await openWithSystemColors(page, sections({ gallery: ['accordion', 'breadcrumb'] }))
      await settle(page)
      const findings = await page.evaluate(() => {
        const findings: string[] = []
        const system = (near: Element, name: string) => window.systemColor(near, name)
        const painted = (icon: Element) => {
          const style = getComputedStyle(icon)
          return icon instanceof SVGElement ? style.color : style.backgroundColor
        }

        // the line along an item's foot is a border in the text color, and the last has none
        const items = document.querySelectorAll<HTMLElement>(
          '[data-spec="accordion.plain.rest"] [data-slot=item]',
        )
        items.forEach((item, index) => {
          const style = getComputedStyle(item)
          const line = style.borderBottomWidth
          if (index < items.length - 1) {
            if (
              parseFloat(line) < 1 ||
              style.borderBottomStyle !== 'solid' ||
              style.borderBottomColor !== system(item, 'CanvasText')
            )
              findings.push(
                `accordion item ${index}: the line is ${line} ${style.borderBottomStyle} ${style.borderBottomColor}`,
              )
          } else if (parseFloat(line) !== 0)
            findings.push(`the last accordion item has a line of ${line}`)
        })

        // the icons take the label's color: the text color, and gray in a disabled item
        for (const [id, name, color] of [
          ['accordion.plain.rest', 'leadingIcon', 'ButtonText'],
          ['accordion.plain.rest', 'trailingIcon', 'ButtonText'],
          ['accordion.plain.disabled', 'leadingIcon', 'GrayText'],
          ['accordion.plain.disabled', 'trailingIcon', 'GrayText'],
        ] as const) {
          const icon = document.querySelector(`[data-spec="${id}"] [data-slot=${name}]`)
          if (!icon) findings.push(`${id}: no ${name}`)
          else {
            const accepted =
              color === 'GrayText'
                ? [system(icon, 'GrayText')]
                : [system(icon, 'ButtonText'), system(icon, 'CanvasText')]
            if (!accepted.includes(painted(icon)))
              findings.push(`${id}: the ${name} is ${painted(icon)}, not ${color}`)
          }
        }

        // the current part is over a line in the text color, a border; a part at rest has none drawn
        const current = document.querySelector<HTMLElement>(
          '[data-spec="breadcrumb.slash.current"] [data-slot=link]',
        )!
        const mark = getComputedStyle(current)
        if (
          current.getAttribute('aria-current') !== 'page' ||
          parseFloat(mark.borderBottomWidth) < 1 ||
          mark.borderBottomStyle !== 'solid' ||
          mark.borderBottomColor !== system(current, 'CanvasText')
        )
          findings.push(
            `current part: the line is ${mark.borderBottomWidth} ${mark.borderBottomStyle} ${mark.borderBottomColor}`,
          )
        const rest = document.querySelector<HTMLElement>(
          '[data-spec="breadcrumb.slash.rest"] [data-slot=link]',
        )!
        if (getComputedStyle(rest).borderBottomColor !== system(rest, 'Canvas'))
          findings.push(`a part at rest has a line: ${getComputedStyle(rest).borderBottomColor}`)

        // the slash is drawn, in the text color
        const separator = document.querySelector<HTMLElement>(
          '[data-spec="breadcrumb.slash.rest"] [data-slot=separator]',
        )!
        const slash = getComputedStyle(separator, '::before')
        if (slash.content !== '"/"' || slash.color !== system(separator, 'CanvasText'))
          findings.push(`the slash is ${slash.content} in ${slash.color}`)
        return findings
      })
      expect(findings).toEqual([])
    })

    test("a progress bar's track is the page with an edge in the text color, and its fill in the selection color", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The progress bars are in the gallery')
      await openWithSystemColors(page, sections({ gallery: ['progress'] }))
      // every bar of the section, of every kind, color, size and orientation, the indeterminate
      // one too: without them the fill is painted as the page and gone. The selection color
      // stands apart from the page in every contrast theme, where in some it is close to the
      // text color, and a progress bar has no thumb to mark its value.
      const findings = await page.locator('section#progress').evaluate((section) => {
        const findings: string[] = []
        const bars = [...section.querySelectorAll<HTMLElement>('[role=progressbar]')]
        if (bars.length < 20) findings.push(`${bars.length} bars`)
        if (!section.querySelector('[role=progressbar][data-state=indeterminate]'))
          findings.push('no indeterminate bar')
        for (const [index, bar] of bars.entries()) {
          const fill = bar.querySelector<HTMLElement>('[data-slot=indicator]')!
          const track = getComputedStyle(bar)
          const filled = getComputedStyle(fill).backgroundColor
          if (track.backgroundColor !== window.systemColor(bar, 'Canvas'))
            findings.push(`bar ${index}: the track is ${track.backgroundColor}`)
          if (!window.hasBorder(bar) || track.borderColor !== window.systemColor(bar, 'CanvasText'))
            findings.push(`bar ${index}: the edge is ${track.borderWidth} ${track.borderColor}`)
          if (filled !== window.systemColor(fill, 'Highlight'))
            findings.push(`bar ${index}: the fill is ${filled}`)
          if (filled === track.backgroundColor)
            findings.push(`bar ${index}: the fill is the track's color`)
        }
        return findings
      })
      expect(findings).toEqual([])
    })

    test('a banner, a skeleton and an empty state stay apart from the page, and a separator keeps its rule, in the text color', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'They are in the gallery')
      await openWithSystemColors(
        page,
        sections({ gallery: ['banner', 'skeleton', 'empty', 'separator'] }),
      )
      // their tints and fills are painted as the page: an edge in the text color takes their
      // place, on every side. A naked empty state has no panel, and no edge.
      const findings = await page.evaluate(() => {
        const findings: string[] = []
        const text = (near: Element) => window.systemColor(near, 'CanvasText')
        const naked = (panel: Element) =>
          panel.closest('figure')?.querySelector('figcaption')?.textContent?.trim() === 'naked'
        const all = [
          ...document.querySelectorAll<HTMLElement>(
            '#banner .banner, #skeleton [aria-busy=true], #empty [data-slot=root]',
          ),
        ]
        const panels = all.filter((panel) => !naked(panel))
        // the naked one's border, which keeps it the others' height, is in the page color
        const nakedOnes = all.filter(naked)
        if (nakedOnes.length !== 1) findings.push(`${nakedOnes.length} naked empty states`)
        for (const panel of nakedOnes)
          if (window.hasBorder(panel) || getComputedStyle(panel).outlineStyle !== 'none')
            findings.push(`the naked empty state has an edge: ${getComputedStyle(panel).border}`)
        for (const kind of ['#banner', '#skeleton', '#empty'])
          if (!panels.some((panel) => panel.closest(kind))) findings.push(`no panel in ${kind}`)
        for (const panel of panels) {
          const style = getComputedStyle(panel)
          if (!window.hasBorder(panel) || style.borderTopColor !== text(panel))
            findings.push(
              `${panel.closest('section')!.id} ${panel.className}: the edge is ${style.borderWidth} ${style.borderStyle} ${style.borderColor}`,
            )
        }
        // the rule of every separator, on the side it is drawn
        const rules = [...document.querySelectorAll<HTMLElement>('#separator [data-slot=border]')]
        if (rules.length < 20) findings.push(`${rules.length} rules`)
        for (const [index, rule] of rules.entries()) {
          const style = getComputedStyle(rule)
          const side = rule.closest('[data-orientation=vertical]')
            ? 'border-inline-start'
            : 'border-top'
          if (
            parseFloat(style.getPropertyValue(`${side}-width`)) < 1 ||
            style.getPropertyValue(`${side}-style`) === 'none' ||
            style.getPropertyValue(`${side}-color`) !== text(rule)
          )
            findings.push(
              `rule ${index}: ${style.getPropertyValue(`${side}-width`)} ${style.getPropertyValue(`${side}-style`)} ${style.getPropertyValue(`${side}-color`)}`,
            )
        }
        return findings
      })
      expect(findings).toEqual([])
    })

    test('an avatar has an edge, a group of them keeps its rims, a chip is a solid dot, a timeline marks the events done or under way and a calendar its chosen day, all in the system colors', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'They are in the gallery')
      await openWithSystemColors(
        page,
        sections({ gallery: ['avatar', 'avatar-group', 'chip', 'timeline', 'calendar'] }),
      )
      const findings = await page.evaluate(() => {
        const findings: string[] = []
        // Each reading puts a probe in the page, which restyles the whole of it: a calendar's
        // thousands of days read each color once for its section, not once for each day.
        const colors = new Map<string, string>()
        const color = (near: Element, name: string) => {
          const key = `${near.closest('[id]')?.id} ${name}`
          let value = colors.get(key)
          if (value === undefined) colors.set(key, (value = window.systemColor(near, name)))
          return value
        }

        // every avatar, with an image or without, is a border in the text color: its fill is gone
        const avatars = [...document.querySelectorAll<HTMLElement>('#avatar [data-slot=root]')]
        if (avatars.length < 28) findings.push(`${avatars.length} avatars`)
        for (const [index, avatar] of avatars.entries()) {
          const style = getComputedStyle(avatar)
          if (!window.hasBorder(avatar) || style.borderTopColor !== color(avatar, 'CanvasText'))
            findings.push(`avatar ${index}: the edge is ${style.borderWidth} ${style.borderColor}`)
        }

        // the avatars of a group are cut out of each other by a rim in the page color, an outline
        const rims = [...document.querySelectorAll<HTMLElement>('#avatar-group [data-slot=base]')]
        if (rims.length < 30) findings.push(`${rims.length} avatars in groups`)
        for (const [index, avatar] of rims.entries()) {
          const style = getComputedStyle(avatar)
          if (
            style.outlineStyle !== 'solid' ||
            parseFloat(style.outlineWidth) < 1 ||
            style.outlineColor !== color(avatar, 'Canvas')
          )
            findings.push(
              `grouped avatar ${index}: the rim is ${style.outlineWidth} ${style.outlineStyle} ${style.outlineColor}`,
            )
        }

        // a chip is the text color, with its count in the page color
        const dots = [...document.querySelectorAll<HTMLElement>('#chip [data-slot=base]')]
        if (dots.length < 20) findings.push(`${dots.length} chips`)
        for (const [index, dot] of dots.entries()) {
          const style = getComputedStyle(dot)
          if (style.backgroundColor !== color(dot, 'CanvasText'))
            findings.push(`chip ${index}: the fill is ${style.backgroundColor}`)
          if (dot.textContent && style.color !== color(dot, 'Canvas'))
            findings.push(`chip ${index}: the count is ${style.color}`)
        }

        // an event done or under way has its indicator in the selection colors, and one to come
        // the page's; the line behind a done event is the selection color, the others gray
        const events = [...document.querySelectorAll<HTMLElement>('#timeline [data-slot=item]')]
        if (events.length < 60) findings.push(`${events.length} events`)
        const states = new Set(events.map((event) => event.dataset.state ?? 'inactive'))
        if (states.size !== 3) findings.push(`states ${[...states].join(', ')}`)
        for (const [index, event] of events.entries()) {
          // an event to come has no state at all
          const state = event.dataset.state ?? 'inactive'
          const marked = state !== 'inactive'
          const indicator = event.querySelector<HTMLElement>('[data-slot=indicator]')!
          const filled = getComputedStyle(indicator).backgroundColor
          if (marked !== (filled === color(indicator, 'Highlight')))
            findings.push(`event ${index} (${state}): the indicator is ${filled}`)
          const line = event.querySelector<HTMLElement>('[data-slot=separator]')
          if (line) {
            // in a reversed timeline the line runs from the event under way too
            const reversed = event
              .closest('figure')
              ?.querySelector('figcaption')
              ?.textContent?.startsWith('reversed')
            const expected =
              state === 'completed' || (state === 'active' && reversed) ? 'Highlight' : 'GrayText'
            const drawn = getComputedStyle(line).backgroundColor
            if (drawn !== color(line, expected))
              findings.push(`event ${index} (${state}): the line is ${drawn}`)
          }
        }

        // a chosen day is in the selection colors, edge too, and every other has the page's edge
        const days = [
          ...document.querySelectorAll<HTMLElement>('#calendar [data-slot=cellTrigger]'),
        ]
        if (days.length < 200) findings.push(`${days.length} days`)
        let chosen = 0
        for (const [index, day] of days.entries()) {
          const style = getComputedStyle(day)
          if (day.hasAttribute('data-selected')) {
            chosen += 1
            if (
              style.backgroundColor !== color(day, 'Highlight') ||
              style.color !== color(day, 'HighlightText') ||
              style.borderTopColor !== color(day, 'Highlight')
            )
              findings.push(
                `day ${index}: chosen, in ${style.backgroundColor} ${style.color} ${style.borderTopColor}`,
              )
          } else {
            if (style.backgroundColor === color(day, 'Highlight'))
              findings.push(`day ${index}: not chosen, in the selection color`)
            if (style.borderTopColor !== color(day, 'Canvas'))
              findings.push(`day ${index}: not chosen, its edge is ${style.borderTopColor}`)
          }
        }
        if (chosen < 10) findings.push(`${chosen} chosen days`)
        return findings
      })
      expect(findings).toEqual([])
    })

    test("a page card's and a call to action's panels keep their edges in the text color, a highlighted card a wider one, and the current page link and anchor differ from the others", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'They are in the gallery')
      await openWithSystemColors(
        page,
        sections({ gallery: ['page-card', 'page-cta', 'page-anchors', 'page-links'] }),
      )
      const findings = await page.evaluate(() => {
        const findings: string[] = []
        const text = (near: Element) => window.systemColor(near, 'CanvasText')
        const caption = (panel: Element) =>
          panel.closest('figure')?.querySelector('figcaption')?.textContent?.trim()
        const outlined = (panel: Element) => {
          const style = getComputedStyle(panel)
          return style.outlineStyle === 'solid' && parseFloat(style.outlineWidth) > 0
        }
        // the panels, not the parts of another component inside them
        const panels = [
          ...document.querySelectorAll<HTMLElement>(
            '#page-card [data-slot=root], #page-cta [data-slot=root]',
          ),
        ].filter((panel) => !panel.parentElement!.closest('[data-slot=root]'))
        // a ghost or naked one has no panel, and its border, which keeps its size, is the page's
        const bare = panels.filter((panel) => ['ghost', 'naked'].includes(caption(panel) ?? ''))
        if (bare.length !== 3) findings.push(`${bare.length} ghost and naked panels`)
        for (const panel of bare)
          if (window.hasBorder(panel)) findings.push(`the ${caption(panel)} one has an edge`)
        const drawn = panels.filter((panel) => !bare.includes(panel))
        if (drawn.length < 20) findings.push(`${drawn.length} panels`)
        for (const panel of drawn) {
          const style = getComputedStyle(panel)
          const name = `${panel.closest('section')!.id} ${caption(panel)}`
          if (!window.hasBorder(panel) || style.borderTopColor !== text(panel))
            findings.push(
              `${name}: the edge is ${style.borderWidth} ${style.borderStyle} ${style.borderColor}`,
            )
          // a highlighted card's edge is two pixels: its border, and an outline inside it. The
          // stylesheet gives every part whose ring is taken off a solid outline of no width.
          if (outlined(panel) && style.outlineColor !== text(panel))
            findings.push(
              `${name}: the outline is ${style.outlineWidth} ${style.outlineStyle} ${style.outlineColor}`,
            )
        }
        const highlighted = drawn.filter(outlined)
        if (highlighted.length !== 7) findings.push(`${highlighted.length} highlighted cards`)
        // the first link of each list is the current one: its box is in the selection colors,
        // and the page link is underlined
        const highlight = window.systemColor(document.body, 'Highlight')
        const boxes = [...document.querySelectorAll('#page-anchors [data-slot=linkLeading]')]
        for (const [index, box] of boxes.entries()) {
          const fill = getComputedStyle(box).backgroundColor
          if ((index === 0) !== (fill === highlight))
            findings.push(`anchor ${index}: its box is ${fill}`)
        }
        const links = [
          ...document.querySelectorAll('#page-links [data-slot=list]'),
        ][0]!.querySelectorAll('[data-slot=link]')
        for (const [index, link] of [...links].entries()) {
          const line = getComputedStyle(link).textDecorationLine
          if ((index === 0) !== (line === 'underline'))
            findings.push(`page link ${index}: its line is ${line}`)
        }
        return findings
      })
      expect(findings).toEqual([])
    })

    test('the panels of a pricing page and a blog keep their edges, a highlighted plan stands apart, and a header and a changelog version keep their lines', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'They are in the gallery')
      await openWithSystemColors(
        page,
        sections({
          gallery: ['pricing-plan', 'blog-post', 'pricing-table', 'header', 'changelog-version'],
        }),
      )
      const findings = await page.evaluate(() => {
        const findings: string[] = []
        const text = (near: Element) => window.systemColor(near, 'CanvasText')
        const captionOf = (part: Element) =>
          part.closest('figure')?.querySelector('figcaption')?.textContent?.trim() ?? ''
        const edged = (part: HTMLElement, name: string) => {
          const style = getComputedStyle(part)
          if (!window.hasBorder(part) || style.borderTopColor !== text(part))
            findings.push(
              `${name}: the edge is ${style.borderWidth} ${style.borderStyle} ${style.borderColor}`,
            )
        }

        // every plan and every post with a panel, in each variant: the soft ones too, whose
        // fill is gone
        const plans = [
          ...document.querySelectorAll<HTMLElement>(
            '#pricing-plan [data-slot=root]:has(> [data-slot=body])',
          ),
        ]
        if (plans.length < 8) findings.push(`${plans.length} plans`)
        for (const plan of plans) edged(plan, `plan ${captionOf(plan)}`)
        const posts = [
          ...document.querySelectorAll<HTMLElement>(
            '#blog-post [data-slot=root]:has(> [data-slot=body])',
          ),
        ]
        const bare = (post: Element) => ['ghost', 'naked'].includes(captionOf(post))
        if (posts.filter(bare).length !== 3)
          findings.push(`${posts.filter(bare).length} bare posts`)
        for (const post of posts)
          if (!bare(post)) edged(post, `post ${captionOf(post)}`)
          else {
            // a post with no panel has none, and the image of one has an edge
            if (window.hasBorder(post)) findings.push(`post ${captionOf(post)} has an edge`)
            const image = post.querySelector<HTMLElement>('[data-slot=header]')
            if (image) edged(image, `the image of the post ${captionOf(post)}`)
          }

        // a highlighted plan, and only it, is outlined inside its edge, two pixels wide: the
        // stylesheet gives an outline of no width to the others, whose ring is taken off
        for (const plan of plans) {
          const style = getComputedStyle(plan)
          const outlined = style.outlineStyle === 'solid' && parseFloat(style.outlineWidth) >= 2
          const highlighted = captionOf(plan).startsWith('highlighted')
          if (outlined !== highlighted)
            findings.push(
              `plan ${captionOf(plan)}: outlined ${style.outlineWidth} ${style.outlineStyle}, highlighted ${highlighted}`,
            )
        }

        // a highlighted tier of the pricing table has an edge at its sides, which the others do
        // not, and the lines between the rows are in the text color
        const tiers = [
          ...document.querySelectorAll<HTMLElement>('#pricing-table th[data-slot=tier]'),
        ]
        const sides = tiers.map((tier) => parseFloat(getComputedStyle(tier).borderLeftWidth) >= 1)
        if (sides.join() !== 'false,true,false') findings.push(`the tiers' sides: ${sides.join()}`)
        for (const cell of document.querySelectorAll<HTMLElement>(
          '#pricing-table td[data-slot=td]',
        )) {
          const style = getComputedStyle(cell)
          if (parseFloat(style.borderBottomWidth) < 1 || style.borderBottomColor !== text(cell)) {
            findings.push(`a cell's line: ${style.borderBottom}`)
            break
          }
        }

        // a header's line under it
        for (const header of document.querySelectorAll<HTMLElement>('#header header')) {
          const style = getComputedStyle(header)
          if (parseFloat(style.borderBottomWidth) < 1 || style.borderBottomColor !== text(header))
            findings.push(`header: the line is ${style.borderBottom}`)
        }

        // a changelog version's dot: its edge, and the dot in it in the text color
        const dots = [
          ...document.querySelectorAll<HTMLElement>('#changelog-version [data-slot=dot]'),
        ]
        if (dots.length < 4) findings.push(`${dots.length} dots`)
        for (const dot of dots) {
          edged(dot, 'a dot')
          const inner = dot.querySelector('[data-slot=dotInner]')!
          if (getComputedStyle(inner).backgroundColor !== text(inner))
            findings.push(`a dot's inside is ${getComputedStyle(inner).backgroundColor}`)
        }
        return findings
      })
      expect(findings).toEqual([])
    })

    test("a navigation menu's flyout and a pagination's buttons keep their edges as borders, and the current link, page and link to the page differ from the others by a border or a line in the selection color", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'They are in the gallery')
      await openWithSystemColors(
        page,
        sections({ gallery: ['navigation-menu', 'pagination', 'link'] }),
      )
      // the flyout opens once the menu is drawn
      await expect(page.locator('#navigation-menu [data-slot=viewport]')).toBeVisible()
      const findings = await page.evaluate(() => {
        const findings: string[] = []
        const highlight = window.systemColor(document.body, 'Highlight')
        const width = (style: CSSStyleDeclaration, side: string) =>
          parseFloat(style.getPropertyValue(`border-${side}-width`))
        // the flyout's panel: a border on every side, and no shadow
        for (const flyout of document.querySelectorAll('#navigation-menu [data-slot=viewport]')) {
          if (!window.hasBorder(flyout)) findings.push('the flyout has no edge')
          if (getComputedStyle(flyout).boxShadow !== 'none')
            findings.push('the flyout has a shadow')
        }
        // the bar of the current link is a border in the selection color, along the foot of a
        // link in a row and along the start of one in a column or in the flyout, and the other
        // links have none
        for (const link of document.querySelectorAll<HTMLElement>(
          '#navigation-menu :is([data-slot=link], [data-slot=childLink])',
        )) {
          const bar = getComputedStyle(link, '::after')
          const current = link.getAttribute('aria-current') === 'page'
          const row = link.closest('[data-orientation]')?.getAttribute('data-orientation')
          const side = row === 'horizontal' && link.dataset.slot === 'link' ? 'bottom' : 'left'
          const drawn =
            bar.content !== 'none' &&
            width(bar, side) >= 2 &&
            bar.getPropertyValue(`border-${side}-color`) === highlight
          if (current !== drawn)
            findings.push(
              `${link.textContent?.trim()}: current ${current}, its bar ${bar.getPropertyValue(`border-${side}`)}`,
            )
        }
        // every button of a pagination has its edge, the ellipsis none, and the current page's
        // is twice as wide, in the selection color
        for (const button of document.querySelectorAll<HTMLElement>(
          '#pagination nav button, #pagination nav [data-type=ellipsis]',
        )) {
          if (!button.checkVisibility()) continue
          const style = getComputedStyle(button)
          const name = button.getAttribute('aria-label') ?? button.textContent?.trim()
          if (button.dataset.type === 'ellipsis') {
            if (window.hasBorder(button)) findings.push('an ellipsis has an edge')
            continue
          }
          if (!window.hasBorder(button)) findings.push(`${name}: no edge`)
          const current = button.getAttribute('aria-current') === 'page'
          const marked =
            width(style, 'top') >= 2 &&
            (style.borderTopColor === highlight || button.matches(':disabled'))
          if (current !== marked)
            findings.push(`${name}: current ${current}, its edge ${style.borderTop}`)
        }
        // the link to the page it is on, the example named current, as Nuxt UI marks a link it
        // is told is active with no attribute: a line twice as thick, in the selection color
        for (const link of document.querySelectorAll<HTMLElement>('#link a')) {
          const style = getComputedStyle(link)
          const current =
            link.closest('figure')?.querySelector('figcaption')?.textContent?.trim() === 'current'
          const marked =
            style.textDecorationColor === highlight &&
            parseFloat(style.textDecorationThickness) >= 2
          if (current !== marked)
            findings.push(
              `${link.textContent?.trim()}: current ${current}, its line ${style.textDecorationThickness} ${style.textDecorationColor}`,
            )
        }
        return findings
      })
      expect(findings).toEqual([])
    })

    test('a segment of a date or a time field has no outline, and the one with the focus is in the selection colors', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The date and time fields are in the gallery')
      await openWithSystemColors(page, sections({ gallery: ['input-date', 'input-time'] }))
      for (const id of ['input-date', 'input-time']) {
        const section = page.locator(`section#${id}`)
        // every size and variant, in both themes, at rest
        expect(await outlinedSegments(section)).toEqual([])
        const segment = section.getByRole('spinbutton').first()
        await segment.focus()
        await expect(segment).toBeFocused()
        // the focus on Highlight under HighlightText, with no outline around it either
        await expectDrawn(segment).toHaveCSS(
          'background-color',
          await segment.evaluate((segment) => window.systemColor(segment, 'Highlight')),
        )
        await expectDrawn(segment).toHaveCSS(
          'color',
          await segment.evaluate((segment) => window.systemColor(segment, 'HighlightText')),
        )
        expect(await outlinedSegments(section)).toEqual([])
      }
    })

    test('a chosen row of a table is in the selection colors, and its text reads on them', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The tables are in the gallery')
      await openWithSystemColors(page, sections({ gallery: ['table'] }))
      const row = page.locator('[data-spec="table.selectable.selected"] tbody tr').first()
      await row.scrollIntoViewIfNeeded()
      // the table spec's chosen row in forced colors: Highlight under HighlightText
      await expectDrawn(row).toHaveCSS(
        'background-color',
        await row.evaluate((row) => window.systemColor(row, 'Highlight')),
      )
      // the line under it in the text color, as under every other row, not in its HighlightText,
      // which is the page's color
      await expectDrawn(row).toHaveCSS(
        'border-block-end-color',
        await row.evaluate((row) => window.systemColor(row, 'CanvasText')),
      )
      // its fields and its status, a tag, at the WCAG's 4.5:1 for text
      for (const text of ['Maya Collins', 'Lisbon', 'All three days', '€420.00', 'paid'])
        expect(
          await paintedContrast(page, row.getByText(text, { exact: true })),
          `${text} reads on the row`,
        ).toBeGreaterThanOrEqual(4.5)

      // a row's action, a button, once its row is chosen
      const withAction = page.getByTestId('table-action').locator('tbody tr').first()
      const edit = withAction.getByRole('button', { name: 'Edit Maya Collins' })
      await withAction.getByRole('checkbox', { name: 'Choose Maya Collins' }).click()
      await expectDrawn(withAction).toHaveAttribute('data-selected', 'true')
      // painted on its Highlight, before its pixels are read
      await expectDrawn(withAction).toHaveCSS(
        'background-color',
        await withAction.evaluate((row) => window.systemColor(row, 'Highlight')),
      )
      expect(await paintedContrast(page, edit), 'Edit reads on the row').toBeGreaterThanOrEqual(4.5)

      // a link in a chosen row, a ULink, which has no part and so keeps the colors the theme gives
      // it there, as the row's text does: in the row's HighlightText, at rest and under the
      // pointer, not in the theme's color for it on Highlight
      const withLinks = page.getByTestId('table-links').locator('tbody tr').first()
      const name = withLinks.getByRole('link', { name: 'Maya Collins', exact: true })
      await withLinks.scrollIntoViewIfNeeded()
      await expectDrawn(withLinks).toHaveAttribute('data-selected', 'true')
      await expectDrawn(withLinks).toHaveCSS(
        'background-color',
        await withLinks.evaluate((row) => window.systemColor(row, 'Highlight')),
      )
      const highlightText = await name.evaluate((link) => window.systemColor(link, 'HighlightText'))
      await page.mouse.move(0, 0)
      await settle(page)
      await expectDrawn(name).toHaveCSS('color', highlightText)
      expect(
        await paintedContrast(page, name),
        'Maya Collins, a link, reads on the row',
      ).toBeGreaterThanOrEqual(4.5)
      await name.hover()
      await settle(page)
      await expectDrawn(name).toHaveCSS('color', highlightText)
      expect(
        await paintedContrast(page, name),
        'Maya Collins, a link, reads on the row under the pointer',
      ).toBeGreaterThanOrEqual(4.5)
    })

    test("the link to the page it is on, in a chosen row of a table, keeps its line twice as thick as another link's, and it shows on the row", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The tables and the links are in the gallery')
      await openWithSystemColors(page, sections({ gallery: ['table', 'link'] }))
      // The gallery's link to the page it is on, the link example named current, put in the
      // chosen row of the table with links as its city, Lisbon, beside the row's link to Maya
      // Collins: the gallery has no such link in a row. The example's text-body is the gallery's
      // size for it, which the row's text does not have.
      const row = page.getByTestId('table-links').locator('tbody tr').first()
      await row.evaluate((row: HTMLTableRowElement) => {
        const example = [...document.querySelectorAll('#link figure')].find(
          (figure) => figure.querySelector('figcaption')?.textContent?.trim() === 'current',
        )!
        const current = example.querySelector('a')!.cloneNode(true) as HTMLElement
        current.classList.remove('text-body')
        current.textContent = 'Lisbon'
        const city = [...row.cells].find((cell) => cell.textContent.trim() === 'Lisbon')!
        city.replaceChildren(current)
      })
      const current = row.getByRole('link', { name: 'Lisbon', exact: true })
      const other = row.getByRole('link', { name: 'Maya Collins', exact: true })
      await row.scrollIntoViewIfNeeded()
      await expectDrawn(row).toHaveAttribute('data-selected', 'true')
      await expectDrawn(row).toHaveCSS(
        'background-color',
        await row.evaluate((row) => window.systemColor(row, 'Highlight')),
      )
      await page.mouse.move(0, 0)
      await settle(page)
      // its line in the row's HighlightText, as its words are, not in link.ts's Highlight, which
      // is the row's color; twice as thick as the other link's, which is its mark there
      const highlightText = await row.evaluate((row) => window.systemColor(row, 'HighlightText'))
      await expectDrawn(current).toHaveCSS('text-decoration-color', highlightText)
      await expectDrawn(current).toHaveCSS('text-decoration-thickness', '2px')
      await expectDrawn(other).toHaveCSS('text-decoration-thickness', '1px')
      // painted on the row: at the WCAG's 3:1 for what shows a control's state, and twice as many
      // rows of pixels as the other's
      const [line, otherLine] = [await paintedLine(current), await paintedLine(other)]
      expect(line.contrast, "Lisbon's line shows on the row").toBeGreaterThanOrEqual(3)
      expect(otherLine.contrast, "Maya Collins's line shows on the row").toBeGreaterThanOrEqual(3)
      expect(line.rows, "Lisbon's line, against Maya Collins's").toBe(2 * otherLine.rows)
    })

    test("a status in a chosen row of a table, a tag, is in the page's colors, and reads", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The tables are in the gallery')
      await openWithSystemColors(page, sections({ gallery: ['table'] }))
      // the table spec's chosen row, paid, and a row chosen by its checkbox, pending
      const chosen = page.locator('[data-spec="table.selectable.selected"] tbody tr').first()
      const withAction = page.getByTestId('table-action').locator('tbody tr').nth(1)
      await withAction.getByRole('checkbox', { name: 'Choose Daniel Brooks' }).click()
      await expectDrawn(withAction).toHaveAttribute('data-selected', 'true')
      await page.mouse.move(0, 0)

      for (const [row, status] of [
        [chosen, 'paid'],
        [withAction, 'pending'],
      ] as const) {
        const tag = row.locator('[data-slot=base]', { hasText: status })
        await tag.scrollIntoViewIfNeeded()
        const [canvas, canvasText] = await tag.evaluate((tag) => [
          window.systemColor(tag, 'Canvas'),
          window.systemColor(tag, 'CanvasText'),
        ])
        // as the browser draws it: its fill, which forced colors paint in Canvas, under
        // CanvasText, not under the row's HighlightText, which is near Canvas
        await expectDrawn(tag).toHaveCSS('background-color', canvas)
        await expectDrawn(tag).toHaveCSS('color', canvasText)
        // as the theme names it, which a browser that forces fewer colors draws: Chromium paints
        // the text of a part in CanvasText, where Firefox leaves it the color it inherits
        const named = await tag.evaluate((tag: HTMLElement) => {
          tag.style.forcedColorAdjust = 'none'
          const { backgroundColor, color } = getComputedStyle(tag)
          tag.style.removeProperty('forced-color-adjust')
          return { backgroundColor, color }
        })
        expect(named, `${status}: the colors the theme names`).toEqual({
          backgroundColor: canvas,
          color: canvasText,
        })
        // painted on its row, at the WCAG's 4.5:1 for text
        expect(
          await paintedContrast(page, row.getByText(status, { exact: true })),
          `${status} reads on the row`,
        ).toBeGreaterThanOrEqual(4.5)
      }
    })

    test('a tag anywhere else keeps the color of what it lies in, a link or a disabled button', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The tags and the buttons are in the gallery')
      await openWithSystemColors(page, sections({ gallery: ['badge', 'button'] }))
      // the gallery's pending tag in every variant with a fill, after the word of a link, as a
      // "new" is, and in a disabled button, as a count is: forced colors draw a link in LinkText
      // and a disabled button in GrayText, and the word of a tag in it takes that color
      const findings = await page.evaluate(() => {
        const findings: string[] = []
        const matrix = document.querySelector('section#badge table')!
        const variants = [...matrix.querySelectorAll('thead th')].map((th) => th.textContent.trim())
        const info = [...matrix.querySelectorAll<HTMLTableRowElement>('tbody tr')].find(
          (row) => row.cells[0]!.textContent.trim() === 'info',
        )!
        const link = document.createElement('a')
        link.href = '#badge'
        link.textContent = 'Docs '
        matrix.before(link)
        const button = document.querySelector('[data-spec="button.secondary.disabled"]')!
        for (const [around, name] of [
          [link, 'LinkText'],
          [button, 'GrayText'],
        ] as const) {
          const color = window.systemColor(around, name)
          const drawn = getComputedStyle(around).color
          if (drawn !== color) findings.push(`${around.localName}: ${drawn}, not ${name}`)
          for (const variant of ['soft', 'subtle', 'solid']) {
            const cell = info.cells[variants.indexOf(variant) + 1]!
            const tag = cell.querySelector('[data-slot=base]')!.cloneNode(true) as HTMLElement
            around.append(tag)
            const word = getComputedStyle(tag).color
            if (word !== color)
              findings.push(`${variant} in ${around.localName}: ${word}, not ${name}`)
            tag.remove()
          }
        }
        link.remove()
        return findings
      })
      expect(findings).toEqual([])
    })

    test('two chosen rows together keep the line between them, in the selection colors', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The tables are in the gallery')
      await openWithSystemColors(page, sections({ gallery: ['table'] }))
      // the table spec's chosen row, and the row under it chosen too
      const rows = page.locator('[data-spec="table.selectable.selected"] tbody tr')
      const [first, second] = [rows.nth(0), rows.nth(1)]
      await second.getByRole('checkbox', { name: 'Choose Daniel Brooks' }).click()
      await expectDrawn(second).toHaveAttribute('data-selected', 'true')
      // the line between them on their Highlight, in its HighlightText, not in the text color,
      // which is near Highlight
      await expectDrawn(first).toHaveCSS(
        'border-block-end-color',
        await first.evaluate((row) => window.systemColor(row, 'HighlightText')),
      )
      // the line under the second, over a row that is not chosen, in the text color
      await expectDrawn(second).toHaveCSS(
        'border-block-end-color',
        await second.evaluate((row) => window.systemColor(row, 'CanvasText')),
      )
    })

    test('a card without its control shows it is checked, in an error and with the focus', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The gallery has the cards with an error')
      await openWithSystemColors(page, sections({ gallery: ['radio-group'] }))
      // An option drawn as a card is a label around its control.
      const morning = page.getByRole('radio', { name: 'Morning' })
      const afternoon = page.getByRole('radio', { name: 'Afternoon' })

      await page.locator('label', { has: morning }).click()
      await expect(morning).toBeChecked()
      // once its colors have changed
      await waitForNoFindings(() => checked(page))

      // An arrow checks the next option while the key is down, as a hand presses it.
      await page.keyboard.down('ArrowRight')
      await expect(afternoon).toBeChecked()
      await page.keyboard.up('ArrowRight')
      expect(await afternoon.evaluate((element) => element.matches(':focus-visible'))).toBe(true)
      await waitForNoFindings(() => checked(page))
    })

    test('an open list and a modal have their edges, and the hovered option its own', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The gallery has the modal and the menus')
      await openWithSystemColors(page, sections({ gallery: ['select', 'modal'] }))

      // a select, and a select menu, with its search
      for (const trigger of [
        page.locator('#select [role=combobox]').first(),
        page.getByTestId('select-menu'),
      ]) {
        await trigger.click()
        // the list that opens over the page, apart from the listboxes the gallery lays on it
        const list = page.locator(
          '[data-reka-popper-content-wrapper] [data-slot=content]:is([role=listbox], :has([role=listbox]))',
        )
        await expect(list).toHaveCount(1)
        await page.keyboard.press('ArrowDown')
        expect(await edges(list)).toEqual([])
        expect(await icons(list)).toEqual([])
        const hovered = list.locator('[role=option][data-highlighted]')
        await expect(hovered).toHaveCount(1)
        // once its colors have changed
        await expect.poll(() => outlinedInHighlight(hovered)).toBe(true)
        await page.keyboard.press('Escape')
        await expect(list).toHaveCount(0)
      }

      await page.getByRole('button', { name: 'Edit registration' }).click()
      const modal = page.getByRole('dialog')
      await expect(modal).toBeVisible()
      expect(await edges(modal)).toEqual([])
      expect(await fieldEdges(modal)).toEqual([])
      expect(await icons(modal)).toEqual([])
      expect(await checked(page)).toEqual([])
    })

    // The parity helper reads the color of an icon drawn as an SVG alone, where the gallery draws
    // its icons as masks, and nothing of the highlighted item or of a disabled one.
    test("a dropdown menu's list and the line between its groups are borders, the highlighted item is outlined in the selection color, a disabled item is gray, and the icons and the tick are in the text color", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The menu is in the gallery')
      await openWithSystemColors(page, sections({ gallery: ['dropdown-menu'] }))
      await page.getByTestId('dropdown-menu').focus()
      await page.keyboard.press('Enter')
      const menu = page.getByRole('menu')
      await expect(menu).toBeVisible()
      expect(await edges(menu)).toEqual([])
      expect(await icons(menu)).toEqual([])
      const highlighted = menu.getByRole('menuitem', { name: 'Rename' })
      await expect(highlighted).toHaveAttribute('data-highlighted')
      // once its colors have changed
      await expect.poll(() => outlinedInHighlight(highlighted)).toBe(true)
      const findings = await menu.evaluate((list) => {
        const findings: string[] = []
        const system = (near: Element, name: string) => window.systemColor(near, name)
        // an icon drawn as a mask is its fill, one drawn as an SVG its color
        const painted = (icon: Element) => {
          const style = getComputedStyle(icon)
          return icon instanceof SVGElement ? style.color : style.backgroundColor
        }
        if (!window.hasBorder(list)) findings.push('the list has no edge')
        // the line under every group but the last
        const group = list.querySelector('[data-slot=group]')!
        const line = getComputedStyle(group)
        if (
          parseFloat(line.borderBottomWidth) < 1 ||
          line.borderBottomStyle !== 'solid' ||
          line.borderBottomColor === system(group, 'Canvas')
        )
          findings.push(
            `the line between the groups is ${line.borderBottomWidth} ${line.borderBottomStyle} ${line.borderBottomColor}`,
          )
        for (const item of list.querySelectorAll<HTMLElement>('[data-slot=item]')) {
          const name = item.querySelector('[data-slot=itemLabel]')!.textContent!.trim()
          const disabled = item.hasAttribute('data-disabled')
          const color = disabled ? 'GrayText' : 'CanvasText'
          if (getComputedStyle(item).color !== system(item, color))
            findings.push(`${name}: the label is ${getComputedStyle(item).color}, not ${color}`)
          for (const icon of item.querySelectorAll(
            '[data-slot=itemLeadingIcon], [data-slot=itemTrailingIcon]',
          ))
            if (painted(icon) !== system(item, color))
              findings.push(`${name}: the ${icon.getAttribute('data-slot')} is ${painted(icon)}`)
          for (const cap of item.querySelectorAll('[data-slot=itemTrailingKbds] kbd')) {
            const style = getComputedStyle(cap)
            if (style.color !== system(item, color))
              findings.push(`${name}: the key ${cap.textContent} is ${style.color}, not ${color}`)
            if (!window.hasBorder(cap))
              findings.push(`${name}: the key ${cap.textContent} has no edge`)
          }
        }
        if (!list.querySelector('[data-slot=itemTrailingIcon]')) findings.push('no tick')
        if (!list.querySelector('[data-slot=item][data-disabled] [data-slot=itemTrailingKbds] kbd'))
          findings.push('no keys on a disabled item')
        return findings
      })
      expect(findings).toEqual([])
    })

    test('a drawer keeps its edge on the sides that face the page, its handle has one in the text color, and its icons are painted', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The drawers are in the gallery')
      // the drawers held open in place, one along each side, one with a close button, and one inset
      await openWithSystemColors(page, sections({ open: ['drawer'] }))
      const findings = await page.evaluate(() => {
        const findings: string[] = []
        // the side that faces the page, by the side of the screen a drawer opens from
        const facing: Record<string, string> = {
          bottom: 'top',
          top: 'bottom',
          left: 'right',
          right: 'left',
        }
        const drawers = [...document.querySelectorAll<HTMLElement>('#drawer [data-vaul-drawer]')]
        if (drawers.length !== 5) findings.push(`${drawers.length} drawers`)
        for (const drawer of drawers) {
          const direction = drawer.dataset.vaulDrawerDirection!
          const name = `${direction}${drawer.closest('.gallery-open--inset') ? ', inset' : ''}`
          const text = window.systemColor(drawer, 'CanvasText')
          const style = getComputedStyle(drawer)
          const sides = drawer.closest('.gallery-open--inset')
            ? ['top', 'right', 'bottom', 'left']
            : [facing[direction]!]
          for (const side of sides) {
            const [width, kind, color] = ['width', 'style', 'color'].map((property) =>
              style.getPropertyValue(`border-${side}-${property}`),
            )
            if (parseFloat(width!) < 1 || kind !== 'solid' || color !== text)
              findings.push(`${name}: the ${side} edge is ${width} ${kind} ${color}`)
          }
          const handle = drawer.querySelector('[data-slot=handle]')
          if (!handle || !window.hasBorder(handle)) findings.push(`${name}: the handle has no edge`)
          else if (getComputedStyle(handle).borderTopColor !== text)
            findings.push(`${name}: the handle's edge is ${getComputedStyle(handle).borderColor}`)
        }
        return findings
      })
      expect(findings).toEqual([])
      const drawers = page.locator('#drawer')
      expect(await edges(drawers)).toEqual([])
      expect(await icons(drawers)).toEqual([])
    })

    test("a menu's list and a listbox keep their edges and the lines between their groups as borders, the highlighted item is outlined, a disabled one is gray, and a chosen row of a tree is in the selection colors", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The menus are in the gallery')
      /** What is wrong with the lists, the items and the rows within a part of the page. */
      const listFindings = (within: Locator) =>
        within.evaluate((root) => {
          const findings: string[] = []
          const name = (element: Element) =>
            `${element.closest('section[id]')?.id} ${element.getAttribute('role')} ${element.textContent?.trim().slice(0, 20)}`
          const border = (what: string, element: Element) => {
            if (!window.hasBorder(element)) {
              const style = getComputedStyle(element)
              findings.push(
                `${what}: the edge is ${style.borderWidth} ${style.borderStyle} ${style.borderColor}`,
              )
            }
          }
          // each list in its edge, and a line between two of its groups
          const lists = root.querySelectorAll('[role=menu], [data-slot=root]:has(> [role=listbox])')
          for (const list of lists) {
            border(name(list), list)
            const groups = [...list.querySelectorAll('[data-slot=group]')]
            for (const [index, group] of groups.slice(0, -1).entries()) {
              const below = getComputedStyle(group).borderBottomStyle
              const above = getComputedStyle(groups[index + 1]!).borderTopStyle
              if (below !== 'solid' && above !== 'solid')
                findings.push(`${name(list)}: no line under group ${index + 1}`)
            }
          }
          // a line in a group, a separator
          for (const separator of root.querySelectorAll('[data-slot=separator]')) {
            const style = getComputedStyle(separator)
            if (parseFloat(style.borderBottomWidth) < 1 || style.borderBottomStyle !== 'solid')
              findings.push(`${name(separator)}: the separator is ${style.borderBottom}`)
          }
          // the highlighted item, outlined in the selection color, and a disabled one, gray
          const items = root.querySelectorAll(
            '[role^=menuitem][data-highlighted], [role^=menuitem].demo-highlighted, [role=option][data-highlighted]:not([data-disabled])',
          )
          if (items.length === 0 && root.querySelector('[role=menu], [role=listbox]'))
            findings.push('no item is highlighted')
          for (const item of items) {
            const edge = getComputedStyle(item, '::before').borderTopColor
            if (edge !== window.systemColor(item, 'Highlight'))
              findings.push(`${name(item)}: the highlighted item's edge is ${edge}`)
          }
          for (const item of root.querySelectorAll('[role^=menuitem][data-disabled]')) {
            const color = getComputedStyle(item).color
            if (color !== window.systemColor(item, 'GrayText'))
              findings.push(`${name(item)}: the disabled item is ${color}`)
          }
          // a chosen row of a tree, in the selection's colors
          for (const row of root.querySelectorAll('[role=treeitem][aria-selected=true]')) {
            const fill = getComputedStyle(row).backgroundColor
            const color = getComputedStyle(row).color
            const disabled = row.hasAttribute('data-disabled')
            const [on, text] = disabled ? ['GrayText', 'Canvas'] : ['Highlight', 'HighlightText']
            if (fill !== window.systemColor(row, on) || color !== window.systemColor(row, text))
              findings.push(`${name(row)}: the chosen row is ${color} on ${fill}`)
          }
          return findings
        })

      // the context menus held open in place, each with its first item highlighted
      await openWithSystemColors(page, sections({ open: ['context-menu'] }))
      const menus = page.locator('#context-menu')
      // inert, as each is a picture: hidden from the roles Playwright finds
      await expect(menus.locator('[role=menu]')).toHaveCount(5)
      expect(await listFindings(menus)).toEqual([])
      expect(await edges(menus)).toEqual([])
      expect(await icons(menus)).toEqual([])

      // the listboxes, the command palettes and the trees of the gallery
      await openWithSystemColors(
        page,
        sections({ gallery: ['listbox', 'command-palette', 'tree'] }),
      )
      for (const id of ['#listbox', '#command-palette', '#tree']) {
        const section = page.locator(id)
        expect(await listFindings(section), id).toEqual([])
        expect(await icons(section), id).toEqual([])
      }

      // a row of a tree under the pointer, outlined in the selection color
      const row = page.getByTestId('tree').getByRole('treeitem', { name: 'index.vue' })
      await row.hover()
      await expect
        .poll(() =>
          row.evaluate(
            (row) =>
              getComputedStyle(row, '::before').borderTopColor ===
              window.systemColor(row, 'Highlight'),
          ),
        )
        .toBe(true)
    })

    /**
     * Opens the gallery's context menu with a right click, on the page given, and finds an item
     * of it by its label.
     */
    async function openContextMenu(page: Page, path: string) {
      await openWithSystemColors(page, path)
      await page.getByTestId('open-context-menu').click({ button: 'right' })
      const menu = page.getByRole('menu').first()
      await expect(menu).toBeVisible()
      return (name: string) => menu.locator('[role^=menuitem]', { hasText: name })
    }

    /** Whether an item's fill, which forced colors paint as the page, is outlined. */
    const outlined = (item: Locator) =>
      item.evaluate(
        (item) =>
          getComputedStyle(item, '::before').borderTopColor ===
          window.systemColor(item, 'Highlight'),
      )

    test("a context menu's link to the page it is on is outlined in the selection color, as its fill is gone", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The context menu is in the gallery')
      // on the gallery, the page its link goes to
      const item = await openContextMenu(page, '/')
      // the link to the gallery, with neither the pointer nor the keys on it
      const link = item('Open the registration')
      await expect(link).not.toHaveAttribute('data-highlighted')
      expect(await outlined(link)).toBe(true)
    })

    test("a context menu's item whose submenu is open is outlined in the selection color, as its fill is gone", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The context menu is in the gallery')
      const item = await openContextMenu(page, sections({ gallery: ['context-menu'] }))
      const parent = item('Send the ticket')
      await parent.hover()
      await expect(page.getByRole('menu')).toHaveCount(2)
      await expect(parent).toHaveAttribute('data-state', 'open')
      // Reka keeps the item of a submenu the pointer or the keys open highlighted, which is
      // outlined on its own; one its open prop opens is not, as the item reads without it here
      const edge = await parent.evaluate((item) => {
        item.removeAttribute('data-highlighted')
        return (
          getComputedStyle(item, '::before').borderTopColor ===
          window.systemColor(item, 'Highlight')
        )
      })
      expect(edge).toBe(true)
    })

    // The parity helper takes an outline for an edge, where these specs keep a border, and reads
    // no key cap of a tooltip, no fill, no icon drawn as a mask and no focus ring.
    test('a tooltip, a toast and a popover that opens keep their edges as borders, and a toast its kind without its color', async ({
      page,
    }, testInfo) => {
      test.skip(
        playground(testInfo) !== 'nuxt',
        'The popovers, tooltips and toasts are in the gallery',
      )
      await openWithSystemColors(page, sections({ gallery: ['tooltip', 'toast', 'popover'] }))
      await painted(page.locator('#toast'))
      await settle(page)
      const findings = await page.evaluate(() => {
        const findings: string[] = []
        const system = (near: Element, name: string) => window.systemColor(near, name)
        const border = (what: string, element: Element | null) => {
          if (!element) findings.push(`${what}: not drawn`)
          else if (!window.hasBorder(element)) {
            const style = getComputedStyle(element)
            findings.push(
              `${what}: the edge is ${style.borderWidth} ${style.borderStyle} ${style.borderColor}`,
            )
          }
        }

        // a tooltip's tip, and each key cap in it, which keeps its own edge
        const tip = document.querySelector('[data-spec="tooltip.tip.open"] [data-slot=content]')
        border('tooltip', tip)
        const caps = [...(tip?.querySelectorAll('kbd') ?? [])]
        if (caps.length === 0) findings.push('tooltip: no key cap')
        for (const cap of caps) border(`tooltip's key cap ${cap.textContent}`, cap)

        // each kind of toast in its edge, its bar gone with its fill, and its kind in an icon of
        // its own and in its title, both in the text color: a mask by its fill, an SVG by its color
        const images = new Map<string, string>()
        for (const kind of ['success', 'info', 'warning', 'danger', 'neutral']) {
          const toast = document.querySelector(`[data-spec="toast.${kind}.open"]`)
          border(`toast ${kind}`, toast)
          if (!toast) continue
          const bar = getComputedStyle(toast, '::before')
          if (
            bar.content !== 'none' &&
            ![system(toast, 'Canvas'), 'rgba(0, 0, 0, 0)'].includes(bar.backgroundColor)
          )
            findings.push(`toast ${kind}: the bar is ${bar.backgroundColor}`)
          const title = toast.querySelector('[data-slot=title]')
          if (!title) findings.push(`toast ${kind}: no title`)
          else if (getComputedStyle(title).color !== system(title, 'CanvasText'))
            findings.push(`toast ${kind}: the title is ${getComputedStyle(title).color}`)
          const icon = toast.querySelector<HTMLElement>('[data-slot=icon]')
          if (!icon) {
            findings.push(`toast ${kind}: no icon`)
            continue
          }
          const style = getComputedStyle(icon)
          const painted = icon instanceof SVGElement ? style.color : style.backgroundColor
          if (painted !== system(icon, 'CanvasText'))
            findings.push(`toast ${kind}: the icon is ${painted}`)
          if (kind !== 'neutral') images.set(kind, style.maskImage)
        }
        if (new Set(images.values()).size !== images.size)
          findings.push(`the status kinds share an icon: ${[...images.keys()].join(', ')}`)
        // a status toast passed no icon draws its kind's own after its content, in the text color
        for (const color of ['success', 'info', 'warning', 'error']) {
          const toast = document.querySelector(`#toast [data-own-icon="${color}"]`)!
          const icon = getComputedStyle(toast, '::after')
          if (icon.content === 'none') findings.push(`toast ${color} without an icon: none`)
          else if (icon.backgroundColor !== system(toast, 'CanvasText'))
            findings.push(`toast ${color} without an icon: the icon is ${icon.backgroundColor}`)
        }
        return findings
      })
      expect(findings).toEqual([])

      // a popover that opens keeps its edge while the focus is on it, which Nuxt UI hides the
      // browser's outline of, and the field in it keeps its own
      await page.getByRole('button', { name: 'Rename' }).click()
      // Reka names the popover by its trigger
      const popover = page.getByRole('dialog', { name: 'Rename' })
      await expect(popover).toBeVisible()
      await popover.focus()
      await expect(popover).toBeFocused()
      await settle(page)
      expect(await popover.evaluate((element) => window.hasBorder(element))).toBe(true)
      expect(await fieldEdges(popover)).toEqual([])
    })

    test("a popover's panel, a slideover's window and its header's line are borders, and its close button keeps its focus ring", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The popover and the slideover are in the gallery')
      await openWithSystemColors(page, sections({ open: ['popover', 'slideover'] }))
      const panel = page.locator('[data-spec="popover.panel.open"] [data-slot=content]')
      expect(await panel.evaluate((element) => window.hasBorder(element))).toBe(true)
      const slideover = page.locator('[data-spec="slideover.window.open"] [role=dialog]')
      // the close button with the focus, as the gallery draws it: the window held open takes none
      await slideover
        .locator('[data-slot=close]')
        .evaluate((close) => close.classList.add('demo-focus'))
      await settle(page)
      const findings = await slideover.evaluate((dialog) => {
        const findings: string[] = []
        if (!window.hasBorder(dialog)) findings.push('the window has no border')
        const header = dialog.querySelector('[data-slot=header]')!
        const line = getComputedStyle(header)
        if (
          parseFloat(line.borderBottomWidth) < 1 ||
          line.borderBottomStyle !== 'solid' ||
          line.borderBottomColor === window.systemColor(header, 'Canvas')
        )
          findings.push(
            `the header's line is ${line.borderBottomWidth} ${line.borderBottomStyle} ${line.borderBottomColor}`,
          )
        const close = dialog.querySelector('[data-slot=close]')!
        const ring = getComputedStyle(close)
        if (
          parseFloat(ring.outlineWidth) < 1 ||
          ring.outlineStyle !== 'solid' ||
          ring.outlineColor === window.systemColor(close, 'Canvas')
        )
          findings.push(
            `the close button's focus ring is ${ring.outlineWidth} ${ring.outlineStyle} ${ring.outlineColor}`,
          )
        return findings
      })
      expect(findings).toEqual([])
    })
  })
}
