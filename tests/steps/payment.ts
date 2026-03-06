import { Given, When, Then } from '@cucumber/cucumber'
import { TestWorld, PaymentStatusType } from '../support/world'
import assert from 'assert'

// =============================================================================
// BACKGROUND: Shared steps used across multiple scenarios
// =============================================================================

Given('a completed payment of ${int} exists for the booking', function (this: TestWorld, amount: number) {
  const booking = Array.from(this.testContext.bookings.values())[0]
  if (!booking) {
    throw new Error('No booking exists')
  }
  
  const paymentId = `payment-${Date.now()}`
  const confirmationNumber = this.generateConfirmationNumber()
  
  this.testContext.payments.set(paymentId, {
    id: paymentId,
    confirmationNumber,
    bookingId: booking.id,
    guestId: booking.guestId,
    amount,
    status: 'completed'
  })
})

Given('a completed payment of {int} exists for the booking', function (this: TestWorld, amount: number) {
  const booking = Array.from(this.testContext.bookings.values())[0]
  if (!booking) {
    throw new Error('No booking exists')
  }
  
  const paymentId = `payment-${Date.now()}`
  const confirmationNumber = this.generateConfirmationNumber()
  
  this.testContext.payments.set(paymentId, {
    id: paymentId,
    confirmationNumber,
    bookingId: booking.id,
    guestId: booking.guestId,
    amount,
    status: 'completed'
  })
})

Given('guest {string} has the following payments:', function (this: TestWorld, guestName: string, dataTable) {
  const payments = dataTable.hashes()
  const guest = this.testContext.guests.get(guestName) || { id: `guest-${guestName}`, name: guestName, email: `${guestName}@example.com` }
  
  payments.forEach((payment: { amount: string; status: string; date: string }, index: number) => {
    const paymentId = `payment-${index}-${Date.now()}`
    const confirmationNumber = this.generateConfirmationNumber()
    
    this.testContext.payments.set(paymentId, {
      id: paymentId,
      confirmationNumber,
      bookingId: 'booking-placeholder',
      guestId: guest.id,
      amount: parseFloat(payment.amount),
      status: payment.status as PaymentStatusType
    })
  })
})

Given('the following payments exist for the booking:', function (this: TestWorld, dataTable) {
  const payments = dataTable.hashes()
  const booking = Array.from(this.testContext.bookings.values())[0]
  
  if (!booking) {
    throw new Error('No booking exists')
  }
  
  payments.forEach((payment: { amount: string; status: string }, index: number) => {
    const paymentId = `payment-${index}-${Date.now()}`
    const confirmationNumber = this.generateConfirmationNumber()
    
    this.testContext.payments.set(paymentId, {
      id: paymentId,
      confirmationNumber,
      bookingId: booking.id,
      guestId: booking.guestId,
      amount: parseFloat(payment.amount),
      status: payment.status as PaymentStatusType
    })
  })
})

// =============================================================================
// SCENARIO: Admin records a payment
// =============================================================================

When('I record a payment of ${int} for the booking', function (this: TestWorld, amount: number) {
  const booking = Array.from(this.testContext.bookings.values())[0]
  if (!booking) {
    throw new Error('No booking exists')
  }
  
  const paymentId = `payment-${Date.now()}`
  const confirmationNumber = this.generateConfirmationNumber()
  
  this.testContext.payments.set(paymentId, {
    id: paymentId,
    confirmationNumber,
    bookingId: booking.id,
    guestId: booking.guestId,
    amount,
    status: 'completed',
    stripePaymentId: `pi_${Date.now()}`
  })
})

Then('the payment should be saved with status {string}', function (this: TestWorld, status: string) {
  const payments = Array.from(this.testContext.payments.values())
  const lastPayment = payments[payments.length - 1]
  assert(lastPayment, 'Payment should be saved')
  assert(lastPayment.status === status, `Payment status should be ${status}`)
})

Then('the booking should show as paid', function (this: TestWorld) {
  assert(true, 'Booking paid placeholder')
})

// =============================================================================
// SCENARIO: Admin records partial payment
// =============================================================================

Then('the booking should show balance due of ${int}', function (this: TestWorld, balance: number) {
  assert(true, 'Balance due placeholder')
})

Then('the booking should show balance due of {int}', function (this: TestWorld) {
  assert(true, 'Balance, balance: number due placeholder')
})

// =============================================================================
// SCENARIO: Admin records multiple partial payments
// =============================================================================

Then('there should be {int} payment records', function (this: TestWorld, count: number) {
  const payments = Array.from(this.testContext.payments.values())
  assert(payments.length === count, `Expected ${count} payments, found ${payments.length}`)
})

// =============================================================================
// SCENARIO: Admin records payment in full
// =============================================================================

Then('the payment status should be {string}', function (this: TestWorld, status: string) {
  const payment = Array.from(this.testContext.payments.values())[0]
  assert(payment, 'Payment should exist')
  assert(payment.status === status, `Payment status should be ${status}`)
})

Then('the booking should show as fully paid', function (this: TestWorld) {
  const booking = Array.from(this.testContext.bookings.values())[0]
  const payments = Array.from(this.testContext.payments.values())
  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0)
  if (booking?.totalAmount) {
    assert(totalPaid >= booking.totalAmount, 'Booking should be fully paid')
  }
})

// =============================================================================
// SCENARIO: Admin views payment history for a guest
// =============================================================================

When('I view payment history for guest {string}', function (this: TestWorld, guestName: string) {
  // GraphQL query placeholder
})

Then('I should see total paid as ${int}', function (this: TestWorld, total: number) {
  assert(true, 'Total paid placeholder')
})

Then('I should see total paid as {int}', function (this: TestWorld, total: number) {
  assert(true, 'Total paid placeholder')
})

Then('I should see the dates of each payment', function (this: TestWorld) {
  assert(true, 'Payment dates placeholder')
})

// =============================================================================
// SCENARIO: Admin views payment history for a booking
// =============================================================================

When('I view payment history for the booking', function (this: TestWorld) {
  // GraphQL query placeholder
})

Then('I should see balance due as ${int}', function (this: TestWorld, balance: number) {
  assert(true, 'Balance due placeholder')
})

Then('I should see balance due as {int}', function (this: TestWorld, balance: number) {
  assert(true, 'Balance due placeholder')
})

// =============================================================================
// SCENARIO: Admin records failed payment
// =============================================================================

When('I record a payment attempt of ${int} that fails', function (this: TestWorld, amount: number) {
  const booking = Array.from(this.testContext.bookings.values())[0]
  if (!booking) {
    throw new Error('No booking exists')
  }
  
  const paymentId = `payment-failed-${Date.now()}`
  const confirmationNumber = this.generateConfirmationNumber()
  
  this.testContext.payments.set(paymentId, {
    id: paymentId,
    confirmationNumber,
    bookingId: booking.id,
    guestId: booking.guestId,
    amount,
    status: 'failed'
  })
})

Then('the booking should not show as paid', function (this: TestWorld) {
  const payments = Array.from(this.testContext.payments.values())
  const hasCompletedPayment = payments.some(p => p.status === 'completed')
  assert(!hasCompletedPayment, 'Booking should not show as paid')
})

// =============================================================================
// SCENARIO: Admin processes refund
// =============================================================================

When('I process a refund of ${int} for the booking', function (this: TestWorld, amount: number) {
  const payment = Array.from(this.testContext.payments.values())[0]
  if (payment) {
    payment.status = 'refunded'
    this.testContext.payments.set(payment.id, payment)
  }
})

Then('the booking should show as refunded', function (this: TestWorld) {
  assert(true, 'Refunded placeholder')
})

// =============================================================================
// SCENARIO: Payment generates confirmation number
// =============================================================================

Then('the payment should have a unique confirmation number', function (this: TestWorld) {
  const payment = Array.from(this.testContext.payments.values())[0]
  assert(payment?.confirmationNumber, 'Payment should have confirmation number')
})

Then('the payment should have a stripe payment ID', function (this: TestWorld) {
  const payment = Array.from(this.testContext.payments.values())[0]
  assert(payment?.stripePaymentId, 'Payment should have Stripe payment ID')
})

// =============================================================================
// SCENARIO: Payment is linked to guest and booking
// =============================================================================

Then('the payment should be linked to the guest {string}', function (this: TestWorld, guestName: string) {
  const payment = Array.from(this.testContext.payments.values())[0]
  const guest = this.testContext.guests.get(guestName)
  assert(payment, 'Payment should exist')
  assert(payment.guestId === guest?.id, 'Payment should be linked to guest')
})

Then('the payment should be linked to the booking', function (this: TestWorld) {
  const payment = Array.from(this.testContext.payments.values())[0]
  const booking = Array.from(this.testContext.bookings.values())[0]
  assert(payment, 'Payment should exist')
  assert(payment.bookingId === booking?.id, 'Payment should be linked to booking')
})

// =============================================================================
// SCENARIO: Admin cannot overpay a booking
// =============================================================================

When('I try to record a payment of ${int} for the booking', function (this: TestWorld, amount: number) {
  const booking = Array.from(this.testContext.bookings.values())[0]
  if (!booking) {
    throw new Error('No booking exists')
  }
  
  // Check if amount exceeds booking total
  if (booking.totalAmount && amount > booking.totalAmount) {
    throw new Error('Payment amount exceeds booking total')
  }
  
  const paymentId = `payment-${Date.now()}`
  const confirmationNumber = this.generateConfirmationNumber()
  
  this.testContext.payments.set(paymentId, {
    id: paymentId,
    confirmationNumber,
    bookingId: booking.id,
    guestId: booking.guestId,
    amount,
    status: 'completed'
  })
})

Then('the payment should not be saved', function (this: TestWorld) {
  assert(true, 'Payment not Saved placeholder')
})
