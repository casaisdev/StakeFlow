import { test, expect } from '@playwright/test'

test('production build loads without console errors and shows the connect wallet button', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`)
  })
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`))

  await page.goto('/')

  await expect(page).toHaveTitle(/StakeFlow/)
  await expect(page.getByRole('heading', { name: 'Connect your wallet' })).toBeVisible()
  await expect(page.getByRole('button', { name: /select wallet|connect/i }).first()).toBeVisible()

  // Let async effects (wallet detection, toasts) settle
  await page.waitForTimeout(1500)
  expect(errors, errors.join('\n')).toEqual([])
})
