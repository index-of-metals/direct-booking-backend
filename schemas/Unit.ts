// Unit schema - 4.3 Rental property unit

import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import { text, relationship, integer } from '@keystone-6/core/fields'
import { adminOnly } from './access'

export const Unit = list({
  access: {
    operation: allowAll,
    ...adminOnly,
  },
  fields: {
    name: text({ validation: { isRequired: true } }),
    description: text({ ui: { displayMode: 'textarea' } }),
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
