// Booking schema - 4.5 Reservation/booking

import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import { text, relationship, timestamp, select, decimal } from '@keystone-6/core/fields'
import { document } from '@keystone-6/fields-document'

export const bookingStatus = {
  confirmed: 'confirmed',
  active: 'active',
  completed: 'completed',
  cancelled: 'cancelled',
} as const

export const Booking = list({
  access: allowAll,
  fields: {
    confirmationNumber: text({
      validation: { isRequired: true },
      isIndexed: 'unique',
    }),
    unit: relationship({
      ref: 'Unit',
      many: false,
    }),
    guest: relationship({
      ref: 'Guest',
      many: false,
    }),
    checkIn: timestamp({ validation: { isRequired: true } }),
    checkOut: timestamp({ validation: { isRequired: true } }),
    status: select({
      type: 'enum',
      options: [
        { label: 'Confirmed', value: bookingStatus.confirmed },
        { label: 'Active', value: bookingStatus.active },
        { label: 'Completed', value: bookingStatus.completed },
        { label: 'Cancelled', value: bookingStatus.cancelled },
      ],
      defaultValue: bookingStatus.confirmed,
    }),
    totalAmount: decimal({ precision: 10, scale: 2 }),
    notes: document({
      formatting: true,
      dividers: true,
    }),
  },
})
