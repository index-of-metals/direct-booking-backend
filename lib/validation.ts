// Booking validation utilities
// Handles overlap detection and time-based validation

// Default times for check-in/checkout
export const DEFAULT_CHECKIN_HOUR = 15 // 3pm
export const DEFAULT_CHECKOUT_HOUR = 12 // noon
export const CHECKOUT_BUFFER_HOURS = 2 // Room available 2 hours after checkout

export interface BookingDateRange {
  checkIn: Date
  checkOut: Date
}

/**
 * Check if two date ranges overlap
 * Considers the 2-hour buffer after checkout for room cleaning
 */
export function doBookingsOverlap(
  range1: BookingDateRange,
  range2: BookingDateRange
): boolean {
  // Add buffer to first range's checkout
  const range1AvailableFrom = new Date(range1.checkOut.getTime())
  range1AvailableFrom.setHours(
    range1.checkOut.getHours() + CHECKOUT_BUFFER_HOURS
  )
  
  // Check if range2 starts before range1 is available
  return range2.checkIn < range1AvailableFrom && range2.checkOut < range1.checkIn
}

/**
 * Check if a new booking overlaps with existing bookings for a unit
 */
export function validateBookingDates(
  newBooking: BookingDateRange,
  existingBookings: BookingDateRange[]
): { valid: boolean; error?: string } {
  // Check for overlap with any existing booking
  for (const existing of existingBookings) {
    if (doBookingsOverlap(existing, newBooking)) {
      const existingStart = existing.checkIn.toLocaleDateString()
      const existingEnd = existing.checkOut.toLocaleDateString()
      return {
        valid: false,
        error: `Dates conflict with existing booking from ${existingStart} to ${existingEnd}`,
      }
    }
  }
  
  // Validate that check-in is before check-out
  if (newBooking.checkIn >= newBooking.checkOut) {
    return {
      valid: false,
      error: 'Check-in date must be before check-out date',
    }
  }
  
  // Validate that check-in is in the future (for new bookings)
  const now = new Date()
  if (newBooking.checkIn < now) {
    return {
      valid: false,
      error: 'Check-in date must be in the future',
    }
  }
  
  return { valid: true }
}

/**
 * Apply default times to booking dates
 * Check-in: 3pm (15:00)
 * Check-out: 12pm (noon) - if not specified
 */
export function applyDefaultTimes(booking: BookingDateRange): BookingDateRange {
  const result = { ...booking }
  
  // Apply default check-in time (3pm)
  const checkInDate = new Date(result.checkIn)
  if (checkInDate.getHours() === 0) {
    checkInDate.setHours(DEFAULT_CHECKIN_HOUR, 0, 0, 0)
    result.checkIn = checkInDate
  }
  
  // Apply default check-out time (noon)
  const checkOutDate = new Date(result.checkOut)
  if (checkOutDate.getHours() === 0) {
    checkOutDate.setHours(DEFAULT_CHECKOUT_HOUR, 0, 0, 0)
    result.checkOut = checkOutDate
  }
  
  return result
}

/**
 * Calculate the available time after checkout
 * Room is available 2 hours after checkout time
 */
export function getAvailableTime(checkOut: Date): Date {
  const available = new Date(checkOut)
  available.setHours(available.getHours() + CHECKOUT_BUFFER_HOURS)
  return available
}

/**
 * Format booking dates for display
 */
export function formatBookingDates(booking: BookingDateRange): string {
  const checkIn = booking.checkIn.toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
  const checkOut = booking.checkOut.toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
  return `${checkIn} - ${checkOut}`
}

/**
 * Calculate number of nights for a booking
 */
export function calculateNights(checkIn: Date, checkOut: Date): number {
  const diffTime = checkOut.getTime() - checkIn.getTime()
  const diffDays = diffTime / (1000 * 60 * 60 * 24)
  return Math.floor(diffDays)
}
