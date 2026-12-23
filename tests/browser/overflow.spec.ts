import { expect, test } from '@playwright/test'
import { open, playground, sections } from './pages.ts'

/**
 * How far the page scrolls sideways, and the elements that stick out of it without a scrolling
 * container around them, as the design system measures it. Both have to be nothing. An element
 * sticks out only as far as the parts of the content around it show it: a progress bar's track
 * cuts off its fill where its value, inverted, or its slide, indeterminate, moves the fill past
 * the track. The gallery's window around the content cuts it off too, but what the window cuts
 * off is lost, so it still sticks out.
 */
const measure = () => {
  const width = document.documentElement.clientWidth
  const content = document.querySelector('.window__main') ?? document.body
  const sticking: string[] = []
  for (const element of document.querySelectorAll('body *')) {
    const box = element.getBoundingClientRect()
    if (box.width === 0 || box.height === 0 || box.right <= width + 0.5) continue
    let right = box.right
    let parent = element.parentElement
    let contained = false
    while (parent) {
      const style = getComputedStyle(parent)
      if (['auto', 'scroll'].includes(style.overflowX) || style.position === 'fixed') {
        contained = true
        break
      }
      if (style.overflowX !== 'visible' && parent !== content && content.contains(parent))
        right = Math.min(
          right,
          parent.getBoundingClientRect().right - parseFloat(style.borderRightWidth),
        )
      parent = parent.parentElement
    }
    if (!contained && right > width + 0.5)
      sticking.push(`${element.tagName.toLowerCase()}.${element.getAttribute('class') ?? ''}`)
  }
  return { scroll: document.documentElement.scrollWidth - width, sticking: sticking.slice(0, 5) }
}

// From the width the content must reflow to (WCAG 1.4.10), and a phone's.
for (const width of [320, 390]) {
  for (const colorScheme of ['dark', 'light'] as const) {
    test.describe(`${width} px, ${colorScheme}`, () => {
      test.use({ viewport: { width, height: 800 }, colorScheme })

      test('nothing overflows sideways', async ({ page }) => {
        await open(page)
        expect(await page.evaluate(measure)).toEqual({ scroll: 0, sticking: [] })
      })

      // Below 64rem the window's content is not scrolled but cut off by the frame, and the page's
      // own scroll stays 0. An example fixed at a width wider than the column ends inside the
      // screen, so only the content being wider than its window shows it.
      test('nothing in the window is wider than the window', async ({ page }, testInfo) => {
        test.skip(playground(testInfo) !== 'nuxt', "The window is the gallery's")
        await open(page)
        const main = page.locator('.window__main')
        expect(await main.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0)
      })

      test('an example wider than the page sticks out, though the window cuts it off', async ({
        page,
      }, testInfo) => {
        test.skip(playground(testInfo) !== 'nuxt', "The window is the gallery's")
        await open(page)
        // the page does not scroll, the window hides the rest: only the measure of what sticks
        // out finds it
        await page.locator('section#progress').evaluate((section) => {
          const wide = document.createElement('div')
          wide.className = 'wider-than-the-page'
          wide.style.width = `${document.documentElement.clientWidth + 80}px`
          wide.style.height = '8px'
          section.append(wide)
        })
        expect(await page.evaluate(measure)).toEqual({
          scroll: 0,
          sticking: ['div.wider-than-the-page'],
        })
      })

      test('nothing overflows sideways on the page of open lists and windows', async ({
        page,
      }, testInfo) => {
        test.skip(playground(testInfo) !== 'nuxt', 'The page is in the gallery')
        await open(page, '/open')
        expect(await page.evaluate(measure)).toEqual({ scroll: 0, sticking: [] })
        // the window scrolls its content inside itself here: an open list or window wider than
        // its column would scroll it sideways
        const main = page.locator('.window__main')
        expect(await main.evaluate((main) => main.scrollWidth - main.clientWidth)).toBe(0)
      })

      test('a pagination reaches every page: with its arrows it keeps them and the current page, without them every place and its ellipses', async ({
        page,
      }, testInfo) => {
        test.skip(playground(testInfo) !== 'nuxt', 'The paginations are in the gallery')
        await open(page, sections({ gallery: ['pagination'] }))
        // what the row of each shows, by name: a button's, or an ellipsis
        const shown = (id: string) =>
          page
            .getByTestId(id)
            .locator('[data-slot=list] > *')
            .evaluateAll((parts) =>
              parts.map((part) => ({
                name: part.getAttribute('aria-label') ?? part.getAttribute('data-slot'),
                visible: part.checkVisibility(),
              })),
            )
        const arrows = await shown('pagination')
        expect(arrows.filter(({ visible }) => visible).map(({ name }) => name)).toEqual([
          'First page',
          'Previous page',
          'Page 3',
          'Next page',
          'Last page',
        ])
        // twenty pages, the tenth current: the first and the last, the two either side, and an
        // ellipsis between
        const places = await shown('pagination-without-arrows')
        expect(places.map(({ name }) => name)).toEqual([
          'Page 1',
          'ellipsis',
          'Page 8',
          'Page 9',
          'Page 10',
          'Page 11',
          'Page 12',
          'ellipsis',
          'Page 20',
        ])
        expect(places.filter(({ visible }) => !visible)).toEqual([])
      })
    })
  }
}
