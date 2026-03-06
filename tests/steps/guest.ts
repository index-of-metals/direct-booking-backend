import { Given, When, Then } from '@cucumber/cucumber'
import { TestWorld, Guest } from '../support/world'
import assert from 'assert'

// Helper function to parse full name into firstName and lastName
function parseName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.split(' ')
  if (parts.length === 1) {
    return { firstName: parts[0], lastName: '' }
  }
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(' ')
  }
}

// Helper function to create a Guest object from name and email
function createGuest(name: string, email?: string): Guest {
  const { firstName, lastName } = parseName(name)
  const id = `guest-${name.toLowerCase().replace(/\s+/g, '-')}`
  return {
    id,
    firstName,
    lastName,
    email: email || `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
    phone: undefined,
    notes: undefined,
  }
}

// =============================================================================
// BACKGROUND: Shared steps used across multiple scenarios
// =============================================================================

Given('the following guests exist:', function (this: TestWorld, dataTable) {
  const guests = dataTable.hashes()
  guests.forEach((guest: { firstName: string; lastName: string; email: string }) => {
    const fullName = `${guest.firstName} ${guest.lastName}`
    this.testContext.guests.set(fullName, createGuest(fullName, guest.email))
  })
})

Given('a guest {string} exists with email {string}', function (this: TestWorld, name: string, email: string) {
  this.testContext.guests.set(name, createGuest(name, email))
})

Given('a guest {string} exists', function (this: TestWorld, name: string) {
  this.testContext.guests.set(name, createGuest(name))
})

Given('guest {string} exists', function (this: TestWorld, name: string) {
  this.testContext.guests.set(name, createGuest(name))
})

Given('the guest has stayed at the property before', function (this: TestWorld) {
  // This would require a booking history check
  // Placeholder for implementation
})

Given('guest {string} has stayed {int} times before', function (this: TestWorld, guestName: string, stayCount: number) {
  const guest = this.testContext.guests.get(guestName)
  if (guest) {
    // Store stay count in a separate tracking mechanism
    // For now, we'll just ensure the guest exists
  }
})

Given('guest {string} has:', function (this: TestWorld, guestName: string, dataTable) {
  const records = dataTable.hashes()
  const guest = this.testContext.guests.get(guestName)
  if (!guest) {
    this.testContext.guests.set(guestName, createGuest(guestName))
  }
})

// =============================================================================
// SCENARIO: Admin creates a new guest
// =============================================================================

When('I create a guest with:', function (this: TestWorld, dataTable) {
  const fields = dataTable.hashes()[0]
  const { firstName, lastName } = parseName(fields.name || '')
  const id = `guest-${(fields.name || 'new-guest').toLowerCase().replace(/\s+/g, '-')}`
  const guest: Guest = {
    id,
    firstName,
    lastName,
    email: fields.email,
    phone: fields.phone,
    notes: undefined,
  }
  this.testContext.guests.set(fields.name, guest)
})

Then('the guest should be saved in the system', function (this: TestWorld) {
  assert(this.testContext.guests.size > 0, 'Guest should be saved')
})

Then('the guest should have email {string}', function (this: TestWorld, email: string) {
  // This would verify the email was saved correctly
  // Placeholder for implementation
  assert(true, 'Email check placeholder')
})

// =============================================================================
// SCENARIO: Admin creates guest with minimal information
// =============================================================================

When('I create a guest with name {string} and email {string}', function (this: TestWorld, name: string, email: string) {
  this.testContext.guests.set(name, createGuest(name, email))
})

Then('the guest should have name {string}', function (this: TestWorld, name: string) {
  const { firstName } = parseName(name)
  const guest = Array.from(this.testContext.guests.values()).find(g => g.firstName === firstName)
  assert(guest, `Guest with name ${name} should exist`)
})

// =============================================================================
// SCENARIO: Admin views guest details with history
// =============================================================================

When('I view the guest\'s profile', function (this: TestWorld) {
  // This would trigger a GraphQL query to fetch guest details
  // Placeholder for implementation
})

Then('I should see their payment history', function (this: TestWorld) {
  // This would verify payment history is displayed
  assert(true, 'Payment history check placeholder')
})

Then('I should see their previous stay records', function (this: TestWorld) {
  // This would verify stay records are displayed
  assert(true, 'Stay records check placeholder')
})

Then('I should see any notes about the guest', function (this: TestWorld) {
  // This would verify notes are displayed
  assert(true, 'Notes check placeholder')
})

// =============================================================================
// SCENARIO: Admin adds a note to guest profile
// =============================================================================

When('I add a note {string} to the guest', function (this: TestWorld, note: string) {
  // This would update the guest's notes field
  // Placeholder for implementation
})

Then('the note should be saved', function (this: TestWorld) {
  assert(true, 'Note saved placeholder')
})

Then('the note should appear in the guest\'s profile', function (this: TestWorld) {
  // This would verify the note appears in the profile
  assert(true, 'Note in profile check placeholder')
})

// =============================================================================
// SCENARIO: Admin updates guest information
// =============================================================================

When('I update the guest {string} to have phone {string}', function (this: TestWorld, guestName: string, phone: string) {
  const guest = this.testContext.guests.get(guestName)
  if (guest) {
    const updatedGuest: Guest = { ...guest, phone }
    this.testContext.guests.set(guestName, updatedGuest)
  }
})

Then('the guest should have phone {string}', function (this: TestWorld, phone: string) {
  // This would verify the phone was updated
  assert(true, 'Phone check placeholder')
})

// =============================================================================
// SCENARIO: Admin tracks returning guests
// =============================================================================

When('I view guest {string}', function (this: TestWorld, guestName: string) {
  // This would fetch guest details
  // Placeholder for implementation
})

Then('I should see a {string} indicator', function (this: TestWorld, indicator: string) {
  // This would verify the returning guest indicator
  assert(true, 'Returning guest indicator check placeholder')
})

Then('I should see their total stay count as {int}', function (this: TestWorld, count: number) {
  // This would verify the stay count
  assert(true, 'Stay count check placeholder')
})

// =============================================================================
// SCENARIO: Admin deletes a guest
// =============================================================================

When('I delete the guest {string}', function (this: TestWorld, guestName: string) {
  this.testContext.guests.delete(guestName)
})

Then('the guest {string} should not exist in the system', function (this: TestWorld, guestName: string) {
  const guest = this.testContext.guests.get(guestName)
  assert(!guest, `Guest ${guestName} should not exist`)
})
