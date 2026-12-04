import type { Access, FieldAccess } from 'payload'

import type { User } from '@/payload-types'

/** Solo quien tiene rol de administración: ve las consultas (datos de salud) y gestiona usuarios. */
export const isAdminUser = (user?: Partial<User> | null): boolean => user?.role === 'admin'

export const isAdmin: Access = ({ req: { user } }) => isAdminUser(user as User | null)

export const isAdminField: FieldAccess = ({ req: { user } }) => isAdminUser(user as User | null)

/** Administración ve todo; el resto solo su propio usuario. */
export const isAdminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false
  if (isAdminUser(user as User)) return true
  return { id: { equals: user.id } }
}
