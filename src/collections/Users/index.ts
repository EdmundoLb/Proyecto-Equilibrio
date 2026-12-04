import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { isAdmin, isAdminField, isAdminOrSelf } from '../../access/isAdmin'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Usuario', plural: 'Usuarios' },
  access: {
    admin: authenticated,
    create: isAdmin,
    delete: isAdmin,
    read: isAdminOrSelf,
    update: isAdminOrSelf,
  },
  admin: {
    defaultColumns: ['name', 'email', 'role'],
    useAsTitle: 'name',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      label: 'Rol',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      options: [
        { label: 'Administración (ve las consultas y gestiona usuarios)', value: 'admin' },
        { label: 'Edición de contenido', value: 'editor' },
      ],
      access: {
        // Nadie puede darse a sí mismo más permisos: solo administración cambia roles
        create: isAdminField,
        update: isAdminField,
      },
      admin: {
        description:
          'Las consultas del formulario contienen datos de salud: solo las ve el rol Administración.',
        position: 'sidebar',
      },
    },
  ],
  hooks: {
    beforeChange: [
      // El primer usuario del sistema (pantalla "crear primer usuario") siempre es administración
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data
        const { totalDocs } = await req.payload.count({ collection: 'users', req })
        if (totalDocs === 0) return { ...data, role: 'admin' }
        return data
      },
    ],
  },
  timestamps: true,
}
