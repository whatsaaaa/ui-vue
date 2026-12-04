import { expect, test, type Locator } from '@playwright/test'
import { open, playground } from './pages.ts'

/*
 * The raised color is the fill of the neutral tag and of Nuxt UI's neutral avatar without an
 * image, and of the subtle and soft panels. On such a panel the two would lose their shape, so
 * there they have a thin edge, inside their size. The gallery's bg-raised section has an example
 * of each panel drawn on the raised color, holding the two and an avatar with an image, and
 * examples off it: each example says which it is by data-raised.
 */

/** A part of an example: a tag, an avatar without an image or one with an image. */
interface Part {
  kind: 'tag' | 'initials' | 'image'
  /** Where it is: the example's caption and, for one the component draws, its slot. */
  where: string
  /** Its fill, and the first fill behind it. */
  fill: string
  behind: string
  /** The edge it shows against what it lies on, a border or an outline inside it, or none. */
  edge: string | null
  /** Its outline and its border, as computed, for what forced colors draw. */
  outline: string
  border: string
  width: number
  height: number
  /** Whether it is one of the parts the gallery puts in each example, not the component's own. */
  given: boolean
}

/** The parts of every example on the raised color, or off it. */
function partsOf(examples: Locator): Promise<Part[]> {
  return examples.evaluateAll((figures) => {
    const clear = (color: string) =>
      color === 'transparent' || /^rgba\((?:[^,]+,){3}\s*0\)$|\/\s*0\)$/.test(color)
    const behindOf = (part: Element) => {
      let behind = 'rgba(0, 0, 0, 0)'
      for (let under = part.parentElement; under && clear(behind); under = under.parentElement)
        behind = getComputedStyle(under).backgroundColor
      return behind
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
    return figures.flatMap((figure) => {
      // the row's label, the component, and the example's caption
      const caption = `${figure.parentElement!.previousElementSibling!.textContent!.trim()}, ${figure.querySelector('figcaption')!.textContent!.trim()}`
      const tags = [...figure.querySelectorAll('[data-slot=label]')]
        .filter((label) => label.textContent!.trim() === 'Draft')
        .map((label) => ({ kind: 'tag' as const, element: label.parentElement! }))
      const initials = [...figure.querySelectorAll('[data-slot=fallback]')].map((fallback) => ({
        kind: 'initials' as const,
        element: fallback.parentElement!,
      }))
      const images = [...figure.querySelectorAll('img')]
        .filter((image) => image.closest('[data-testid=neutral-parts]'))
        .map((image) => ({ kind: 'image' as const, element: image.parentElement! }))
      // the pricing table draws its plans twice, as a table and as a list, and shows one
      const shown = [...tags, ...initials, ...images].filter(({ element }) =>
        element.checkVisibility(),
      )
      return shown.map(({ kind, element }) => {
        const style = getComputedStyle(element)
        const behind = behindOf(element)
        const slot = (element as HTMLElement).dataset.slot
        return {
          kind,
          where: slot && slot !== 'base' && slot !== 'root' ? `${caption}, ${slot}` : caption,
          fill: style.backgroundColor,
          behind,
          edge: edgeOf(element, behind),
          outline: `${style.outlineWidth} ${style.outlineStyle}`,
          border: style.borderTopWidth,
          width: element.getBoundingClientRect().width,
          height: element.getBoundingClientRect().height,
          given: !!element.closest('[data-testid=neutral-parts]'),
        }
      })
    })
  })
}

/** The size of each kind of the parts the gallery gives, as a list of the sizes found. */
function sizesOf(parts: Part[]) {
  const sizes: Record<string, string[]> = {}
  for (const { kind, width, height } of parts.filter((part) => part.given))
    sizes[kind] = [...new Set([...(sizes[kind] ?? []), `${width}x${height}`])]
  return sizes
}

for (const colorScheme of ['dark', 'light'] as const) {
  test.describe(`on a ${colorScheme} system`, () => {
    test.use({ colorScheme })

    test('a neutral tag and an avatar without an image have an edge on the raised color, and keep their colors and their size', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The examples are in the gallery')
      await open(page)
      const on = await partsOf(page.locator('#raised figure[data-raised=on]'))
      const off = await partsOf(page.locator('#raised figure[data-raised=off]'))

      // every panel on the raised color is in the examples, with the parts it draws itself
      const where = new Set(on.map((part) => part.where.split(',')[0]))
      expect([...where].sort()).toEqual([
        'alert',
        'banner',
        'blog post',
        'call to action',
        'card',
        'empty state',
        'page card',
        'pricing plan',
        'pricing table',
      ])
      for (const kind of ['tag', 'initials', 'image'])
        expect(
          on.filter((part) => part.kind === kind),
          kind,
        ).not.toHaveLength(0)

      // on the raised color, the tag and the initials lie on their own fill, with an edge
      const shapeless = on.filter(
        (part) => part.kind !== 'image' && (part.fill !== part.behind || part.edge === null),
      )
      expect(shapeless).toEqual([])
      // an avatar with an image keeps none
      expect(on.filter((part) => part.kind === 'image' && part.edge !== null)).toEqual([])
      // off the raised color, nothing has one
      expect(off.filter((part) => part.edge !== null)).toEqual([])

      // the same parts have the same fill and size on the raised color and off it
      expect(sizesOf(on)).toEqual(sizesOf(off))
      for (const kind of ['tag', 'initials'] as const) {
        const fills = (parts: Part[]) => [
          ...new Set(parts.filter((part) => part.given && part.kind === kind).map((p) => p.fill)),
        ]
        expect(fills(on), kind).toEqual(fills(off))
      }
    })

    test('in forced colors, a neutral tag on the raised color has one edge, as every tag, and an avatar without an image keeps its own', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The examples are in the gallery')
      await page.emulateMedia({ forcedColors: 'active' })
      await open(page)
      const on = await partsOf(page.locator('#raised figure[data-raised=on]'))
      const off = await partsOf(page.locator('#raised figure[data-raised=off]'))
      // every tag is outlined by its border in forced colors, and no outline doubles it
      for (const part of [...on, ...off].filter((part) => part.kind === 'tag')) {
        expect(part.edge, part.where).toMatch(/^border 1px/)
        expect(part.outline, part.where).toMatch(/^0px|none$/)
      }
      // the avatar's edge stays where its fill is gone, on the raised panels
      for (const part of on.filter((part) => part.kind === 'initials'))
        expect(part.edge, part.where).toMatch(/^border 1px/)
      expect(sizesOf(on)).toEqual(sizesOf(off))
    })
  })
}
