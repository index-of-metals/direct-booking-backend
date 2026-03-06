// Guest schema - 4.4 Guest information

import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import { text } from '@keystone-6/core/fields'

export const Guest = list({
  access: allowAll,
  fields: {
    firstName: text({ validation: { isRequired: true } }),
    lastName: text({ validation: { isRequired: true } }),
    email: text({ validation: { isRequired: true } }),
    phone: text(),
    notes: text({ ui: { displayMode: 'textarea' } }),
  },
})
