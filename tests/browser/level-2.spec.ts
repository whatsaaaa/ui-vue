import { AxeBuilder } from '@axe-core/playwright'
import { expect, test, type FileChooser, type Locator, type Page } from '@playwright/test'
import { type ComponentLevels, components } from '../../packages/ui-vue/levels.ts'
import { alike, openWithSystemColors } from './forced.ts'
import { open, resolveColor, sections } from './pages.ts'

/*
 * Level 2 of packages/ui-vue/levels.ts, as tests over the gallery, for every component at level 2
 * today: it has a section of the gallery with its kinds, sizes and states, axe finds nothing on
 * it in either theme, in forced colors an example that is checked, current or selected is painted
 * unlike one at rest, and where it has keys, they work. The stored screenshot of its section is
 * visual.spec.ts's, which takes one of every section, and the test over its theme is
 * tests/level-2.test.ts. A component reaches level 2 by its entry in the levels file, its theme
 * and its section: the tests here follow the file.
 */

const entries = Object.entries(components) as [string, ComponentLevels][]
// An internal part at level 2 is the level of the component that draws it: it has no theme of its
// own and no section of the gallery, so the checks over a theme and a section leave it out.
const levelTwo = entries
  .filter(([, { today, unshown }]) => today === 2 && !unshown)
  .map(([name]) => name)

/** The section of the gallery a component has, by the name of its theme: #pin-input, #page-cta. */
const sectionOf = (name: string) =>
  `#${name
    .slice(1)
    .replaceAll(/(?<=[a-z])([A-Z])/g, '-$1')
    .toLowerCase()}`

/** The pages that show a component's sections: the gallery, and the one of open lists. */
const PAGES = ['/', '/open']

test('the levels file has components at level 2', () => {
  expect(levelTwo.length).toBeGreaterThan(0)
})

/**
 * The components at level 2 that Nuxt UI gives no sizes, and why: their sections have no row of
 * sizes.
 */
const unsized: Record<string, string> = {
  UAuthForm: 'As wide as its place, its fields and buttons at their default size',
  UBanner: 'As wide as the page, at one height',
  UBlogPost: 'As wide as its place in a list of posts',
  UChangelogVersion: 'As wide as its place in a changelog',
  UContainer: 'As wide as the frame at most, which is its one size',
  UDrawer: 'As large as what it holds, along its side of the screen',
  UError: 'As large as the screen under the header',
  UHeader: 'As wide as the page, at the height of the header',
  ULink: 'It takes the type of the text it is in',
  UNavigationMenu: 'Its links are as tall as a control, in the label type',
  UPageAnchors: 'Its links are as large as their labels, in the one type of a link beside the page',
  UPageCTA: 'As wide as its column, as tall as what it holds',
  UPageCard: 'As wide as its column, as tall as what it holds',
  UPageFeature: 'As wide as its column, as tall as what it holds',
  UPageHeader: 'As wide as the page, its title in the type of a page title',
  UPageHero: 'As wide as the page, its title in the display type',
  UPageLinks: 'Its links are as large as their labels, in the one type of a link beside the page',
  UPageSection: 'As wide as the page, its title in the type of a section heading',
  UPricingPlan: 'As wide as its place among the plans',
  UPricingTable: 'As wide as its place, a column for each plan',
  USkeleton: 'As large as what it stands for, which its class sets',
}

test('the gallery has a section of each component at level 2, with a row of its states and one of its sizes, where it has sizes', async ({
  page,
}) => {
  await open(page)
  const rows = await page.evaluate(
    (ids) =>
      Object.fromEntries(
        ids.map((id) => [
          id,
          [...(document.querySelector(id)?.querySelectorAll('h3') ?? [])].map(
            (heading) => heading.textContent?.trim() ?? '',
          ),
        ]),
      ),
    levelTwo.map(sectionOf),
  )
  for (const name of levelTwo)
    expect(rows[sectionOf(name)], name).toEqual(
      expect.arrayContaining(name in unsized ? ['states'] : ['states', 'sizes']),
    )
  // every one listed as having no sizes is at level 2
  expect(Object.keys(unsized).filter((name) => !levelTwo.includes(name))).toEqual([])
})

for (const theme of ['dark', 'light'] as const) {
  test.describe(`in the ${theme} theme`, () => {
    test.use({ colorScheme: theme })

    for (const path of PAGES)
      test(`axe finds nothing on the sections of the components at level 2, on ${path}`, async ({
        page,
      }) => {
        // a run of axe over most of the gallery, as the contrast tests of level 1 are
        test.slow()
        await open(page, path)
        // the window grows with its content, as on a phone: axe takes what it scrolls out of
        // view for hidden. An open list held in place is checked as it would be open in an app.
        await page.addStyleTag({
          content:
            '.window { height: auto !important } .window__main { overflow: visible !important }',
        })
        await page
          .locator('.gallery-open')
          .evaluateAll((held) => held.forEach((open) => open.removeAttribute('inert')))
        const sections = levelTwo.map(sectionOf)
        const shown = await page.evaluate(
          (ids) => ids.filter((id) => document.querySelector(id)),
          sections,
        )
        if (path === '/') expect(shown).toEqual(sections)
        if (shown.length === 0) return
        // one run of axe over all the sections: each run reads the whole gallery first, over a
        // second, so a run for each section would make the test longer with each component that
        // reaches level 2
        const axe = new AxeBuilder({ page })
        for (const section of shown) axe.include(section)
        const { violations } = await axe.analyze()
        const found = await page.evaluate(
          ([violations, shown]) =>
            violations.flatMap(({ id, nodes }) =>
              nodes
                .map(({ target }) => String(target.at(-1)))
                // the text of a disabled control or option, which WCAG leaves out of contrast
                .filter(
                  (selector) =>
                    id !== 'color-contrast' ||
                    !document
                      .querySelector(selector)
                      ?.closest(':disabled, [aria-disabled=true], [data-disabled]'),
                )
                .map((selector) => {
                  const part = document.querySelector(selector)
                  const section = shown.find((section) => part?.closest(section))
                  return `${section} ${id}: ${selector}`
                }),
            ),
          [
            violations.map(({ id, nodes }) => ({
              id,
              nodes: nodes.map(({ target }) => ({ target: target.map(String) })),
            })),
            shown,
          ] as const,
        )
        expect(found).toEqual([])
      })
  })

  test.describe(`in forced colors, on a ${theme} system`, () => {
    test.use({ colorScheme: theme, forcedColors: 'active' })

    // The components whose section has a part that is chosen or current beside one at rest, which
    // a run of its own must find: a run that finds none passes whatever the paint. A calendar's
    // chosen day has aria-selected, but the days at rest have none, so nothing pairs with it, and
    // a timeline's item has a line and an indicator that differ with its place, so a pair of them
    // is unlike whatever the paint of its state: forced-colors.spec.ts checks those two.
    const paired = ['UInputTags', 'UListbox', 'UToggle', 'UTree']
    // On the gallery each component has its own run, on its section alone, as the keys tests do:
    // two screenshots of each pair, of which a section of many colors and sizes has dozens, would
    // make one run over all of them as long as the rest of the suite. The page of open lists has
    // few, and is one run.
    const runs = [
      ...levelTwo.map((name) => ({
        name,
        title: `${name} on its own`,
        url: sections({ gallery: [sectionOf(name).slice(1)] }),
        ids: [sectionOf(name)],
      })),
      { name: '/open', title: 'on /open', url: '/open', ids: levelTwo.map(sectionOf) },
    ]
    for (const { name, title, url, ids } of runs)
      test(`an example that is checked, current or selected is painted unlike one at rest, ${title}`, async ({
        page,
      }) => {
        await openWithSystemColors(page, url)
        const pairs = await statePairs(page, ids)
        if (ids.length > 1 || paired.includes(name)) expect(pairs.length).toBeGreaterThan(0)
        const alikePairs: string[] = []
        for (const { name, on, off } of pairs) {
          const [one, other] = [on, off].map((mark) => page.locator(`[data-level-state="${mark}"]`))
          if (await alike(page, one!, other!)) alikePairs.push(name)
        }
        expect(alikePairs).toEqual([])
      })
  })
}

/**
 * Pairs each part of the sections given that is checked, current or selected with one of its
 * kind at rest, of the same size: a tag the arrow keys are on, a chosen option of an open list.
 * Where their words differ, as two options' do, the words of both are hidden, so that only the
 * state can differ. Each is marked by data-level-state.
 */
function statePairs(page: Page, sections: string[]) {
  return page.evaluate((sections) => {
    const states = [
      ['aria-checked', 'true'],
      ['aria-pressed', 'true'],
      ['aria-selected', 'true'],
      ['aria-current', 'true'],
      ['aria-current', 'page'],
      ['data-state', 'active'],
    ] as const
    const kindOf = (part: Element) =>
      part.getAttribute('role') ?? (part as HTMLElement).dataset.slot ?? part.localName
    const sizeOf = (part: Element) => {
      const { width, height } = part.getBoundingClientRect()
      return `${Math.round(width)} ${Math.round(height)}`
    }
    const words = (part: Element) =>
      part.querySelector<HTMLElement>(
        '[data-slot=itemLabel], [data-slot=itemText], [data-slot=tagsItemText], [data-slot=label]',
      )
    const pairs: { name: string; on: string; off: string }[] = []
    let count = 0
    for (const marked of document.querySelectorAll<HTMLElement>('[data-level-state]'))
      delete marked.dataset.levelState
    for (const id of sections)
      for (const section of document.querySelectorAll(id))
        for (const [attribute, value] of states) {
          const parts = [...section.querySelectorAll(`[${attribute}]`)].filter(
            (part) =>
              part.checkVisibility() &&
              !part.matches(':disabled, [data-disabled], [aria-disabled=true]'),
          )
          // each part in one pair at most
          const free = (part: Element) => !(part as HTMLElement).dataset.levelState
          for (const on of parts.filter((part) => part.getAttribute(attribute) === value)) {
            const off = parts.find(
              (part) =>
                free(part) &&
                part.getAttribute(attribute) !== value &&
                kindOf(part) === kindOf(on) &&
                sizeOf(part) === sizeOf(on),
            )
            if (!off || !free(on)) continue
            // words that differ are hidden in both, as the list reads its options' words
            if (off.textContent !== on.textContent)
              for (const part of [on, off]) {
                const label = words(part)
                if (label) label.style.opacity = '0'
              }
            ;(on as HTMLElement).dataset.levelState = `${++count}-on`
            ;(off as HTMLElement).dataset.levelState = `${count}-off`
            pairs.push({
              name: `${id} ${kindOf(on)} ${attribute}=${value}`,
              on: `${count}-on`,
              off: `${count}-off`,
            })
          }
        }
    return pairs
  }, sections)
}

/**
 * The keys of each component at level 2, tested on its first example in the gallery, or none:
 * a component that only lays out others, or only shows a value and takes no focus, has no keys
 * of its own.
 */
const keys: Record<string, ((page: Page) => Promise<void>) | 'none'> = {
  UAvatar: 'none',
  UAvatarGroup: 'none',
  UChip: 'none',
  UContainer: 'none',
  UEmpty: 'none',
  UError: 'none',
  UFieldGroup: 'none',
  UPageCTA: 'none',
  UPageHeader: 'none',
  UPageHero: 'none',
  UPageSection: 'none',
  UPricingPlan: 'none',
  UPricingTable: 'none',
  UProgress: 'none',
  USeparator: 'none',
  USkeleton: 'none',
  UTimeline: 'none',

  async UCalendar(page) {
    const calendar = page.getByTestId('calendar')
    const day = (number: number) =>
      calendar.locator('[data-slot=cellTrigger]:not([data-outside-view])', {
        hasText: new RegExp(`^${number}$`),
      })
    await expect(day(10)).toHaveAttribute('data-selected')
    await day(10).focus()
    // the arrow keys move the focus a day or a week, and Enter chooses the day it is on
    await page.keyboard.press('ArrowRight')
    await expect(day(11)).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(day(18)).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(day(18)).toHaveAttribute('data-selected')
    await expect(day(10)).not.toHaveAttribute('data-selected')
    // the focus is the system's ring, two pixels of the interactive color, three out from the day
    await expect(day(18)).toHaveCSS('outline-style', 'solid')
    await expect(day(18)).toHaveCSS('outline-width', '2px')
    await expect(day(18)).toHaveCSS('outline-offset', '3px')
    await expect(day(18)).toHaveCSS(
      'outline-color',
      await resolveColor(page, 'var(--ws-color-interactive)'),
    )
  },

  async UUser(page) {
    // the user that is a link takes the focus, shows the system's ring around the whole user, and
    // Enter follows it
    const link = page.getByTestId('user-link')
    const user = page.locator('#user [data-slot=root]').filter({ has: link })
    await link.focus()
    await expect(link).toBeFocused()
    await expect(user).toHaveCSS('outline-style', 'solid')
    await expect(user).toHaveCSS('outline-width', '2px')
    await expect(user).toHaveCSS('outline-offset', '3px')
    await expect(user).toHaveCSS(
      'outline-color',
      await resolveColor(page, 'var(--ws-color-interactive)'),
    )
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#user$/)
  },

  async UAuthForm(page) {
    // Enter in a field sends the form
    const form = page.getByTestId('auth-form')
    await form.getByLabel('Email address').fill('milica@example.rs')
    const password = form.getByLabel('Password', { exact: true })
    await password.fill('sava-2027')
    await password.press('Enter')
    await expect(page.getByRole('status').filter({ hasText: 'Signed in as' })).toHaveText(
      'Signed in as milica@example.rs.',
    )
  },

  async UBlogPost(page) {
    // the post that is a link takes the focus, and Enter follows it
    const link = page.locator('#blog-post [data-slot=root] > a').first()
    await link.focus()
    await expect(link).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#blog-post$/)
  },

  async UChangelogVersion(page) {
    // the version that is a link takes the focus on its title, and Enter follows it
    const link = page.locator('#changelog-version [data-slot=title] > a').first()
    await link.focus()
    await expect(link).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#changelog-version$/)
    // Tab goes on from the title of a version with an image to the image, a link too, which
    // shows the system's focus ring, two pixels of the interactive color three pixels out, for a
    // reader who asks for less motion as for one who does not
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const withImage = page
      .locator('#changelog-version article')
      .filter({ has: page.locator('[data-slot=imageWrapper]') })
      .first()
    await withImage.locator('[data-slot=title] > a').focus()
    await page.keyboard.press('Tab')
    await expect(withImage.locator('[data-slot=imageWrapper] > a')).toBeFocused()
    const ringed = withImage.locator('[data-slot=imageWrapper]')
    await expect(ringed).toHaveCSS('outline-style', 'solid')
    await expect(ringed).toHaveCSS('outline-width', '2px')
    await expect(ringed).toHaveCSS('outline-offset', '3px')
    await expect(ringed).toHaveCSS(
      'outline-color',
      await resolveColor(page, 'var(--ws-color-interactive)'),
    )
  },

  async UToggle(page) {
    // the first toggle takes the focus, and Enter and Space each press it or release it
    const toggle = page.locator('#toggle [aria-pressed]').first()
    await toggle.focus()
    await expect(toggle).toBeFocused()
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await page.keyboard.press('Enter')
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await page.keyboard.press('Space')
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  },

  async UHeader(page) {
    // below 64rem, Enter on the menu button opens the menu, and Escape closes it and gives the
    // focus back to the button
    await page.setViewportSize({ width: 390, height: 844 })
    const toggle = page.getByTestId('header').getByRole('button', { name: 'Open menu' })
    await toggle.focus()
    await page.keyboard.press('Enter')
    const menu = page.getByRole('dialog')
    await expect(menu).toBeVisible()
    await expect(menu.getByRole('link', { name: 'Program' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(toggle).toBeFocused()
  },

  async UBanner(page) {
    // the first banner with a close button: Enter on it dismisses the banner
    const banner = page
      .locator('#banner [data-slot=root]')
      .filter({ has: page.locator('[data-slot=close]') })
      .first()
    await banner.locator('[data-slot=close]').focus()
    await page.keyboard.press('Enter')
    await expect(banner).toBeHidden()
  },

  async UDrawer(page) {
    // Enter on its trigger opens it, and Escape closes it and gives the focus back to the
    // trigger. Vaul keeps the focus on the trigger as it opens, where a modal moves it in.
    const trigger = page.getByTestId('open-drawer')
    await trigger.focus()
    await page.keyboard.press('Enter')
    const drawer = page.getByRole('dialog', { name: 'Your ticket' })
    await expect(drawer).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(drawer).toBeHidden()
    await expect(trigger).toBeFocused()
  },

  async UPageCard(page) {
    // the card that is a link: Enter on its link, which takes the attributes it is given, follows it
    await followsLink(page, page.getByTestId('page-card-link'), '#page-card')
  },

  async UPageFeature(page) {
    await followsLink(page, page.getByTestId('page-feature-link'), '#page-feature')
  },

  async ULink(page) {
    await followsLink(page, page.getByTestId('link'), '#link')
  },

  async UPagination(page) {
    // Enter and Space on a place or an arrow go to its page, which becomes the current one
    const pagination = page.getByTestId('pagination')
    const place = (number: number) =>
      pagination.getByRole('button', { name: `Page ${number}`, exact: true })
    await expect(place(3)).toHaveAttribute('aria-current', 'page')
    await place(4).focus()
    await page.keyboard.press('Enter')
    await expect(place(4)).toHaveAttribute('aria-current', 'page')
    await expect(place(3)).not.toHaveAttribute('aria-current')
    await pagination.getByRole('button', { name: 'Next page' }).focus()
    await page.keyboard.press('Space')
    await expect(place(5)).toHaveAttribute('aria-current', 'page')
  },

  async UNavigationMenu(page) {
    // the example whose flyout is open: Enter on its link closes it and opens it again, the
    // arrow down moves into it and through its links, and Escape closes it and gives the focus
    // back to its link
    const menu = page.getByTestId('navigation-menu')
    const workshops = menu.getByRole('button', { name: 'Workshops' })
    const flyout = menu.locator('[data-slot=viewport]')
    await expect(workshops).toHaveAttribute('aria-expanded', 'true')
    await workshops.focus()
    await page.keyboard.press('Enter')
    await expect(workshops).toHaveAttribute('aria-expanded', 'false')
    // gone once it has faded out: Reka opens a flyout again in the middle of its fade without
    // the Escape key, as a reader could not
    await expect(flyout).toBeHidden()
    await page.keyboard.press('Enter')
    await expect(workshops).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('ArrowDown')
    await expect(flyout.getByRole('link', { name: /Forms/ })).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(flyout.getByRole('link', { name: /Tables/ })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(workshops).toHaveAttribute('aria-expanded', 'false')
    await expect(workshops).toBeFocused()
  },

  async UPageLinks(page) {
    await followsLink(page, page.locator('#page-links [data-slot=link]').nth(1), '#page-links')
  },

  async UPageAnchors(page) {
    await followsLink(page, page.locator('#page-anchors [data-slot=link]').nth(1), '#page-anchors')
  },

  async UPinInput(page) {
    const cells = page.getByTestId('pin-input').locator('input')
    await cells.nth(2).focus()
    // a character fills the cell and moves to the next one
    await page.keyboard.type('7')
    await expect(cells.nth(2)).toHaveValue('7')
    await expect(cells.nth(3)).toBeFocused()
    await page.keyboard.type('1')
    await expect(cells.nth(3)).toHaveValue('1')
    // Backspace empties the cell, and moves back from an empty one
    await page.keyboard.press('Backspace')
    await expect(cells.nth(3)).toHaveValue('')
    await page.keyboard.press('Backspace')
    await expect(cells.nth(2)).toBeFocused()
    // the arrows move from cell to cell
    await page.keyboard.press('ArrowLeft')
    await expect(cells.nth(1)).toBeFocused()
  },

  async UInputTags(page) {
    const input = page.getByTestId('input-tags')
    const tags = page.locator('#input-tags [data-slot=root]').first().locator('[data-slot=item]')
    await expect(tags).toHaveText(['Forms', 'Accessibility'])
    await input.focus()
    // Enter adds what is typed as a tag
    await page.keyboard.type('Tooling')
    await page.keyboard.press('Enter')
    await expect(tags).toHaveText(['Forms', 'Accessibility', 'Tooling'])
    // the arrow keys move onto the tags, and Backspace takes out the one they are on
    await page.keyboard.press('ArrowLeft')
    await expect(tags.last()).toHaveAttribute('data-state', 'active')
    await page.keyboard.press('ArrowLeft')
    await expect(tags.nth(1)).toHaveAttribute('data-state', 'active')
    await page.keyboard.press('Backspace')
    await expect(tags).toHaveText(['Forms', 'Tooling'])
  },

  async UInputMenu(page) {
    const input = page.getByTestId('input-menu')
    // the list that opens over the page, apart from the listboxes the gallery lays on it
    const list = page.locator('[data-reka-popper-content-wrapper]').getByRole('listbox')
    await input.focus()
    await page.keyboard.press('ControlOrMeta+a')
    // typing opens the list on the cities it finds, and Enter chooses the one highlighted
    await page.keyboard.type('Sub')
    await expect(list.getByRole('option')).toHaveText(['Subotica'])
    await page.keyboard.press('Enter')
    await expect(list).toBeHidden()
    await expect(input).toHaveValue('Subotica')
    // the arrow keys open it and move through it, and Escape closes it as it was
    await page.keyboard.press('ArrowDown')
    await expect(list).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(list).toBeHidden()
    await expect(input).toHaveValue('Subotica')
  },

  async UInputDate(page) {
    const segments = page.getByTestId('input-date').getByRole('spinbutton')
    await expect(segments).toHaveText(['5', '10', '2027'])
    await segments.first().focus()
    // the arrows up and down change the segment with the focus, left and right move between them
    await page.keyboard.press('ArrowUp')
    await page.keyboard.press('ArrowRight')
    await expect(segments.nth(1)).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(segments).toHaveText(['6', '9', '2027'])
    // figures typed fill a segment and move on to the next
    await page.keyboard.type('12')
    await expect(segments.nth(1)).toHaveText('12')
    await expect(segments.nth(2)).toBeFocused()
  },

  async UInputTime(page) {
    const segments = page.getByTestId('input-time').getByRole('spinbutton')
    await expect(segments).toHaveText(['9', '30', 'AM'])
    await segments.first().focus()
    await page.keyboard.press('ArrowUp')
    await page.keyboard.press('ArrowRight')
    await expect(segments.nth(1)).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(segments).toHaveText(['10', '29', 'AM'])
  },

  async UContextMenu(page) {
    // a right click opens the menu where the pointer is, and the arrow keys move through its
    // items, past a disabled one; Escape closes it
    await page.getByTestId('open-context-menu').click({ button: 'right' })
    const menu = page.getByRole('menu')
    await expect(menu).toBeVisible()
    const item = (name: string) => menu.locator('[role^=menuitem]', { hasText: name })
    await page.keyboard.press('ArrowDown')
    await expect(item('Rename')).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(item('Duplicate')).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(item('Show cancelled')).toBeFocused()
    await expect(item('Show cancelled')).toHaveAttribute('aria-checked', 'true')
    await page.keyboard.press('End')
    await expect(item('Delete')).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
  },

  async UListbox(page) {
    const list = page.getByTestId('listbox').getByRole('listbox')
    const option = (name: string) => list.getByRole('option', { name })
    await list.focus()
    // the arrow keys move from the chosen option, past a disabled one, and Enter chooses
    await expect(option('Design systems')).toHaveAttribute('data-highlighted')
    await page.keyboard.press('ArrowDown')
    await expect(option('Forms')).toHaveAttribute('data-highlighted')
    await page.keyboard.press('Enter')
    await expect(option('Forms')).toHaveAttribute('aria-selected', 'true')
    await expect(option('Design systems')).toHaveAttribute('aria-selected', 'false')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await expect(option('Accessibility')).toHaveAttribute('data-highlighted')
    await expect(option('Tooling')).not.toHaveAttribute('data-highlighted')
  },

  async UCommandPalette(page) {
    const palette = page.getByTestId('command-palette')
    const result = (name: string) => palette.getByRole('option', { name })
    await palette.getByRole('textbox').focus()
    // what is typed narrows the results
    await page.keyboard.type('Ana')
    await expect(palette.getByRole('option')).toHaveCount(1)
    await expect(result('Ana Đorđević')).toHaveAttribute('data-highlighted')
    await page.keyboard.press('ControlOrMeta+a')
    await page.keyboard.press('Backspace')
    await expect(palette.getByRole('option')).toHaveCount(7)
    // the arrow keys move from the first result, past a disabled one
    await expect(result('Program')).toHaveAttribute('data-highlighted')
    await page.keyboard.press('ArrowDown')
    await expect(result('Registrations')).toHaveAttribute('data-highlighted')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await expect(result('Jelena Petrović')).toHaveAttribute('data-highlighted')
  },

  async UTree(page) {
    const tree = page.getByTestId('tree')
    const row = (name: string) => tree.getByRole('treeitem', { name, exact: true })
    await row('app').focus()
    // the arrows up and down move from row to row, left closes a folder and right opens it
    await page.keyboard.press('ArrowDown')
    await expect(row('pages')).toBeFocused()
    await page.keyboard.press('ArrowLeft')
    await expect(row('pages')).toHaveAttribute('aria-expanded', 'false')
    await expect(row('index.vue')).toBeHidden()
    await page.keyboard.press('ArrowRight')
    await expect(row('pages')).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('ArrowDown')
    await expect(row('index.vue')).toBeFocused()
    // Enter chooses the row
    await page.keyboard.press('Enter')
    await expect(row('index.vue')).toHaveAttribute('aria-selected', 'true')
    await expect(row('program.vue')).toHaveAttribute('aria-selected', 'false')
  },

  async UFileUpload(page) {
    // the browser's file chooser, caught from before the keys are pressed: Playwright starts
    // catching it once something listens for it
    const choosers: FileChooser[] = []
    page.on('filechooser', (chooser) => choosers.push(chooser))
    // the area is a button: Enter and Space open the file chooser
    const area = page.locator('#file-upload [role=button]').first()
    await area.focus()
    await expect(area).toBeFocused()
    for (const [index, key] of ['Enter', 'Space'].entries()) {
      await page.keyboard.press(key)
      await expect.poll(() => choosers.length, key).toBe(index + 1)
      // closed with no file, so that the next can open
      await choosers[index]!.setFiles([])
    }
  },
}

/** A link answers Enter: it takes the page to where it points, a part of the gallery. */
async function followsLink(page: Page, link: Locator, hash: string) {
  await link.focus()
  await expect(link).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(new RegExp(`${hash}$`))
}

test('every component at level 2 has a test of its keys, or has none of its own', () => {
  expect(Object.keys(keys).sort()).toEqual([...levelTwo].sort())
})

for (const [name, run] of Object.entries(keys))
  if (run !== 'none')
    test(`${name} answers the keyboard`, async ({ page }) => {
      test.skip(!levelTwo.includes(name), `${name} is not at level 2`)
      // its section alone
      await open(page, sections({ gallery: [sectionOf(name).slice(1)] }))
      await run(page)
    })
