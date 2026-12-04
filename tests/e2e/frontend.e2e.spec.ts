import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('can load homepage', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await expect(page).toHaveTitle(/Proyecto Equilibrio/)
    const heading = page.locator('h1').first()
    await expect(heading).toHaveText('Recuperar el equilibrio es posible')
  })

  test('main menu shows the primary sections and the call to action', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('http://localhost:3000')
    const nav = page.getByRole('navigation', { name: 'Principal', exact: true })
    await expect(nav.getByRole('link', { name: 'El programa' })).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Familias' })).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Solicitar orientación' })).toBeVisible()
  })

  test('mobile shows the quick actions bar and a working menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('http://localhost:3000')
    const quick = page.getByRole('navigation', { name: 'Acciones rápidas' })
    await expect(quick.getByRole('link', { name: /Llamar/ })).toBeVisible()
    await expect(quick.getByRole('link', { name: /WhatsApp/ })).toBeVisible()

    await page.getByRole('button', { name: 'Abrir menú' }).click()
    const menu = page.getByRole('navigation', { name: 'Principal (móvil)' })
    await expect(menu.getByRole('link', { name: 'El programa' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
  })
})
