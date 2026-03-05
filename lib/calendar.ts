// Calendar utilities for React Big Calendar
// Handles data transformation between Keystone and calendar views

import { Calendar, CalendarEvent } from 'react-big-calendar'

export interface BookingCalendarEvent {
  id: string
  title: string
  start: Date
  end: Date
  resource: {
    bookingId: string
    guestName: string
    unitName: string
    status: string
    confirmationNumber: string
  }
}

/**
 * Transform a Keystone booking to a calendar event
 */
export function bookingToCalendarEvent(
  booking: {
    id: string
    confirmationNumber: string
    checkIn: Date
    checkOut: Date
    status: string
    guest?: { name: string }
    unit?: { name: string }
  }
): BookingCalendarEvent {
  // Add 2 hours to checkout for visual representation (room available by 2pm)
  const visualEnd = new Date(booking.checkOut)
  visualEnd.setHours(visualEnd.getHours() + 2)
  
  return {
    id: booking.id,
    title: `${booking.guest?.name || 'Guest'} - ${booking.unit?.name || 'Unit'}`,
    start: new Date(booking.checkIn),
    end: visualEnd,
    resource: {
      bookingId: booking.id,
      guestName: booking.guest?.name || 'Unknown Guest',
      unitName: booking.unit?.name || 'Unknown Unit',
      status: booking.status,
      confirmationNumber: booking.confirmationNumber,
    },
  }
}

/**
 * Transform multiple bookings to calendar events
 */
export function bookingsToCalendarEvents(
  bookings: Array<{
    id: string
    confirmationNumber: string
    checkIn: Date
    checkOut: Date
    status: string
    guest?: { name: string }
    unit?: { name: string }
  }>
): BookingCalendarEvent[] {
  return bookings.map(bookingToCalendarEvent)
}

/**
 * Filter bookings by unit for individual unit calendar
 */
export function filterBookingsByUnit<T extends { unit?: { id: string } }>(
  bookings: T[],
  unitId: string
): T[] {
  return bookings.filter(booking => booking.unit?.id === unitId)
}

/**
 * Get bookings within a date range
 */
export function filterBookingsByDateRange<T extends { checkIn: Date; checkOut: Date }>(
  bookings: T[],
  start: Date,
  end: Date
): T[] {
  return bookings.filter(booking => {
    const bookingStart = new Date(booking.checkIn)
    const bookingEnd = new Date(booking.checkOut)
    return bookingStart <= end && bookingEnd >= start
  })
}

/**
 * Get active bookings (confirmed or active status)
 */
export function getActiveBookings<T extends { status: string }>(
  bookings: T[]
): T[] {
  return bookings.filter(
    booking => booking.status === 'confirmed' || booking.status === 'active'
  )
}

/**
 * Get current guests (checked in but not checked out)
 */
export function getCurrentGuests<T extends { 
  status: string
  checkIn: Date 
  checkOut: Date 
  guest?: { name: string }
  unit?: { name: string }
}>(
  bookings: T[]
): T[] {
  const now = new Date()
  return bookings.filter(booking => {
    const checkIn = new Date(booking.checkIn)
    const checkOut = new Date(booking.checkOut)
    return (
      booking.status === 'active' &&
      checkIn <= now &&
      checkOut >= now
    )
  })
}

/**
 * Get available time slots for a unit
 * Returns array of available date ranges
 */
export function getAvailableSlots(
  bookings: Array<{ checkIn: Date; checkOut: Date }>,
  startDate: Date,
  endDate: Date
): Array<{ start: Date; end: Date }> {
  // Sort bookings by check-in date
  const sortedBookings = [...bookings].sort(
    (a, b) => new Date(a.checkIn).getTime() - new Date(b.checkIn).getTime()
  )
  
  const slots: Array<{ start: Date; end: Date }> = []
  let currentDate = new Date(startDate)
  
  for (const booking of sortedBookings) {
    const bookingCheckIn = new Date(booking.checkIn)
    const bookingCheckOut = new Date(booking.checkOut)
    
    // Add 2 hours to checkout for room availability
    bookingCheckOut.setHours(bookingCheckOut.getHours() + 2)
    
    // If there's a gap before this booking, it's available
    if (currentDate < bookingCheckIn) {
      slots.push({
        start: new Date(currentDate),
        end: bookingCheckIn,
      })
    }
    
    // Move to after this booking
    currentDate = bookingCheckOut
  }
  
  // Add final slot if there's space after last booking
  if (currentDate < endDate) {
    slots.push({
      start: currentDate,
      end: endDate,
    })
  }
  
  return slots
}

/**
 * Calendar event styling based on status
 */
export function getEventStyle(
  status: string
): React.CSSProperties {
  const baseStyle: React.CSSProperties = {
    borderRadius: '4px',
    opacity: 0.8,
    color: 'white',
    display: 'block',
  }
  
  switch (status) {
    case 'confirmed':
      return { ...baseStyle, backgroundColor: '#3b82f6' } // blue
    case 'active':
      return { ...baseStyle, backgroundColor: '#10b981' } // green
    case 'completed':
      return { ...baseStyle, backgroundColor: '#6b7280' } // gray
    case 'cancelled':
      return { ...baseStyle, backgroundColor: '#ef4444' } // red
    default:
      return { ...baseStyle, backgroundColor: '#8b5cf6' } // purple
  }
}

/**
 * React Big Calendar localization
 */
export const calendarLocales = {
  en: {
    allDay: 'All day',
    previous: 'Previous',
    next: 'Next',
    today: 'Today',
    month: 'Month',
    week: 'Week',
    day: 'Day',
    agenda: 'Agenda',
    noEventsInRange: 'No bookings in this period',
    showMore: (count: number) => `+${count} more`,
  },
}

/**
 * Default calendar views for React Big Calendar
 */
export const calendarDefaultView = 'month'

export const calendarViews = ['month', 'week', 'day', 'agenda']
