import type { Page } from '@playwright/test'
import { expect } from '@playwright/test'

export interface LoginOptions {
  page: Page
  serverURL?: string
  user: {
    email: string
    password: string
  }
}

/**
 * Logs the user into the admin panel via the login page.
 */
export async function login({
  page,
  serverURL = 'http://localhost:3000',
  user,
}: LoginOptions): Promise<void> {
  await page.goto(`${serverURL}/admin/login`)

  await page.fill('#field-email', user.email)
  await page.fill('#field-password', user.password)
  await page.click('button[type="submit"]')

  // En desarrollo, la primera carga del panel compila: se le da más tiempo
  await page.waitForURL(`${serverURL}/admin`, { timeout: 60_000 })

  // El panel está en español (i18n de Payload)
  const dashboardArtifact = page.locator('span[title="Panel de Control"]')
  await expect(dashboardArtifact).toBeVisible({ timeout: 30_000 })
}
