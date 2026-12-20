import { expect, test, type Page } from '@playwright/test'
import { open, playground, sections } from './pages.ts'

/*
 * Motion runs on the design system's tokens, and only for a reader who has not asked for less:
 * colors change at once, and a list that opens fades in place instead of growing, as a popover
 * and a slideover do instead of sliding.
 */

/** A CSS time in milliseconds: the browser can write 120ms as 0.12s. */
const milliseconds = (time: string) =>
  time.trim().endsWith('ms') ? parseFloat(time) : parseFloat(time) * 1000

/** A motion token of the design system, as the page has it: duration-base is 160ms. */
const token = (page: Page, name: string) =>
  page.evaluate(
    (name) => getComputedStyle(document.documentElement).getPropertyValue(`--ws-motion-${name}`),
    name,
  )

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test.describe(`motion: ${reducedMotion}`, () => {
    test.use({ reducedMotion })

    test('a button changes color at the fast duration, or at once', async ({ page }, testInfo) => {
      // the gallery's buttons alone, or the Vue page
      await open(page, playground(testInfo) === 'nuxt' ? sections({ gallery: ['button'] }) : '/')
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
      await open(page, sections({ gallery: ['progress'] }))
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
      await open(page, sections({ gallery: ['skeleton', 'empty', 'banner'] }))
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
      await open(page, sections({ gallery: ['drawer'] }))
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

    test("a page card's spotlight follows the pointer, or rests and the card is its panel", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The page cards are in the gallery')
      await open(page, sections({ gallery: ['page-card'] }))
      const card = page.getByTestId('page-card-spotlight')
      await card.scrollIntoViewIfNeeded()
      // the spotlight starts once the page is idle, and draws where the pointer moves over it
      const box = (await card.boundingBox())!
      await expect
        .poll(async () => {
          await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
          await page.mouse.move(box.x + box.width / 3, box.y + box.height / 3)
          return card.evaluate((element) => element.style.getPropertyValue('--spotlight-x'))
        })
        .not.toBe('')
      const spotlight = await card.evaluate((element) => ({
        glow: getComputedStyle(element, '::before').display,
        veil: getComputedStyle(element.querySelector('[data-slot=spotlight]')!).display,
      }))
      expect(spotlight).toEqual(
        reducedMotion === 'reduce'
          ? { glow: 'none', veil: 'none' }
          : { glow: 'block', veil: 'block' },
      )
    })

    test("a blog post's image grows under the pointer at the slow duration, or rests", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The blog posts are in the gallery')
      await open(page, sections({ gallery: ['blog-post'] }))
      // the post that is a link, at rest
      const post = page
        .locator('#blog-post figure')
        .filter({ has: page.locator('figcaption', { hasText: /^link$/ }) })
        .locator('[data-slot=root]:has(> [data-slot=body])')
      const image = post.locator('[data-slot=image]')
      // its drawn width, which its scale changes
      const width = () => image.evaluate((element) => element.getBoundingClientRect().width)
      const rest = await width()
      await post.hover()
      const duration = await image.evaluate(
        (element) => getComputedStyle(element).transitionDuration,
      )
      if (reducedMotion === 'reduce') {
        // a frame later, it has not moved
        await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)))
        expect(await width()).toBe(rest)
      } else {
        await expect.poll(width).toBeGreaterThan(rest)
        expect(milliseconds(duration)).toBe(milliseconds(await token(page, 'duration-slow')))
      }
    })

    test('an open list grows, or only fades', async ({ page }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The list is in the gallery')
      await open(page, sections({ gallery: ['select'] }))
      await page.getByTestId('select-days').click()
      // the list that opens over the page, apart from the listboxes the gallery lays on it
      const list = page.locator('[data-reka-popper-content-wrapper]').getByRole('listbox')
      await expect(list).toBeVisible()
      const animation = await list.evaluate(
        (list) => getComputedStyle(list.closest('[data-state]')!).animationName,
      )
      expect(animation).toBe(reducedMotion === 'reduce' ? 'fade-in' : 'scale-in')
    })

    test("a dropdown menu's list grows from its button at the fast duration, or only fades, and the fill under the highlighted item moves at once", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The menu is in the gallery')
      await open(page, sections({ gallery: ['dropdown-menu'] }))
      await page.getByTestId('dropdown-menu').focus()
      await page.keyboard.press('Enter')
      const menu = page.getByRole('menu')
      await expect(menu).toBeVisible()
      const motion = await menu.evaluate((element) => {
        const style = getComputedStyle(element)
        return { name: style.animationName, duration: style.animationDuration }
      })
      expect(motion.name).toBe(reducedMotion === 'reduce' ? 'fade-in' : 'scale-in')
      expect(milliseconds(motion.duration)).toBe(milliseconds(await token(page, 'duration-fast')))
      // the fill is drawn before the item, and neither changes color over time
      const highlighted = menu.locator('[role=menuitem][data-highlighted]')
      await expect(highlighted).toHaveCount(1)
      const transitions = await highlighted.evaluate((item) =>
        [getComputedStyle(item), getComputedStyle(item, '::before')].map(
          (style) => `${style.transitionProperty} ${style.transitionDuration}`,
        ),
      )
      for (const transition of transitions) expect(transition).toMatch(/^(none|all) 0s$/)
    })

    test("a navigation menu's flyout grows at the fast duration, or only fades, its links slide in from the side, or only fade, and its arrow turns, or turns at once", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The navigation menu is in the gallery')
      await open(page, sections({ gallery: ['navigation-menu'] }))
      const menu = page.getByTestId('navigation-menu')
      const workshops = menu.getByRole('button', { name: 'Workshops' })
      const flyout = menu.locator('[data-slot=viewport]')
      await expect(flyout).toBeVisible()
      const motion = await flyout.evaluate((flyout) => {
        const style = getComputedStyle(flyout)
        return { name: style.animationName, duration: style.animationDuration }
      })
      expect(motion.name).toBe(reducedMotion === 'reduce' ? 'fade-in' : 'scale-in')
      expect(milliseconds(motion.duration)).toBe(milliseconds(await token(page, 'duration-fast')))
      const arrow = await workshops
        .locator('[data-slot=linkTrailingIcon]')
        .evaluate((icon) => getComputedStyle(icon).transitionProperty)
      if (reducedMotion === 'reduce') expect(arrow).toBe('none')
      else expect(arrow).toContain('rotate')
      // moving from one link's flyout to the next, Reka marks the links that come in with the
      // side they come from: they slide in from it, or only fade
      const links = menu.locator('[data-slot=content]')
      await links.evaluate((content) => content.setAttribute('data-motion', 'from-end'))
      const entering = await links.evaluate((content) => getComputedStyle(content).animationName)
      expect(entering).toBe(reducedMotion === 'reduce' ? 'fade-in' : 'enter-from-right')
    })

    test("a context menu's list grows in from the pointer, or only fades, and its highlighted item moves at once", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The context menu is in the gallery')
      await open(page, sections({ gallery: ['context-menu'] }))
      await page.getByTestId('open-context-menu').click({ button: 'right' })
      const menu = page.getByRole('menu')
      await expect(menu).toBeVisible()
      const motion = await menu.evaluate((menu) => {
        const item = menu.querySelector('[role^=menuitem]')!
        return {
          animation: getComputedStyle(menu).animationName,
          duration: getComputedStyle(menu).animationDuration,
          item: getComputedStyle(item).transitionProperty,
          fill: getComputedStyle(item, '::before').transitionProperty,
        }
      })
      expect(motion.animation).toBe(reducedMotion === 'reduce' ? 'fade-in' : 'scale-in')
      expect(milliseconds(motion.duration)).toBe(milliseconds(await token(page, 'duration-fast')))
      expect([motion.item, motion.fill]).toEqual(['none', 'none'])
    })

    test('a popover fades in at the base duration, and slides away from its trigger only with motion', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The popover is in the gallery')
      await open(page, sections({ gallery: ['popover'] }))
      await page.getByRole('button', { name: 'Rename' }).click()
      // Reka names the popover by its trigger
      const popover = page.getByRole('dialog', { name: 'Rename' })
      await expect(popover).toBeVisible()
      const motion = await popover.evaluate((element) => {
        const style = getComputedStyle(element)
        return { name: style.animationName, duration: style.animationDuration }
      })
      expect(motion.name).toBe(
        reducedMotion === 'reduce' ? 'fade-in' : 'slide-in-from-top-and-fade',
      )
      expect(milliseconds(motion.duration)).toBe(milliseconds(await token(page, 'duration-base')))
    })

    test('a tooltip fades in at the fast duration, and nothing moves, with motion or without', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The tooltips are in the gallery')
      await open(page, sections({ gallery: ['tooltip'] }))
      await page.getByRole('button', { name: 'Copy link' }).hover()
      const tip = page.locator('[data-slot=content][data-state=delayed-open]')
      await expect(tip).toBeVisible()
      const motion = await tip.evaluate((element) => {
        const style = getComputedStyle(element)
        return { name: style.animationName, duration: style.animationDuration }
      })
      expect(motion.name).toBe('fade-in')
      expect(milliseconds(motion.duration)).toBe(milliseconds(await token(page, 'duration-fast')))
    })

    test('a slideover slides in from its side at the slow duration, or only fades, over its page fading in', async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The slideover is in the gallery')
      await open(page, sections({ gallery: ['slideover'] }))
      await page.getByRole('button', { name: 'Edit all fields' }).click()
      const slideover = page.getByRole('dialog', { name: 'Edit registration' })
      await expect(slideover).toBeVisible()
      const motion = await slideover.evaluate((element) => {
        const window = getComputedStyle(element)
        const overlay = getComputedStyle(element.previousElementSibling!)
        return {
          window: window.animationName,
          windowDuration: window.animationDuration,
          overlay: overlay.animationName,
          overlayDuration: overlay.animationDuration,
        }
      })
      const slow = milliseconds(await token(page, 'duration-slow'))
      expect(motion.window).toBe(reducedMotion === 'reduce' ? 'fade-in' : 'slide-in-from-right')
      expect(motion.overlay).toBe('fade-in')
      expect([motion.windowDuration, motion.overlayDuration].map(milliseconds)).toEqual([
        slow,
        slow,
      ])
    })

    test("an accordion's item opens at the base duration and its chevron turns with it, or both at once, and the fill under the pointer comes at once", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The accordions are in the gallery')
      await open(page, sections({ gallery: ['accordion'] }))
      // an item that opens as the reader presses it: Reka holds the animation of one that is open
      // as it mounts
      const list = page.locator('[data-spec="accordion.plain.rest"]')
      await list.getByRole('button', { name: 'Can I cancel?' }).click()
      const content = list.locator('[data-slot=content][data-state=open]')
      await expect(content).toBeVisible()
      const chevron = list
        .getByRole('button', { name: 'Can I cancel?' })
        .locator('[data-slot=trailingIcon]')
      const motion = await content.evaluate((element) => {
        const style = getComputedStyle(element)
        return { name: style.animationName, duration: style.animationDuration }
      })
      const turn = await chevron.evaluate((element) => {
        const style = getComputedStyle(element)
        return {
          property: style.transitionProperty,
          duration: style.transitionDuration,
        }
      })
      const trigger = await page
        .locator('[data-spec="accordion.plain.rest"] [data-slot=trigger]')
        .first()
        .evaluate((element) => getComputedStyle(element).transitionDuration)
      const base = milliseconds(await token(page, 'duration-base'))
      await expect(chevron).toHaveCSS('rotate', '180deg')
      expect(milliseconds(trigger)).toBe(0)
      if (reducedMotion === 'reduce') {
        expect(motion.name).toBe('none')
        expect(turn.property).toBe('none')
      } else {
        expect(motion.name).toBe('ws-accordion-down')
        expect(milliseconds(motion.duration)).toBe(base)
        expect(turn.property).toContain('transform')
        expect(milliseconds(turn.duration)).toBe(base)
        // the first frame of an opening item has no height: its padding does not hold a band open
        const button = list.getByRole('button', { name: 'Can I cancel?' })
        await button.click()
        await expect(content).toBeHidden()
        const first = await button.evaluate(async (element: HTMLElement) => {
          element.click()
          await new Promise((resolve) => requestAnimationFrame(resolve))
          const opening = document.querySelector(
            '[data-spec="accordion.plain.rest"] [data-slot=content][data-state=open]',
          )
          const animation = opening?.getAnimations()[0]
          if (!opening || !animation) return null
          animation.pause()
          animation.currentTime = 0
          return opening.getBoundingClientRect().height
        })
        expect(first).toBe(0)
      }
    })

    test("a breadcrumb's link changes color at once, with or without motion", async ({
      page,
    }, testInfo) => {
      test.skip(playground(testInfo) !== 'nuxt', 'The breadcrumbs are in the gallery')
      await open(page, sections({ gallery: ['breadcrumb'] }))
      const link = page.locator('[data-spec="breadcrumb.slash.rest"] a[data-slot=link]').first()
      const duration = await link.evaluate(
        (element) => getComputedStyle(element).transitionDuration,
      )
      expect(milliseconds(duration)).toBe(0)
    })
  })
}
