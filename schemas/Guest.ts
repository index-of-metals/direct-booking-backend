// Guest schema - 4.4 Guest information

import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import { text } from '@keystone-6/core/fields'
import { document } from '@keystone-6/fields-document'

export const Guest = list({
  access: allowAll,
  fields: {
    name: text({ validation: { isRequired: true } }),
    email: text({ validation: { isRequired: true } }),
    phone: text(),
    notes: document({
      formatting: true,
      dividers: true,
    }),
  },
})
