/**
 * Customer-specific browser tests – Kiinteistö-Expertti Masa Oy.
 */
import { expect, test, type Page } from '@playwright/test'
import { pages, ready, url } from '../starter/helpers'

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) < 768

async function open(page: Page, path: string) {
  await page.goto(url(path))
  await ready(page)
}

/** Top of the first element after a selector, in document coordinates. */
const docTop = (page: Page, selector: string) =>
  page.locator(selector).evaluate((el) => Math.round(el.getBoundingClientRect().top + window.scrollY))

test.describe('service selector', () => {
  test('every service keeps the same height: selecting by click and keyboard never moves the content below', async ({ page }) => {
    await open(page, '/')
    const selector = page.locator('[data-service-selector]')
    await selector.scrollIntoViewIfNeeded()
    const tabs = selector.getByRole('tab')
    const count = await tabs.count()
    expect(count).toBe(4)
    const below = 'section[aria-labelledby="taloyhtiot-otsikko"]'
    const start = await docTop(page, below)
    for (let i = 0; i < count; i++) {
      await tabs.nth(i).click()
      await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
      expect(await docTop(page, below)).toBe(start)
    }
    await tabs.nth(count - 1).focus()
    await page.keyboard.press('Home')
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true')
    await expect(tabs.nth(0)).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
    expect(await docTop(page, below)).toBe(start)
  })

  test('mouse hover previews a service without selecting it and leaving restores the selection', async ({ page }) => {
    test.skip(isMobile(page), 'hover is a mouse feature')
    await open(page, '/')
    const selector = page.locator('[data-service-selector]')
    await selector.scrollIntoViewIfNeeded()
    const tabs = selector.getByRole('tab')
    const panels = selector.getByRole('tabpanel', { includeHidden: true })
    const below = 'section[aria-labelledby="taloyhtiot-otsikko"]'
    const start = await docTop(page, below)

    await tabs.nth(2).hover()
    await expect(panels.nth(2)).toHaveAttribute('data-hidden', 'false')
    await expect(panels.nth(0)).toHaveAttribute('data-hidden', 'true')
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true')
    await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'false')
    await expect(tabs.nth(2)).toHaveAttribute('data-preview', 'true')
    expect(await docTop(page, below)).toBe(start)

    // Moving onto the previewed content keeps the preview (its links stay reachable).
    await panels.nth(2).hover()
    await expect(panels.nth(2)).toHaveAttribute('data-hidden', 'false')

    // Leaving the whole selector returns to the selected service.
    await page.mouse.move(5, 5)
    await expect(panels.nth(0)).toHaveAttribute('data-hidden', 'false')
    await expect(panels.nth(2)).toHaveAttribute('data-hidden', 'true')
  })
})

test.describe('year ring', () => {
  test('all seasons share one height and hover does not change the content', async ({ page }) => {
    await open(page, '/')
    const ring = page.locator('[data-year-ring]')
    await ring.scrollIntoViewIfNeeded()
    const tabs = ring.getByRole('tab')
    const panels = ring.getByRole('tabpanel', { includeHidden: true })
    const below = 'section[aria-labelledby="luotettavuus-otsikko"]'
    const start = await docTop(page, below)
    for (let i = 0; i < 4; i++) {
      await tabs.nth(i).click()
      await expect(panels.nth(i)).toHaveAttribute('data-hidden', 'false')
      expect(await docTop(page, below)).toBe(start)
    }
    if (!isMobile(page)) {
      await tabs.nth(1).hover()
      await page.waitForTimeout(250)
      await expect(panels.nth(3)).toHaveAttribute('data-hidden', 'false')
      await expect(panels.nth(1)).toHaveAttribute('data-hidden', 'true')
    }
  })
})

test.describe('contact page', () => {
  test('the quote form is the first content after the page heading', async ({ page }) => {
    await open(page, '/yhteystiedot')
    const order = await page.evaluate(() => {
      const main = document.querySelector('#main')!
      return [...main.children].map((el) => el.id || el.querySelector('h1')?.textContent || el.tagName)
    })
    expect(order[0]).toContain('Pyydä tarjous')
    expect(order[1]).toBe('lomake')
  })

  test('a ?palvelu= link preselects the service after hydration', async ({ page }) => {
    await page.goto(url('/yhteystiedot?palvelu=lumityot#lomake'))
    await ready(page)
    await expect(page.locator('input[type="radio"][value="lumityot"]')).toBeChecked()
    await expect(page.locator('input[type="radio"][value="tekninen-huolto"]')).not.toBeChecked()
  })

  test('service CTAs lead to the form with the service preselected', async ({ page }) => {
    await open(page, '/palvelut')
    await page.locator('#piha-alueet a[href*="palvelu=piha-alueet"]').click()
    await expect(page).toHaveURL(/yhteystiedot\?palvelu=piha-alueet#lomake$/)
    await expect(page.locator('input[type="radio"][value="piha-alueet"]')).toBeChecked()
  })
})

test('click-to-call and e-mail links use the verified contact details', async ({ page }) => {
  await open(page, '/yhteystiedot')
  expect(await page.locator('a[href="tel:+358405709991"]').count()).toBeGreaterThan(0)
  expect(await page.locator('a[href="mailto:matti.jarvinen@kiinteistomasa.fi"]').count()).toBeGreaterThan(0)
})

test('the signature round draws on a fresh home load and ends; the H1 and CTA are usable at once', async ({ page }) => {
  await page.goto(url('/'))
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('main a[href$="/yhteystiedot#lomake"]').first()).toBeVisible()
  await ready(page)
  await expect(page.locator('html')).not.toHaveClass(/(^|\s)intro(\s|$)/, { timeout: 4000 })
  // Final state: the round is fully drawn.
  const offset = await page.locator('.round-path').evaluate((el) => getComputedStyle(el).strokeDashoffset)
  expect(['0', '0px', 'none', '']).toContain(offset)
})

/** No word of display text may be split over two lines (Master Prompt §4 "Word breaks"). */
for (const width of [320, 360, 390, 768, 1024, 1366]) {
  test(`no display word breaks across lines at ${width}px`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width, height: 900 } })
    const page = await context.newPage()
    const problems: string[] = []
    for (const route of pages) {
      await page.goto(url(route.path))
      await ready(page)
      const found = await page.evaluate(() => {
        const out: string[] = []
        const els = document.querySelectorAll('h1, h2, h3, .btn, [data-nav-link], [role="tab"], .eyebrow, dt, summary')
        for (const el of els) {
          if (!(el as HTMLElement).offsetParent && getComputedStyle(el).position !== 'fixed') continue
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
          let node: Node | null
          while ((node = walker.nextNode())) {
            const text = node.textContent ?? ''
            const re = /\S+/g
            let m: RegExpExecArray | null
            while ((m = re.exec(text))) {
              const range = document.createRange()
              range.setStart(node, m.index)
              range.setEnd(node, m.index + m[0].length)
              const tops = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)))
              if (tops.size > 1 && !/[-–@.]/.test(m[0])) out.push(m[0])
            }
          }
        }
        return out
      })
      problems.push(...found.map((w) => `${route.path}: ${w}`))
    }
    await context.close()
    expect(problems).toEqual([])
  })
}
