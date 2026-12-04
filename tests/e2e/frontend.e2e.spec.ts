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

test.describe('Formulario de contacto', () => {
  test('la API rechaza envíos de bots (campo trampa o sin tiempo de llenado)', async ({ request }) => {
    const forms = await (await request.get('http://localhost:3000/api/forms?limit=1&depth=0')).json()
    const form = forms.docs[0].id
    const data = [
      { field: 'nombre', value: 'Bot' },
      { field: 'telefono', value: '00000000' },
    ]

    const sinControl = await request.post('http://localhost:3000/api/form-submissions', {
      data: { form, submissionData: data },
    })
    expect(sinControl.status()).toBe(400)

    const conTrampa = await request.post('http://localhost:3000/api/form-submissions', {
      data: {
        form,
        submissionData: [...data, { field: '_hp', value: 'http://spam' }, { field: '_t', value: '9000' }],
      },
    })
    expect(conTrampa.status()).toBe(400)
  })

  test('las consultas no se pueden leer sin iniciar sesión', async ({ request }) => {
    const res = await request.get('http://localhost:3000/api/form-submissions')
    expect(res.status()).toBe(403)
  })

  test('una persona completa el formulario y ve la confirmación', async ({ page }) => {
    // El envío se simula: la prueba revisa la experiencia sin guardar datos ni mandar avisos
    let sent: { submissionData: { field: string; value: unknown }[] } | undefined
    await page.route('**/api/form-submissions', async (route) => {
      sent = route.request().postDataJSON()
      await route.fulfill({ status: 201, json: { doc: { id: 0 } } })
    })

    await page.goto('http://localhost:3000/contacto')
    await page.getByLabel('Nombre').fill('Persona de prueba')
    await page.getByLabel('Teléfono o WhatsApp').fill('88887777')
    await page.getByRole('combobox', { name: '¿Para quién es la consulta?' }).click()
    await page.getByRole('option', { name: 'Para mí' }).click()
    await page.getByRole('checkbox', { name: /Acepto/ }).click()
    // Una persona real tarda más que el mínimo anti-bots
    await page.waitForTimeout(2600)
    await page.getByRole('button', { name: /Enviar/ }).click()

    await expect(page.getByRole('status')).toBeFocused()
    expect(sent?.submissionData.find((entry) => entry.field === '_hp')?.value).toBe('')
    expect(Number(sent?.submissionData.find((entry) => entry.field === '_t')?.value)).toBeGreaterThan(2500)
  })
})

test('en un teléfono chico la interfaz fija deja libre la mayor parte de la pantalla', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 })
  await page.goto('http://localhost:3000')
  await page.mouse.wheel(0, 800)
  await page.waitForTimeout(500)
  const header = await page.locator('header').first().boundingBox()
  const quick = await page.getByRole('navigation', { name: 'Acciones rápidas' }).boundingBox()
  const covered = (header?.height ?? 0) + (quick?.height ?? 0)
  console.log(`Interfaz fija: ${Math.round(covered)}px de 667px (${Math.round((covered / 667) * 100)}%)`)
  expect(covered / 667).toBeLessThan(0.25)
})
