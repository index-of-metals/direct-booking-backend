// User schema - 4.1 User with role field

import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import { text, relationship, password, timestamp, select } from '@keystone-6/core/fields'
import { adminOnly } from './access'

export const userRoles = {
  admin: 'admin',
  booking_agent: 'booking_agent',
} as const

export const User = list({
  access: {
    operation: allowAll,
    ...adminOnly,
  },
  fields: {
    name: text({ validation: { isRequired: true } }),
    email: text({
      validation: { isRequired: true },
      isIndexed: 'unique',
    }),
    password: password({ validation: { isRequired: true } }),
    role: select({
      type: 'enum',
      options: [
        { label: 'Admin', value: userRoles.admin },
        { label: 'Booking Agent', value: userRoles.booking_agent },
      ],
      defaultValue: userRoles.booking_agent,
    }),
    createdAt: timestamp({
      defaultValue: { kind: 'now' },
    }),
  },
})
