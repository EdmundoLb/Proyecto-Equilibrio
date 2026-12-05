import { execSync } from 'node:child_process'
import path from 'node:path'

import { testUser } from './testUserData'

export { testUser }

const script = path.join('tests', 'helpers', 'testUser.script.ts')

const runTestUserScript = (action: 'cleanup' | 'seed') => {
  execSync(`npx payload run ${script}`, {
    env: { ...process.env, TEST_USER_ACTION: action },
    stdio: 'pipe',
  })
}

/** Crea el usuario de prueba (rol Administración) para los tests del panel. */
export async function seedTestUser(): Promise<void> {
  runTestUserScript('seed')
}

/** Borra el usuario de prueba. */
export async function cleanupTestUser(): Promise<void> {
  runTestUserScript('cleanup')
}
