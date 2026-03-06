// Unit schema - 4.3 Rental property unit

import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import { text, relationship, integer, float, checkbox, virtual } from '@keystone-6/core/fields'
import { graphql } from '@keystone-6/core'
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
    price: float({
      validation: { isRequired: true },
      defaultValue: 100,
      label: 'Nightly Rate',
      ui: {
        description: 'Price per night in dollars',
      },
    }),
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
    isReady: checkbox({
      defaultValue: false,
      label: 'Ready for Guest',
      ui: {
        description: 'Signals when a guest can go up to their room',
      },
    }),
    bookings: relationship({
      ref: 'Booking.unit',
      many: true,
      ui: {
        displayMode: 'cards',
        cardFields: ['confirmationNumber', 'checkIn', 'checkOut', 'status'],
        inlineConnect: true,
      },
    }),
  },
})
