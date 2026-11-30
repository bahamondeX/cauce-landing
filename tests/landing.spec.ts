import { test, expect } from '@playwright/test'

test('Cauce renders benchmark receipts and switches without invented scores', async ({ page }) => {
  await page.goto('/en')
  await expect(page.locator('h1')).toContainText('Reverse proxy')
  const results = page.locator('#cauce-benchmark-results')
  await expect(results).toContainText('46,872')
  await expect(results).toContainText('11,672')
  await expect(results).toContainText('7,132')
  await page.getByRole('button', { name:'HTTPS · 40 TLS' }).click()
  await expect(results).toContainText('47,407')
  await page.getByRole('button', { name:/Plaintext/ }).click()
  await expect(results).toContainText('No published comparison')
  await expect(results.locator('.b-card')).toHaveCount(0)
  await page.getByRole('button', { name:'10k connections' }).click()
  await expect(results.locator('.b-card')).toHaveCount(0)
})

test('Cauce mobile layout, locale and keyboard controls', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', err => errors.push(err.message))
  await page.setViewportSize({ width:320,height:740 })
  await page.goto('/')
  await page.locator('.c-nav nav a[href="#config"]').click()
  await expect(page).toHaveURL(/#config$/)
  const rate = page.getByRole('button', {name:'Límite de peticiones'})
  await expect(rate).toBeEnabled()
  await rate.focus()
  await expect(rate).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(rate).toHaveAttribute('aria-pressed','true')
  await expect(page.locator('#cauce-config-results')).toContainText('rate_per_second')
  await page.getByRole('button',{name:'WebSockets',exact:true}).click()
  await expect(page.locator('#cauce-config-results')).toContainText('proxy_set_header Upgrade')
  await page.getByRole('button',{name:'Código fuente'}).click()
  await expect(page.locator('.c-terminal')).toContainText('./target/release/cauce check examples/cauce.yaml')
  await expect(page.locator('.c-terminal li')).toHaveCount(3)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1)
  await expect(page.locator('.c-visual canvas')).toBeHidden()
  await page.locator('.c-nav-end a[hreflang="en"]').click()
  await expect(page).toHaveURL(/\/en\/?$/)
  expect(errors).toEqual([])
})

test('Cauce copies the published Docker command', async ({ page }) => {
  let copied = ''
  await page.exposeFunction('captureCopy', (text: string) => { copied = text })
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    value: { writeText(value: string) { return (window as any).captureCopy(value) } }
  }))
  await page.goto('/en')
  await page.getByRole('button',{name:'Copy Docker command'}).click()
  await expect(page.locator('.cauce-landing').getByRole('status')).toContainText('Command copied.')
  expect(copied).toBe('docker pull obahamondev/cauce:v0.10.0')
})
