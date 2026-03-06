// Booking schema - 4.5 Reservation/booking

import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import { text, relationship, timestamp, select, float, virtual } from '@keystone-6/core/fields'
import { graphql } from '@keystone-6/core'

import { calculateBookingTotal } from '../lib/pricing'

// Guest status reflects the lifecycle of a guest's stay
export const bookingStatus = {
  confirmed: 'confirmed',       // Initial reservation, guest has confirmed
  active: 'active', // Guest has checked in
  completed: 'completed', // Guest has checked out
  cancelled: 'cancelled', // Booking was cancelled
} as const

// Generate a unique 8-character confirmation number
function generateConfirmationNumber(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let result = ''
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

// Check if two date ranges overlap (date-only, allowing consecutive dates)
function doDatesOverlap(checkIn1: Date, checkOut1: Date, checkIn2: Date, checkOut2: Date): boolean {
  // Extract just the date portion (year, month, day)
  const date1CheckIn = new Date(checkIn1.getFullYear(), checkIn1.getMonth(), checkIn1.getDate())
  const date1CheckOut = new Date(checkOut1.getFullYear(), checkOut1.getMonth(), checkOut1.getDate())
  const date2CheckIn = new Date(checkIn2.getFullYear(), checkIn2.getMonth(), checkIn2.getDate())
  const date2CheckOut = new Date(checkOut2.getFullYear(), checkOut2.getMonth(), checkOut2.getDate())
  
  // Overlap exists if: checkIn1 < checkOut2 AND checkIn2 < checkOut1
  // This allows consecutive dates (checkIn2 === checkOut1 is allowed)
  return date1CheckIn < date2CheckOut && date2CheckIn < date1CheckOut
}

export const Booking = list({
  access: allowAll,
  hooks: {
    resolveInput: async ({ operation, resolvedData, item, context }) => {
      if (operation === 'create' || operation === 'update') {
        // Auto-generate confirmation number if not provided
        if (operation === 'create' && !resolvedData.confirmationNumber) {
          resolvedData.confirmationNumber = generateConfirmationNumber()
        }
        
        // Validate overlapping bookings
        if (resolvedData.unit && resolvedData.checkIn && resolvedData.checkOut) {
          const unitId = typeof resolvedData.unit === 'object' 
            ? resolvedData.unit.connect?.id 
            : resolvedData.unit
            
          if (unitId) {
            // Get all existing bookings for this unit
            const whereClause: any = {
              unit: { id: { equals: unitId } },
              status: { notEquals: 'cancelled' },
            }
            if (operation === 'update' && item) {
              whereClause.id = { notEquals: item.id.toString() }
            }
            
            const existingBookings = await context.query.Booking.findMany({
              where: whereClause,
              query: 'id checkIn checkOut',
            })
            
            const newCheckIn = new Date(resolvedData.checkIn)
            const newCheckOut = new Date(resolvedData.checkOut)
            
            for (const booking of existingBookings) {
              const existingCheckIn = new Date(booking.checkIn)
              const existingCheckOut = new Date(booking.checkOut)
              
              // Use date-only overlap check (allows consecutive dates)
              if (doDatesOverlap(existingCheckIn, existingCheckOut, newCheckIn, newCheckOut)) {
                throw new Error(`Booking conflicts with an existing booking (${booking.id}). The dates overlap with an existing reservation.`)
              }
            }
          }
        }
        
        // Calculate totalAmount based on unit price and number of nights
        if (resolvedData.unit && resolvedData.checkIn && resolvedData.checkOut) {
          const unitId = typeof resolvedData.unit === 'object' 
            ? resolvedData.unit.connect?.id 
            : resolvedData.unit
            
          if (unitId) {
            const total = await calculateBookingTotal(
              context,
              unitId,
              resolvedData.checkIn,
              resolvedData.checkOut
            )
            
            if (total !== null) {
              resolvedData.totalAmount = total
            }
          }
        }
      }
      return resolvedData
    },
  },
  fields: {
    confirmationNumber: text({
      validation: { isRequired: true },
      isIndexed: 'unique',
    }),
    unit: relationship({
      ref: 'Unit.bookings',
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
        { label: 'Checked In', value: bookingStatus.active },
        { label: 'Checked Out', value: bookingStatus.completed },
        { label: 'Cancelled', value: bookingStatus.cancelled },
      ],
      defaultValue: bookingStatus.confirmed,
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
