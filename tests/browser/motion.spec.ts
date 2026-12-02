import { expect, test } from '@playwright/test'
import { open, playground } from './pages.ts'

/*
 * Motion runs on the design system's tokens, and only for a reader who has not asked for less:
 * colors change at once, and a list that opens fades in place instead of growing.
 */

/** A CSS time in milliseconds: the browser can write 120ms as 0.12s. */
const milliseconds = (time: string) =>
  time.trim().endsWith('ms') ? parseFloat(time) : parseFloat(time) * 1000

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test.describe(`motion: ${reducedMotion}`, () => {
    test.use({ reducedMotion })

    test('a button changes color at the fast duration, or at once', async ({ page }) => {
      await open(page)
      const button = page.getByRole('button', { name: 'Register' }).first()
      const transition = await button.evaluate((element) => {
        const style = getComputedStyle(element)
        return { property: style.transitionProperty, duration: style.transitionDuration }
      })
      const fast = await page.evaluate(() =>
        getComputedStyle(document.documentElement).getPropertyValue('--ws-motion-duration-fast'),
      )
      if (reducedMotion === 'reduce') expect(transition.property).toBe('none')
      else {
        expect(transition.property).toContain('color')
        expect(milliseconds(transition.duration)).toBe(milliseconds(fast))
      }
    })

    test("a progress bar's fill moves to its value at the base duration, or at once, and an indeterminate one slides, or only fades", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The progress bars are in the gallery')
      await open(page)
      const fills = page.locator('section#progress [role=progressbar] [data-slot=indicator]')
      const motion = (fill: typeof fills) =>
        fill.evaluate((element) => {
          const style = getComputedStyle(element)
          return {
            property: style.transitionProperty,
            duration: style.transitionDuration,
            animation: style.animationName,
          }
        })
      const base = await page.evaluate(() =>
        getComputedStyle(document.documentElement).getPropertyValue('--ws-motion-duration-base'),
      )
      const value = await motion(fills.first())
      const indeterminate = await motion(
        page
          .locator(
            'section#progress [role=progressbar][data-state=indeterminate] [data-slot=indicator]',
          )
          .first(),
      )
      if (reducedMotion === 'reduce') {
        expect(value.property).toBe('none')
        expect(indeterminate.animation).toBe('pulse')
      } else {
        expect(value.property).toContain('transform')
        expect(milliseconds(value.duration)).toBe(milliseconds(base))
        expect(indeterminate.animation).toBe('carousel')
      }
    })

    test("a skeleton pulses and a loading empty state's icon turns, or both rest, and a banner changes color at once with less motion", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'They are in the gallery')
      await open(page)
      const animation = (selector: string) =>
        page
          .locator(selector)
          .first()
          .evaluate((element) => getComputedStyle(element).animationName)
      const skeleton = await animation('#skeleton [aria-busy=true]')
      const icon = await animation('#empty [data-slot=root][aria-busy=true] [data-slot=icon]')
      const banner = await page
        .locator('#banner .banner')
        .first()
        .evaluate((element) => getComputedStyle(element).transitionProperty)
      if (reducedMotion === 'reduce')
        expect({ skeleton, icon, banner }).toEqual({
          skeleton: 'none',
          icon: 'none',
          banner: 'none',
        })
      else {
        expect({ skeleton, icon }).toEqual({ skeleton: 'pulse', icon: 'spin' })
        expect(banner).toContain('color')
      }
    })

    test('a drawer slides in from its side, or only fades', async ({ page }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The drawer is in the gallery')
      await open(page)
      await page.getByTestId('open-drawer').click()
      const drawer = page.getByRole('dialog', { name: 'Your ticket' })
      await expect(drawer).toBeVisible()
      const motion = await drawer.evaluate((element) => {
        const style = getComputedStyle(element)
        return { animation: style.animationName, transition: style.transitionProperty }
      })
      expect(motion).toEqual(
        reducedMotion === 'reduce'
          ? { animation: 'fade-in', transition: 'none' }
          : { animation: 'slideFromBottom', transition: 'transform' },
      )
    })

    test('an open list grows, or only fades', async ({ page }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The list is in the gallery')
      await open(page)
      await page.getByTestId('select-days').click()
      const list = page.getByRole('listbox')
      await expect(list).toBeVisible()
      const animation = await page.evaluate(() => {
        const content = document.querySelector('[role=listbox]')!.closest('[data-state]')!
        return getComputedStyle(content).animationName
      })
      expect(animation).toBe(reducedMotion === 'reduce' ? 'fade-in' : 'scale-in')
    })
  })
}
