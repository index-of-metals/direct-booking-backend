// Unit schema - 4.3 Rental property unit

import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import { text, relationship, integer } from '@keystone-6/core/fields'
import { document } from '@keystone-6/fields-document'
import { adminOnly } from './access'

export const Unit = list({
  access: {
    operation: allowAll,
    ...adminOnly,
  },
  fields: {
    name: text({ validation: { isRequired: true } }),
    description: document({
      formatting: true,
      dividers: true,
    }),
    capacity: integer({ validation: { isRequired: true } }),
    amenities: relationship({
      ref: 'Amenity',
      many: true,
      ui: {
        displayMode: 'cards',
        cardFields: ['name'],
        inlineConnect: true,
        inlineCreate: { fields: ['name'] },
      },
    }),
  },
})
