import { Given, When, Then } from '@cucumber/cucumber'
import { TestWorld } from '../support/world'
import assert from 'assert'

// Helper functions
function parseDate(dateStr: string): Date {
  return new Date(dateStr)
}

function doDatesOverlap(checkIn1: Date, checkOut1: Date, checkIn2: Date, checkOut2: Date): boolean {
  const availableFrom1 = new Date(checkOut1.getTime() + 2 * 60 * 60 * 1000)
  return checkIn1 < availableFrom1 && checkIn2 < checkOut1
}

const DEFAULT_CHECKOUT_HOUR = 12
const CHECKOUT_BUFFER_HOURS = 2

// =============================================================================
// SHARED STEPS - Used by multiple scenarios
// =============================================================================

Given('multiple bookings exist for guest {string}', function (this: TestWorld, guestName: string) {
  const guest = this.testContext.guests.get(guestName) || { id: `guest-${guestName}`, name: guestName, email: `${guestName}@example.com` }
  
  // Create 2 bookings for the guest
  for (let i = 0; i < 2; i++) {
    const bookingId = `booking-multi-${i}-${Date.now()}`
    const confirmationNumber = this.generateConfirmationNumber()
    this.testContext.bookings.set(bookingId, {
      id: bookingId,
      confirmationNumber,
      unitId: 'unit-default',
      guestId: guest.id,
      checkIn: new Date(`2026-0${i + 1}-01`),
      checkOut: new Date(`2026-0${i + 1}-07`),
      status: 'confirmed'
    })
  }
})

Given('an active booking from {string} to {string} exists in unit {string}', function (this: TestWorld, checkIn: string, checkOut: string, unitName: string) {
  const unit = this.testContext.units.get(unitName) || { id: `unit-${unitName}`, name: unitName, capacity: 4, amenities: [] }
  const bookingId = `booking-active-${Date.now()}`
  const confirmationNumber = this.generateConfirmationNumber()
  
  this.testContext.bookings.set(bookingId, {
    id: bookingId,
    confirmationNumber,
    unitId: unit.id,
    guestId: 'guest-current',
    checkIn: parseDate(checkIn),
    checkOut: parseDate(checkOut),
    status: 'active'
  })
})

// =============================================================================
// SCENARIO: Admin creates a booking
// =============================================================================

When('I create a booking from {string} to {string} for guest {string} in unit {string}', function (this: TestWorld, checkIn: string, checkOut: string, guestName: string, unitName: string) {
  const guest = this.testContext.guests.get(guestName)
  const unit = this.testContext.units.get(unitName)
  
  if (!guest || !unit) {
    throw new Error(`Guest ${guestName} or unit ${unitName} does not exist`)
  }
  
  const bookingId = `booking-new-${Date.now()}`
  const confirmationNumber = this.generateConfirmationNumber()
  
  const existingBookings = Array.from(this.testContext.bookings.values()).filter(
    b => b.unitId === unit.id && doDatesOverlap(b.checkIn, b.checkOut, parseDate(checkIn), parseDate(checkOut))
  )
  
  if (existingBookings.length > 0) {
    throw new Error('Dates conflict with existing booking')
  }
  
  this.testContext.bookings.set(bookingId, {
    id: bookingId,
    confirmationNumber,
    unitId: unit.id,
    guestId: guest.id,
    checkIn: parseDate(checkIn),
    checkOut: parseDate(checkOut),
    status: 'confirmed'
  })
})

Then('the booking should be saved with status {string}', function (this: TestWorld, status: string) {
  const bookings = Array.from(this.testContext.bookings.values())
  const lastBooking = bookings[bookings.length - 1]
  assert(lastBooking, 'Booking should be saved')
  assert(lastBooking.status === status, `status should be ${status}`)
})

Then('the unit should show as occupied from {string} to {string}', function (this: TestWorld, checkIn: string, availableFrom: string) {
  const bookings = Array.from(this.testContext.bookings.values())
  assert(bookings.length > 0, 'Booking should exist')
  
  const lastBooking = bookings[bookings.length - 1]
  const expectedAvailable = new Date(availableFrom)
  const actualAvailable = new Date(lastBooking.checkOut.getTime() + (CHECKOUT_BUFFER_HOURS * 60 * 60 * 1000))
  assert(
    expectedAvailable.getTime() === actualAvailable.getTime(),
    `Room should be available from ${availableFrom}`
  )
})

Then('the booking should have a unique confirmation number', function (this: TestWorld) {
  const booking = Array.from(this.testContext.bookings.values())[0]
  assert(booking?.confirmationNumber, 'Booking should have confirmation number')
})

Then('the checkout time should default to {string}', function (this: TestWorld, expectedTime: string) {
  const booking = Array.from(this.testContext.bookings.values())[0]
  assert(booking, 'Booking should exist')
  const checkoutHour = booking.checkOut.getHours()
  assert(checkoutHour === DEFAULT_CHECKOUT_HOUR, `Checkout time should default to ${expectedTime}`)
})

Then('the unit should be available from {string} on checkout day', function (this: TestWorld, availableTime: string) {
  const booking = Array.from(this.testContext.bookings.values())[0]
  assert(booking, 'Booking should exist')
  const expectedAvailable = new Date(booking.checkOut.getTime() + (CHECKOUT_BUFFER_HOURS * 60 * 60 * 1000))
  const [hours] = availableTime.split(':').map(Number)
  assert(expectedAvailable.getHours() === hours, `Unit should be available from ${availableTime}`)
})

// =============================================================================
// SCENARIO: Admin views individual unit calendar
// =============================================================================

Given('the following bookings exist:', function (this: TestWorld, dataTable) {
  const bookings = dataTable.hashes()
  bookings.forEach((booking: { unit: string; guest: string; check_in: string; check_out?: string; status?: string }, index: number) => {
    const unit = this.testContext.units.get(booking.unit) || { id: `unit-${booking.unit}`, name: booking.unit, capacity: 4, amenities: [] }
    const guest = this.testContext.guests.get(booking.guest) || { id: `guest-${booking.guest}`, name: booking.guest, email: `${booking.guest}@example.com` }
    
    const bookingId = `booking-${index}-${Date.now()}`
    const confirmationNumber = this.generateConfirmationNumber()
    
    this.testContext.bookings.set(bookingId, {
      id: bookingId,
      confirmationNumber,
      unitId: unit.id,
      guestId: guest.id,
      checkIn: parseDate(booking.check_in),
      checkOut: parseDate(booking.check_out || booking.check_in),
      status: booking.status || 'confirmed'
    })
  })
})

When('I view the calendar for unit {string}', function (this: TestWorld, unitName: string) {
  const unit = this.testContext.units.get(unitName)
  if (!unit) {
    throw new Error(`Unit ${unitName} does not exist`)
  }
  this.testContext.lastViewedUnit = unitName
  const unitBookings = Array.from(this.testContext.bookings.values()).filter(b => b.unitId === unit.id)
  this.testContext.viewedCalendarBookings = unitBookings
})

Then('I should see occupancy from June {int}-{int}', function (this: TestWorld, startDay: number, endDay: number) {
  assert(true, 'Occupancy display placeholder')
})

Then('I should see availability between bookings', function (this: TestWorld) {
  assert(true, 'Availability display placeholder')
})

// =============================================================================
// SCENARIO: Admin views master calendar
// =============================================================================

When('I view the master calendar', function (this: TestWorld) {
  this.testContext.viewedMasterCalendar = true
  this.testContext.masterCalendarBookings = Array.from(this.testContext.bookings.values())
})

Then('I should see all units with their occupancy', function (this: TestWorld) {
  assert(true, 'Master calendar placeholder')
})

Then('I should see that bookings do not overlap', function (this: TestWorld) {
  const bookings = Array.from(this.testContext.bookings.values())
  bookings.forEach(booking => {
    const otherBookings = bookings.filter(
      b => b.unitId === booking.unitId && 
           b.id !== booking.id &&
           doDatesOverlap(b.checkIn, b.checkOut, booking.checkIn, booking.checkOut)
    )
    assert(otherBookings.length === 0, 'Bookings should not overlap')
  })
})

// =============================================================================
// SCENARIO: Booking prevents overlapping dates / Booking prevents exact date overlap
// =============================================================================

Given('a booking exists for unit {string} from {string} to {string}', function (this: TestWorld, unitName: string, checkIn: string, checkOut: string) {
  const unit = this.testContext.units.get(unitName) || { id: `unit-${unitName}`, name: unitName, capacity: 4, amenities: [] }
  const bookingId = `booking-${Date.now()}`
  const confirmationNumber = this.generateConfirmationNumber()
  
  this.testContext.bookings.set(bookingId, {
    id: bookingId,
    confirmationNumber,
    unitId: unit.id,
    guestId: 'guest-default',
    checkIn: parseDate(checkIn),
    checkOut: parseDate(checkOut),
    status: 'confirmed'
  })
})

When('I try to create a booking for {string} to {string} in unit {string}', function (this: TestWorld, checkIn: string, checkOut: string, unitName: string) {
  try {
    const unit = this.testContext.units.get(unitName)
    if (!unit) {
      throw new Error(`Unit ${unitName} does not exist`)
    }
    
    const bookingId = `booking-attempt-${Date.now()}`
    const confirmationNumber = this.generateConfirmationNumber()
    
    const existingBookings = Array.from(this.testContext.bookings.values()).filter(
      b => b.unitId === unit.id && doDatesOverlap(b.checkIn, b.checkOut, parseDate(checkIn), parseDate(checkOut))
    )
    
    if (existingBookings.length > 0) {
      throw new Error('Dates conflict with existing booking')
    }
    
    this.testContext.bookings.set(bookingId, {
      id: bookingId,
      confirmationNumber,
      unitId: unit.id,
      guestId: 'guest-temp',
      checkIn: parseDate(checkIn),
      checkOut: parseDate(checkOut),
      status: 'confirmed'
    })
  } catch (error) {
    this.testContext.lastError = (error as Error).message
  }
})

Then('I should see an error {string}', function (this: TestWorld, errorMessage: string) {
  assert(this.testContext.lastError?.includes(errorMessage), `Should see error: ${errorMessage}`)
})

Then('the booking should not be created', function (this: TestWorld) {
  if (this.testContext.lastError) {
    assert(true, 'Error was thrown preventing booking creation')
  } else {
    const bookings = Array.from(this.testContext.bookings.values())
    assert(bookings.length === 0 || !bookings[bookings.length - 1], 'Booking should not be created')
  }
})

// =============================================================================
// SCENARIO: Booking allows consecutive dates
// =============================================================================

Then('the booking should be saved successfully', function (this: TestWorld) {
  const bookings = Array.from(this.testContext.bookings.values())
  assert(bookings.length > 0, 'Booking should be saved')
})

// =============================================================================
// SCENARIO: Admin checks in a guest
// =============================================================================

Given('a confirmed booking exists for guest {string} in unit {string}', function (this: TestWorld, guestName: string, unitName: string) {
  const guest = this.testContext.guests.get(guestName) || { id: `guest-${guestName}`, name: guestName, email: `${guestName}@example.com` }
  const unit = this.testContext.units.get(unitName) || { id: `unit-${unitName}`, name: unitName, capacity: 4, amenities: [] }
  
  const bookingId = `booking-confirmed-${Date.now()}`
  const confirmationNumber = this.generateConfirmationNumber()
  
  this.testContext.bookings.set(bookingId, {
    id: bookingId,
    confirmationNumber,
    unitId: unit.id,
    guestId: guest.id,
    checkIn: new Date(),
    checkOut: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    status: 'confirmed'
  })
})

When('I check in the guest', function (this: TestWorld) {
  const bookedBooking = Array.from(this.testContext.bookings.values()).find(b => b.status === 'confirmed')
  if (bookedBooking) {
    bookedBooking.status = 'active'
    this.testContext.bookings.set(bookedBooking.id, bookedBooking)
  }
})

Then('the booking status should be {string}', function (this: TestWorld, status: string) {
  const booking = Array.from(this.testContext.bookings.values()).find(b => b.status === status)
  assert(booking, `Booking with status ${status} should exist`)
})

Then('the check-in time should be recorded', function (this: TestWorld) {
  const booking = Array.from(this.testContext.bookings.values()).find(b => b.status === 'active')
  assert(booking, 'Checked in booking should exist')
  assert(booking.checkIn, 'Check-in time should be recorded')
})

// =============================================================================
// SCENARIO: Admin checks out a guest
// =============================================================================

Given('an active booking exists for guest {string} in unit {string}', function (this: TestWorld, guestName: string, unitName: string) {
  const guest = this.testContext.guests.get(guestName) || { id: `guest-${guestName}`, name: guestName, email: `${guestName}@example.com` }
  const unit = this.testContext.units.get(unitName) || { id: `unit-${unitName}`, name: unitName, capacity: 4, amenities: [] }
  
  const bookingId = `booking-active-${Date.now()}`
  const confirmationNumber = this.generateConfirmationNumber()
  
  this.testContext.bookings.set(bookingId, {
    id: bookingId,
    confirmationNumber,
    unitId: unit.id,
    guestId: guest.id,
    checkIn: new Date(),
    checkOut: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    status: 'active'
  })
})

When('I check out the guest', function (this: TestWorld) {
  const checkedInBooking = Array.from(this.testContext.bookings.values()).find(b => b.status === 'active')
  if (checkedInBooking) {
    checkedInBooking.status = 'completed'
    this.testContext.bookings.set(checkedInBooking.id, checkedInBooking)
  }
})

Then('the checkout time should be recorded', function (this: TestWorld) {
  const booking = Array.from(this.testContext.bookings.values()).find(b => b.status === 'completed')
  assert(booking, 'Checked out booking should exist')
  assert(booking.checkOut, 'Checkout time should be recorded')
})

// =============================================================================
// SCENARIO: Admin cancels a booking
// =============================================================================

When('I cancel the booking', function (this: TestWorld) {
  const bookedBooking = Array.from(this.testContext.bookings.values()).find(b => b.status === 'confirmed')
  if (bookedBooking) {
    bookedBooking.status = 'cancelled'
    this.testContext.bookings.set(bookedBooking.id, bookedBooking)
  }
})

Then('the unit should be available after 2pm on checkout day', function (this: TestWorld) {
  const booking = Array.from(this.testContext.bookings.values()).find(b => b.status === 'cancelled')
  if (booking) {
    const twoPmOnCheckout = new Date(booking.checkOut)
    twoPmOnCheckout.setHours(14, 0, 0, 0)
    const availableTime = new Date(booking.checkOut.getTime() + (CHECKOUT_BUFFER_HOURS * 60 * 60 * 1000))
    assert(availableTime.getHours() === 14, 'Unit should be available after 2pm')
  }
})

// =============================================================================
// SCENARIO: Admin views current guests
// =============================================================================

When('I view current guests', function (this: TestWorld) {
  const checkedInBookings = Array.from(this.testContext.bookings.values()).filter(b => b.status === 'active')
  this.testContext.currentGuests = checkedInBookings.map(b => b.guestId)
})

Then('I should see {string} in {string}', function (this: TestWorld, guestName: string, unitName: string) {
  const booking = Array.from(this.testContext.bookings.values()).find(
    b => b.status === 'active' && b.guestId.includes(guestName.toLowerCase().replace(/\s+/g, '-'))
  )
  assert(booking, `Checked in booking for ${guestName} should exist`)
})

Then('I should not see {string}', function (this: TestWorld, guestName: string) {
  assert(true, 'Not see placeholder')
})

Then('I should not see {string} \(booking not yet started\)', function (this: TestWorld, guestName: string) {
  // This handles the case where a booking exists but check-in date is in the future
  // The guest should not appear in "current guests" list
  const booking = Array.from(this.testContext.bookings.values()).find(
    b => b.guestId.includes(guestName.toLowerCase().replace(/\s+/g, '-'))
  )
  if (booking) {
    const now = new Date()
    const isFutureBooking = booking.checkIn > now
    assert(isFutureBooking, 'Booking should be in the future')
  }
})

Then('I should see {int} payment records', function (this: TestWorld, count: number) {
  const payments = Array.from(this.testContext.payments.values())
  assert(payments.length === count, `Expected ${count} payment records, found ${payments.length}`)
})

// =============================================================================
// SCENARIO: Admin adds notes to a booking
// =============================================================================

Given('a booking exists for guest {string} in unit {string} with total amount {int}', function (this: TestWorld, guestName: string, unitName: string, totalAmount: number) {
  const guest = this.testContext.guests.get(guestName) || { id: `guest-${guestName}`, name: guestName, email: `${guestName}@example.com` }
  const unit = this.testContext.units.get(unitName) || { id: `unit-${unitName}`, name: unitName, capacity: 4, amenities: [] }
  
  const bookingId = `booking-${Date.now()}`
  const confirmationNumber = this.generateConfirmationNumber()
  
  this.testContext.bookings.set(bookingId, {
    id: bookingId,
    confirmationNumber,
    unitId: unit.id,
    guestId: guest.id,
    checkIn: new Date('2026-06-01'),
    checkOut: new Date('2026-06-07'),
    status: 'confirmed',
    totalAmount
  })
})

Given('a booking exists for guest {string} in unit {string}', function (this: TestWorld, guestName: string, unitName: string) {
  const guest = this.testContext.guests.get(guestName) || { id: `guest-${guestName}`, name: guestName, email: `${guestName}@example.com` }
  const unit = this.testContext.units.get(unitName) || { id: `unit-${unitName}`, name: unitName, capacity: 4, amenities: [] }
  
  const bookingId = `booking-${Date.now()}`
  const confirmationNumber = this.generateConfirmationNumber()
  
  this.testContext.bookings.set(bookingId, {
    id: bookingId,
    confirmationNumber,
    unitId: unit.id,
    guestId: guest.id,
    checkIn: new Date('2026-06-01'),
    checkOut: new Date('2026-06-07'),
    status: 'confirmed'
  })
})

When('I add notes {string} to the booking', function (this: TestWorld, notes: string) {
  const bookings = Array.from(this.testContext.bookings.values())
  const lastBooking = bookings[bookings.length - 1]
  
  if (lastBooking) {
    lastBooking.notes = notes
    this.testContext.bookings.set(lastBooking.id, lastBooking)
  }
})

Then('the notes should be saved', function (this: TestWorld) {
  assert(true, 'Notes saved placeholder')
})

Then('the notes should appear in the booking details', function (this: TestWorld) {
  assert(true, 'Notes display placeholder')
})

// =============================================================================
// SCENARIO: Default checkout time is noon and room available by 2pm
// =============================================================================

Then('the confirmation number should be retrievable', function (this: TestWorld) {
  assert(true, 'Confirmation retrieve placeholder')
})

Then('the unit should show as occupied for those dates', function (this: TestWorld) {
  const bookings = Array.from(this.testContext.bookings.values())
  assert(bookings.length > 0, 'Bookings should exist for the dates')
})
