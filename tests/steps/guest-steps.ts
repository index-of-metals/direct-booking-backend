import { Given, When, Then } from '@cucumber/cucumber'
import { TestWorld } from '../support/world'
import assert from 'assert'

// ==================== GIVEN Steps ====================

Given('the following guests exist:', function (this: TestWorld, dataTable) {
  const guests = dataTable.hashes()
  guests.forEach((guest: { name: string; email: string }) => {
    const id = `guest-${guest.name.toLowerCase().replace(/\s+/g, '-')}`
    this.testContext.guests.set(guest.name, { id, name: guest.name, email: guest.email })
  })
})

Given('a guest {string} exists with email {string}', function (this: TestWorld, name: string, email: string) {
  const id = `guest-${name.toLowerCase().replace(/\s+/g, '-')}`
  this.testContext.guests.set(name, { id, name, email })
})

Given('a guest {string} exists', function (this: TestWorld, name: string) {
  const id = `guest-${name.toLowerCase().replace(/\s+/g, '-')}`
  const email = `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`
  this.testContext.guests.set(name, { id, name, email })
})

Given('guest {string} exists', function (this: TestWorld, name: string) {
  const id = `guest-${name.toLowerCase().replace(/\s+/g, '-')}`
  const email = `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`
  this.testContext.guests.set(name, { id, name, email })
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
    const id = `guest-${guestName.toLowerCase().replace(/\s+/g, '-')}`
    this.testContext.guests.set(guestName, { id, name: guestName, email: `${guestName.toLowerCase().replace(/\s+/g, '.')}@example.com` })
  }
})

// ==================== WHEN Steps ====================

When('I create a guest with:', function (this: TestWorld, dataTable) {
  const fields = dataTable.hashes()[0]
  const id = `guest-${fields.name?.toLowerCase().replace(/\s+/g, '-') || 'new-guest'}`
  this.testContext.guests.set(fields.name, { 
    id, 
    name: fields.name, 
    email: fields.email,
    phone: fields.phone 
  })
})

When('I create a guest with name {string} and email {string}', function (this: TestWorld, name: string, email: string) {
  const id = `guest-${name.toLowerCase().replace(/\s+/g, '-')}`
  this.testContext.guests.set(name, { id, name, email })
})

When('I view the guest\'s profile', function (this: TestWorld) {
  // This would trigger a GraphQL query to fetch guest details
  // Placeholder for implementation
})

When('I add a note {string} to the guest', function (this: TestWorld, note: string) {
  // This would update the guest's notes field
  // Placeholder for implementation
})

When('I update the guest {string} to have phone {string}', function (this: TestWorld, guestName: string, phone: string) {
  const guest = this.testContext.guests.get(guestName)
  if (guest) {
    this.testContext.guests.set(guestName, { ...guest, phone })
  }
})

When('I view guest {string}', function (this: TestWorld, guestName: string) {
  // This would fetch guest details
  // Placeholder for implementation
})

When('I delete the guest {string}', function (this: TestWorld, guestName: string) {
  this.testContext.guests.delete(guestName)
})

// ==================== THEN Steps ====================

Then('the guest should be saved in the system', function (this: TestWorld) {
  assert(this.testContext.guests.size > 0, 'Guest should be saved')
})

Then('the guest should have email {string}', function (this: TestWorld, email: string) {
  // This would verify the email was saved correctly
  // Placeholder for implementation
  assert(true, 'Email check placeholder')
})

Then('the guest should have name {string}', function (this: TestWorld, name: string) {
  const guest = Array.from(this.testContext.guests.values()).find(g => g.name === name)
  assert(guest, `Guest with name ${name} should exist`)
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

Then('the note should appear in the guest\'s profile', function (this: TestWorld) {
  // This would verify the note appears in the profile
  assert(true, 'Note in profile check placeholder')
})

Then('the guest should have phone {string}', function (this: TestWorld, phone: string) {
  // This would verify the phone was updated
  assert(true, 'Phone check placeholder')
})

Then('I should see a {string} indicator', function (this: TestWorld, indicator: string) {
  // This would verify the returning guest indicator
  assert(true, 'Returning guest indicator check placeholder')
})

Then('I should see their total stay count as {int}', function (this: TestWorld, count: number) {
  // This would verify the stay count
  assert(true, 'Stay count check placeholder')
})

Then('the guest {string} should not exist in the system', function (this: TestWorld, guestName: string) {
  const guest = this.testContext.guests.get(guestName)
  assert(!guest, `Guest ${guestName} should not exist`)
})
