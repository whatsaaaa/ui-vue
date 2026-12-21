import { expect, test, type Locator, type Page, type TestInfo } from '@playwright/test'

export type Playground = 'nuxt' | 'vue'

export function playground(testInfo: TestInfo): Playground {
  return testInfo.project.name as Playground
}

/** What the page reports while it runs: console errors and warnings, and uncaught errors. */
export function reportsOf(page: Page): string[] {
  const reports: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning')
      reports.push(`${message.type()}: ${message.text()}`)
  })
  page.on('pageerror', (error) => reports.push(String(error)))
  return reports
}

/** Opens a page of the playground, the gallery unless another is named, and waits for the app. */
export async function open(page: Page, path = '/'): Promise<void> {
  await page.goto(path)
  await waitForApp(page)
}

/**
 * The page of the Nuxt playground with the sections named and no other, of the gallery and of the
 * page of the open ones, by their ids: sections({ gallery: ['switch'] }), or the frame alone with
 * none. A test of a component opens it, which loads in a fraction of the time the gallery takes;
 * a test of the whole page, a screenshot or a sweep over every control, opens the gallery.
 */
export function sections(named: { gallery?: string[]; open?: string[] } = {}): string {
  const query = Object.entries(named).map(([page, ids]) => `${page}=${ids.join(',')}`)
  return `/sections?${query.join('&')}`
}

/** How long the app may take to come, at most. */
const APP_WAIT = 30_000

/**
 * Waits for the app, after the page loads or the gallery comes back: Nuxt UI's color mode control
 * is drawn by the app, on the gallery once all of it is hydrated. The gallery has every component
 * in every variant, some sixteen thousand elements, which take seconds while the tests run side by
 * side, and over fifteen on a machine busy with more than the tests. Each wait adds its time to
 * the test's, so a test that loads the gallery more than once has the time for each load.
 */
export async function waitForApp(page: Page): Promise<void> {
  allowAppWait()
  await expect(colorMode(page)).toBeVisible({ timeout: APP_WAIT })
}

/**
 * Waits for the page a tab of the gallery opens, by its URL, which the app changes once it has
 * the page. Between the gallery and another page that takes the app seconds on a busy machine,
 * more than an expectation waits by default. This wait adds its time to the test's too.
 */
export async function waitForPage(page: Page, url: RegExp): Promise<void> {
  allowAppWait()
  await expect(page).toHaveURL(url, { timeout: APP_WAIT })
}

/**
 * Waits until a reading of the whole page finds nothing wrong, once the colors of what changed
 * have. One reading of every control of the gallery takes over a second, and on a busy machine
 * more than an expectation polls for by default. This wait adds its time to the test's too.
 */
export async function waitForNoFindings(read: () => Promise<string[]>): Promise<void> {
  allowAppWait()
  await expect.poll(read, { timeout: APP_WAIT }).toEqual([])
}

/**
 * Expects a part of the page in a state the app draws, as a row is once a click has chosen it:
 * its attributes, then its colors. On a busy machine the gallery takes the app more than the five
 * seconds an expectation waits by default to draw it again, as for a reading of all of it. It
 * polls for the state as any expectation does. This wait adds its time to the test's too.
 */
export function expectDrawn(part: Locator) {
  allowAppWait()
  return expect.configure({ timeout: APP_WAIT })(part)
}

/** Gives the test the time of one more wait for the app. */
function allowAppWait(): void {
  const testInfo = test.info()
  if (testInfo.timeout) testInfo.setTimeout(testInfo.timeout + APP_WAIT)
}

/** Nuxt UI's color mode: a radio group bound to it, on both pages. */
export function colorMode(page: Page) {
  return page.getByTestId('color-mode')
}

export function colorModeOption(page: Page, label: 'system' | 'dark' | 'light') {
  return colorMode(page).getByRole('radio', { name: label, exact: true })
}

/**
 * The page's theme switch: the theme's name in the status line of the gallery, a button on the
 * Vue page. Both choose the other theme with Nuxt UI's color mode.
 */
export function themeSwitch(page: Page, where: Playground) {
  return where === 'nuxt'
    ? page.getByRole('button', { name: /^Switch theme, now/ })
    : page.getByRole('button', { name: 'Theme', exact: true })
}

/**
 * The gallery's key hint of the theme, in its status line: a button named by what it shows, its
 * key and what the key does.
 */
export function themeKey(page: Page) {
  return page.getByRole('button', { name: 't theme', exact: true })
}

/** Where Nuxt UI's color mode remembers its preference: @nuxtjs/color-mode's key, and VueUse's. */
export const COLOR_MODE_STORAGE_KEY: Record<Playground, string> = {
  nuxt: 'nuxt-color-mode',
  vue: 'vueuse-color-scheme',
}

/** The theme as <html> says it: data-theme and the classes. */
export function themeState(page: Page) {
  return page.evaluate(() => {
    const html = document.documentElement
    return {
      theme: html.dataset.theme ?? null,
      dark: html.classList.contains('dark'),
      light: html.classList.contains('light'),
    }
  })
}

/** The color a CSS value resolves to on an element in the page, as computed. */
export function resolveColor(page: Page, value: string, theme?: 'dark' | 'light') {
  return page.evaluate(
    ([value, theme]) => {
      const probe = document.createElement('div')
      if (theme) probe.dataset.theme = theme
      probe.style.color = value
      document.body.append(probe)
      const color = getComputedStyle(probe).color
      probe.remove()
      return color
    },
    [value, theme] as const,
  )
}

/** The color of the page behind everything. */
export function pageColor(page: Page) {
  return page.evaluate(() => getComputedStyle(document.body).backgroundColor)
}
