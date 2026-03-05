// Payment schema - 4.6 Payment records

import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import { text, relationship, float, timestamp, select } from '@keystone-6/core/fields'

export const paymentStatus = {
  no_payment: 'no_payment',
  completed: 'completed',
  failed: 'failed',
  refunded: 'refunded',
} as const

export const Payment = list({
  access: allowAll,
  fields: {
    confirmationNumber: text({
      validation: { isRequired: true },
      isIndexed: 'unique',
    }),
    booking: relationship({
      ref: 'Booking.payments',
      many: false,
    }),
    guest: relationship({
      ref: 'Guest',
      many: false,
    }),
    amount: float(),
    status: select({
      type: 'enum',
      options: [
        { label: 'No Payment', value: paymentStatus.no_payment },
        { label: 'Completed', value: paymentStatus.completed },
        { label: 'Failed', value: paymentStatus.failed },
        { label: 'Refunded', value: paymentStatus.refunded },
      ],
      defaultValue: paymentStatus.no_payment,
    }),
    stripePaymentId: text(),
    paymentDate: timestamp(),
  },
})
