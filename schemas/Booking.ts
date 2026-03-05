// Booking schema - 4.5 Reservation/booking

import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import { text, relationship, timestamp, select, float, virtual } from '@keystone-6/core/fields'
import { graphql } from '@keystone-6/core'

// Guest status reflects the lifecycle of a guest's stay
export const guestStayStatus = {
  confirmed: 'confirmed',       // Initial reservation, guest has confirmed
  active: 'active', // Guest has checked in
  completed: 'completed', // Guest has checked out
  cancelled: 'cancelled', // Booking was cancelled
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
        { label: 'Confirmed', value: guestStayStatus.confirmed },
        { label: 'Checked In', value: guestStayStatus.active },
        { label: 'Checked Out', value: guestStayStatus.completed },
        { label: 'Cancelled', value: guestStayStatus.cancelled },
      ],
      defaultValue: guestStayStatus.confirmed,
    }),
    totalAmount: float(),
    payments: relationship({
      ref: 'Payment.booking',
      many: true,
    }),
    balance: virtual({
      field: graphql.field({
        type: graphql.Float,
        async resolve(item, args, context) {
          const bookings = await context.query.Booking.findOne({
            where: { id: item.id.toString() },
            query: 'totalAmount payments { amount status }',
          })
          const totalPaid = bookings.payments
            .filter((p: any) => p.status === 'completed')
            .reduce((sum: number, p: any) => sum + p.amount, 0)
          return bookings.totalAmount - totalPaid
        },
      }),
    }),
    notes: text({ ui: { displayMode: 'textarea' } }),
  },
})
