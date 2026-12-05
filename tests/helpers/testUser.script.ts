// Se ejecuta con `payload run` (ver seedUser.ts): así Payload carga su configuración con la misma
// resolución de módulos que la app. Importarla directo desde Playwright falla con `next/cache`.
import { getPayload } from 'payload'

import config from '../../src/payload.config'
import { testUser } from './testUserData'

const payload = await getPayload({ config })

await payload.delete({ collection: 'users', where: { email: { equals: testUser.email } } })

if (process.env.TEST_USER_ACTION === 'seed') {
  await payload.create({ collection: 'users', data: { ...testUser, role: 'admin' } })
}

process.exit(0)
