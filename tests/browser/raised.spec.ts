import { expect, test, type Page } from '@playwright/test'
import { expectDrawn, open, playground, sections } from './pages.ts'

/*
 * The raised color is the fill of the neutral tag and of Nuxt UI's neutral avatar without an
 * image, and of many a panel and control. On a fill of that color the two would lose their shape,
 * so there, and only there, they have a thin edge, inside their size. The gallery's bg-raised
 * section has an example of each fill of the raised color, holding the two and an avatar with an
 * image, and examples of other fills inside a raised panel: each example says which it is by
 * data-raised, or, where it changes with the state, by the state of the tab or the timeline's step
 * the part is in.
 */

/**
 * A part of an example: a neutral tag, a badge or a tag field's, an avatar without an image or one
 * with an image.
 */
interface Part {
  kind: 'tag' | 'avatar' | 'image'
  /** Where it is: the example's row and caption and, for one the component draws, its slot. */
  where: string
  /** Whether it lies on the raised color, as its example says. */
  raised: boolean
  /** Its fill, and the fill drawn under its middle. */
  fill: string
  behind: string
  /**
   * Whether the fill under it is its own color, opaque or not, as a soft field's raised color at
   * 60%, which counts as raised wherever it lies.
   */
  onFill: boolean
  /** The edge it shows against what it lies on, a border or an outline inside it, or none. */
  edge: string | null
  /** Its outline, as computed, for what forced colors draw. */
  outline: string
  width: number
  height: number
  /** Whether it is one of the parts the gallery puts in each example, not the component's own. */
  given: boolean
}

/** The parts of every example of the bg-raised section. */
function partsOf(page: Page): Promise<Part[]> {
  return page.locator('#raised figure[data-raised]').evaluateAll((figures) => {
    const clear = (color: string) =>
      color === 'transparent' || /^rgba\((?:[^,]+,){3}\s*0\)$|\/\s*0\)$/.test(color)
    // A color made opaque, as the bytes of the sRGB pixel the browser paints it in, so that a fill
    // and the same fill at some opacity read as one color, whatever notation each is computed in
    const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
    const opaque = (color: string) => {
      canvas.fillStyle = `rgb(from ${color} r g b / 1)`
      canvas.fillRect(0, 0, 1, 1)
      return canvas.getImageData(0, 0, 1, 1).data.slice(0, 3).join(' ')
    }
    // The fill drawn under the part's middle: the first of the elements there, under the part,
    // with a fill, or with one drawn before it, as a menu item and a pill's tab draw theirs. Its
    // ancestors would miss a field's, which the avatar lies over beside it. The browser lists only
    // what takes the pointer there, and a fill can let it through, as a page card's spotlight,
    // which lies over the card under its content: while the fills are read, every element takes it.
    const reading = document.createElement('style')
    reading.textContent = '* { pointer-events: auto !important; }'
    document.head.append(reading)
    const behindOf = (part: Element) => {
      const box = part.getBoundingClientRect()
      const stack = document.elementsFromPoint(box.x + box.width / 2, box.y + box.height / 2)
      for (const under of stack) {
        if (under === part || part.contains(under)) continue
        const fill = getComputedStyle(under).backgroundColor
        if (!clear(fill)) return fill
        const before = getComputedStyle(under, '::before')
        if (before.content !== 'none' && !clear(before.backgroundColor))
          return before.backgroundColor
      }
      return getComputedStyle(document.body).backgroundColor
    }
    const edgeOf = (part: Element, behind: string) => {
      const style = getComputedStyle(part)
      const sides = ['top', 'right', 'bottom', 'left']
      const shows = (color: string) => !clear(color) && color !== behind
      if (
        sides.every(
          (side) =>
            parseFloat(style.getPropertyValue(`border-${side}-width`)) >= 1 &&
            style.getPropertyValue(`border-${side}-style`) === 'solid' &&
            shows(style.getPropertyValue(`border-${side}-color`)),
        )
      )
        return `border ${style.borderTopWidth} ${style.borderTopColor}`
      // an outline drawn inside the part, which takes no room
      if (
        parseFloat(style.outlineWidth) >= 1 &&
        style.outlineStyle === 'solid' &&
        parseFloat(style.outlineOffset) <= -parseFloat(style.outlineWidth) &&
        shows(style.outlineColor)
      )
        return `outline ${style.outlineWidth} ${style.outlineColor}`
      return null
    }
    // Whether the part lies on the raised color: as its example says, or, for a pill's tabs, on
    // the current one, and for a timeline, on a step not done or under way, which are in its color
    const raisedOf = (part: Element) => {
      const mark = part.closest<HTMLElement>('[data-raised]')!.dataset.raised
      if (mark !== 'state') return mark === 'on'
      const tab = part.closest('[role=tab]')
      if (tab) return tab.getAttribute('data-state') === 'active'
      return !part.closest('[data-state=completed], [data-state=active]')
    }
    // An avatar is a circle around its initials, its icon or its image, or a part a component
    // names as its avatar, as a file upload's tile
    const circle = (element: Element) =>
      parseFloat(getComputedStyle(element).borderRadius) > 999 ||
      /avatar$/i.test((element as HTMLElement).dataset.slot ?? '')
    const parts = figures.flatMap((figure) => {
      const where = `${figure.parentElement!.previousElementSibling!.textContent!.trim()}, ${figure.querySelector('figcaption')!.textContent!.trim()}`
      const tags = [
        ...figure.querySelectorAll(
          '[data-slot=label], [data-slot=itemText], [data-slot=tagsItemText]',
        ),
      ]
        .filter((label) => label.textContent!.trim() === 'Draft')
        .map((label) => ({ kind: 'tag' as const, element: label.parentElement! }))
      const avatars = [...figure.querySelectorAll('[data-slot=fallback], [data-slot=icon]')]
        .map((inside) => inside.parentElement!)
        .filter(circle)
        .map((element) => ({ kind: 'avatar' as const, element }))
      const images = [...figure.querySelectorAll('img')]
        .map((image) => image.parentElement!)
        .filter(circle)
        .map((element) => ({ kind: 'image' as const, element }))
      // the pricing table draws its plans twice, as a table and as a list, and shows one
      const shown = [...tags, ...avatars, ...images].filter(({ element }) =>
        element.checkVisibility(),
      )
      return shown.map(({ kind, element }) => {
        element.scrollIntoView({ block: 'center' })
        const style = getComputedStyle(element)
        const behind = behindOf(element)
        const slot = (element as HTMLElement).dataset.slot
        return {
          kind,
          where: slot && slot !== 'base' && slot !== 'root' ? `${where}, ${slot}` : where,
          raised: raisedOf(element),
          fill: style.backgroundColor,
          behind,
          onFill: opaque(style.backgroundColor) === opaque(behind),
          edge: edgeOf(element, behind),
          outline: `${style.outlineWidth} ${style.outlineStyle}`,
          width: element.getBoundingClientRect().width,
          height: element.getBoundingClientRect().height,
          given: !!element.closest('[data-testid=neutral-parts]'),
        }
      })
    })
    reading.remove()
    return parts
  })
}

/** The size of each kind of the parts the gallery gives, as a list of the sizes found. */
function sizesOf(parts: Part[]) {
  const sizes: Record<string, string[]> = {}
  for (const { kind, width, height } of parts.filter((part) => part.given))
    sizes[kind] = [...new Set([...(sizes[kind] ?? []), `${width}x${height}`])]
  return sizes
}

/** A part of the list for a finding: where it is and what it shows. */
const named = ({ kind, where, fill, behind, edge }: Part) =>
  `${kind} in ${where}: ${fill} on ${behind}, edge ${edge}`

/** The examples, by where they are, so that a missing one fails by its name. */
const whereOf = (parts: Part[]) => [...new Set(parts.map((part) => part.where))].sort()

for (const colorScheme of ['dark', 'light'] as const) {
  test.describe(`on a ${colorScheme} system`, () => {
    test.use({ colorScheme })

    test('a neutral tag and an avatar without an image have an edge exactly where they lie on the raised color, and keep their colors and their size', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The examples are in the gallery')
      await open(page, sections({ gallery: ['raised'] }))
      const parts = await partsOf(page)
      const on = parts.filter((part) => part.raised)
      const off = parts.filter((part) => !part.raised)

      // every fill of the raised color is in the examples, with the parts it draws itself, and
      // every fill of another color inside a raised panel the review named
      expect(whereOf(on.filter((part) => part.kind !== 'image'))).toEqual(
        expect.arrayContaining([
          'alert, neutral, soft, an avatar of its own, avatar',
          'banner, neutral',
          'blog post, soft, its badge and its author, avatar',
          'blog post, soft, its badge and its author, badge',
          'call to action, soft',
          'card, a ghost input menu of several values on a soft card, tagsItem',
          'card, a ghost page card on a soft card',
          'card, a ghost tag field on a soft card, item',
          'card, a naked empty state on a soft card, its avatar, avatar',
          'card, a soft input on a soft card, leadingAvatar',
          'card, a solid toggle group at rest on a soft card, leadingAvatar',
          'card, an outlined button at rest on a soft card, leadingAvatar',
          'card, soft',
          'control, a neutral soft button, leadingAvatar',
          'control, a neutral subtle button, leadingAvatar',
          "control, a neutral tag's avatar, leadingAvatar",
          'control, a soft input, leadingAvatar',
          'control, a subtle input, leadingAvatar',
          'control, a subtle select menu, itemLeadingAvatar',
          'control, pill tabs, the current one, leadingAvatar',
          'empty state, soft',
          'page card, soft',
          'pricing plan, soft, a neutral badge of its own',
          'pricing plan, soft, a neutral badge of its own, badge',
          "pricing table, a highlighted plan's column, its neutral badge, tierBadge",
          'timeline, on a soft card, the steps done and under way in its color, indicator',
        ]),
      )
      expect(whereOf(off.filter((part) => part.kind !== 'image'))).toEqual(
        expect.arrayContaining([
          'control, pill tabs, the current one, leadingAvatar',
          'off the raised color, a file upload on a soft card, a file of text in it, fileLeadingAvatar',
          'off the raised color, a ghost input at rest, leadingAvatar',
          'off the raised color, a ghost tag field at rest, item',
          "off the raised color, a soft tag field, its tags on the field's color, item",
          'off the raised color, a soft toggle group at rest, leadingAvatar',
          'off the raised color, a soft page card with a spotlight',
          'off the raised color, a solid button on a soft card, leadingAvatar',
          'off the raised color, an outlined card',
          'off the raised color, an outlined card on a soft card',
          'off the raised color, an outlined input on a soft card, leadingAvatar',
          'off the raised color, an outlined select menu on a soft card, itemLeadingAvatar',
          'timeline, on a soft card, the steps done and under way in its color, indicator',
        ]),
      )

      // on the raised color, the tag and the avatar lie on their own fill, with an edge
      expect
        .soft(on.filter((part) => part.kind !== 'image' && (!part.onFill || !part.edge)).map(named))
        .toEqual([])
      // an avatar with an image keeps none
      expect.soft(on.filter((part) => part.kind === 'image' && part.edge).map(named)).toEqual([])
      // on any other fill, nothing has one, even inside a raised panel, and no part said to be
      // off the raised color lies on it
      expect.soft(off.filter((part) => part.edge).map(named)).toEqual([])
      expect.soft(off.filter((part) => part.kind !== 'image' && part.onFill).map(named)).toEqual([])

      // the same parts have the same fill and size on the raised color and off it
      expect(sizesOf(on)).toEqual(sizesOf(off))
      for (const kind of ['tag', 'avatar'] as const) {
        const fills = (list: Part[]) => [
          ...new Set(list.filter((part) => part.given && part.kind === kind).map((p) => p.fill)),
        ]
        expect(fills(on), kind).toEqual(fills(off))
      }
    })

    test('in forced colors, a neutral tag on the raised color has one edge, as every tag, and an avatar without an image keeps its own', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The examples are in the gallery')
      await page.emulateMedia({ forcedColors: 'active' })
      await open(page, sections({ gallery: ['raised'] }))
      const parts = await partsOf(page)
      // every tag is outlined by its border in forced colors, and no outline doubles it
      for (const part of parts.filter((part) => part.kind === 'tag')) {
        expect(part.edge, part.where).toMatch(/^border 1px/)
        expect(part.outline, part.where).toMatch(/^0px|none$/)
      }
      // the avatar's edge stays where its fill is gone, on the raised fills
      for (const part of parts.filter((part) => part.raised && part.kind === 'avatar'))
        expect(part.edge, part.where).toMatch(/^border 1px/)
      expect(sizesOf(parts.filter((part) => part.raised))).toEqual(
        sizesOf(parts.filter((part) => !part.raised)),
      )
    })

    test("an avatar without an image in a table's pinned cell has the edge its row's fill gives, as in the row's other cells: under the pointer, not at rest or once chosen", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The examples are in the gallery')
      await open(page, sections({ gallery: ['raised', 'table'] }))
      // A pinned cell has a fill of its own, over its row, which is the row's: the page color at
      // rest, the raised color under the pointer, the selection color once chosen. The gallery's
      // avatar without an image goes into the cells pinned at the start and at the end of a row,
      // and into a cell between them, which has no fill of its own.
      const table = page.getByTestId('table-pinned')
      await table.scrollIntoViewIfNeeded()
      const row = table.locator('tbody tr').nth(1)
      await row.evaluate((row) => {
        const avatar = document.querySelector(
          '#raised [data-testid=neutral-parts] [data-slot=fallback]',
        )!.parentElement!
        for (const cell of [row.firstElementChild!, row.children[1]!, row.lastElementChild!]) {
          const copy = avatar.cloneNode(true) as HTMLElement
          copy.dataset.copy = ''
          cell.append(copy)
        }
      })
      const edges = () =>
        row.evaluate((row) =>
          [...row.querySelectorAll('[data-copy]')].map(
            (avatar) =>
              `pinned ${avatar.closest('td')!.dataset.pinned}: ${getComputedStyle(avatar).borderTopWidth}`,
          ),
        )

      await expect
        .poll(edges)
        .toEqual(['pinned left: 0px', 'pinned false: 0px', 'pinned right: 0px'])

      await row.locator(':scope > td').nth(1).hover()
      await expect
        .poll(edges)
        .toEqual(['pinned left: 1px', 'pinned false: 1px', 'pinned right: 1px'])

      // chosen, with the pointer still on the row
      await row.getByRole('checkbox').click()
      await expectDrawn(row).toHaveAttribute('data-selected', 'true')
      await expect
        .poll(edges)
        .toEqual(['pinned left: 0px', 'pinned false: 0px', 'pinned right: 0px'])
    })

    test("an avatar in a ghost field has the edge exactly while the field's own fill is raised: with the pointer on the field or the focus in it, not with the pointer on the avatar alone", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The examples are in the gallery')
      await open(page, sections({ gallery: ['raised'] }))
      // The avatar lies over the field's input, beside its value, and takes the pointer itself:
      // the input, which has the fill, is then not under the pointer
      const field = page.locator('#raised figure', {
        has: page.locator('figcaption', { hasText: /^a ghost input at rest$/ }),
      })
      const input = field.locator('input')
      const avatar = field.locator('[data-slot=leadingAvatar]')
      await field.scrollIntoViewIfNeeded()
      const state = () =>
        avatar.evaluate((avatar) => {
          const fill = getComputedStyle(
            avatar.closest('[data-slot=root]')!.querySelector('[data-slot=base]')!,
          ).backgroundColor
          const own = getComputedStyle(avatar).backgroundColor
          return `${fill === own ? 'on its own fill' : `on ${fill}`}, edge ${getComputedStyle(avatar).borderTopWidth}`
        })
      const clear = 'on rgba(0, 0, 0, 0), edge 0px'
      const raised = 'on its own fill, edge 1px'

      await expect.poll(state).toBe(clear)

      await avatar.hover()
      await expect.poll(state).toBe(clear)

      const { width, height } = (await input.boundingBox())!
      await input.hover({ position: { x: width - 8, y: height / 2 } })
      await expect.poll(state).toBe(raised)

      await input.focus()
      await page.mouse.move(0, 0)
      await expect.poll(state).toBe(raised)
    })

    test("a neutral tag in a ghost tag field has the edge exactly while the field's fill is raised: with the pointer on the field or the focus in it", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The examples are in the gallery')
      await open(page, sections({ gallery: ['raised'] }))
      // The field's tags lie in it, on its fill
      const field = page.locator('#raised figure', {
        has: page.locator('figcaption', { hasText: /^a ghost tag field at rest$/ }),
      })
      const input = field.locator('[data-slot=input]')
      const tag = field.locator('[data-slot=item]')
      await field.scrollIntoViewIfNeeded()
      const state = () =>
        tag.evaluate((tag) => {
          const fill = getComputedStyle(tag.parentElement!).backgroundColor
          const style = getComputedStyle(tag)
          return `${fill === style.backgroundColor ? 'on its own fill' : `on ${fill}`}, edge ${style.outlineStyle === 'solid' ? style.outlineWidth : '0px'}`
        })
      const clear = 'on rgba(0, 0, 0, 0), edge 0px'
      const raised = 'on its own fill, edge 1px'

      await expect.poll(state).toBe(clear)

      const { width, height } = (await input.boundingBox())!
      await input.hover({ position: { x: width - 8, y: height / 2 } })
      await expect.poll(state).toBe(raised)

      await input.focus()
      await page.mouse.move(0, 0)
      await expect.poll(state).toBe(raised)
    })
  })
}
