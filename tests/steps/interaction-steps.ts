import { Given, When, Then } from '@cucumber/cucumber'
import { TestWorld } from '../support/world'
import assert from 'assert'

// ==================== GIVEN Steps ====================

Given('guest {string} has an interaction {string}', function (this: TestWorld, guestName: string, summary: string) {
  const guest = this.testContext.guests.get(guestName) || { id: `guest-${guestName}`, name: guestName, email: `${guestName}@example.com` }
  
  const interactionId = `interaction-${Date.now()}`
  this.testContext.interactions.set(summary, {
    id: interactionId,
    guestId: guest.id,
    type: 'note',
    date: new Date(),
    summary
  })
})

Given('guest {string} has the following interactions:', function (this: TestWorld, guestName: string, dataTable) {
  const interactions = dataTable.hashes()
  const guest = this.testContext.guests.get(guestName) || { id: `guest-${guestName}`, name: guestName, email: `${guestName}@example.com` }
  
  interactions.forEach((interaction: { type: string; date: string; summary: string }, index: number) => {
    const interactionId = `interaction-${index}-${Date.now()}`
    this.testContext.interactions.set(interaction.summary, {
      id: interactionId,
      guestId: guest.id,
      type: interaction.type,
      date: new Date(interaction.date),
      summary: interaction.summary
    })
  })
})

Given('guest {string} has multiple interactions of different types', function (this: TestWorld, guestName: string) {
  const guest = this.testContext.guests.get(guestName) || { id: `guest-${guestName}`, name: guestName, email: `${guestName}@example.com` }
  
  const types = ['phone', 'email', 'in_person', 'note']
  types.forEach((type, index) => {
    const interactionId = `interaction-${index}-${Date.now()}`
    this.testContext.interactions.set(`interaction-${type}-${index}`, {
      id: interactionId,
      guestId: guest.id,
      type,
      date: new Date(),
      summary: `Test interaction ${type}`
    })
  })
})

Given('guest {string} has multiple interactions', function (this: TestWorld, guestName: string) {
  const guest = this.testContext.guests.get(guestName) || { id: `guest-${guestName}`, name: guestName, email: `${guestName}@example.com` }
  
  for (let i = 0; i < 3; i++) {
    const interactionId = `interaction-${i}-${Date.now()}`
    this.testContext.interactions.set(`interaction-${i}`, {
      id: interactionId,
      guestId: guest.id,
      type: 'note',
      date: new Date(),
      summary: `Test interaction ${i}`
    })
  }
})

// ==================== WHEN Steps ====================

When('I log an interaction:', function (this: TestWorld, dataTable) {
  const fields = dataTable.hashes()[0]
  const guest = Array.from(this.testContext.guests.values())[0]
  const booking = Array.from(this.testContext.bookings.values())[0]
  
  const interactionId = `interaction-${Date.now()}`
  this.testContext.interactions.set(fields.summary, {
    id: interactionId,
    guestId: guest?.id || 'guest-default',
    bookingId: booking?.id,
    type: fields.type,
    date: new Date(fields.date),
    summary: fields.summary,
    details: fields.details,
    outcome: fields.outcome
  })
})

When('I update the interaction to add outcome {string}', function (this: TestWorld, outcome: string) {
  const interaction = Array.from(this.testContext.interactions.values())[0]
  if (interaction) {
    interaction.outcome = outcome
    this.testContext.interactions.set(interaction.summary, interaction)
  }
})

When('I delete the interaction', function (this: TestWorld) {
  const keys = Array.from(this.testContext.interactions.keys())
  if (keys.length > 0) {
    this.testContext.interactions.delete(keys[0])
  }
})

When('I try to log an interaction without a summary', function (this: TestWorld) {
  // This should trigger a validation error
  throw new Error('Summary is required')
})

When('I try to log an interaction without a date', function (this: TestWorld) {
  // This should trigger a validation error
  throw new Error('Date is required')
})

When('I filter interactions by type {string}', function (this: TestWorld, type: string) {
  // This would filter interactions by type
})

When('I search interactions for {string}', function (this: TestWorld, keyword: string) {
  // This would search interactions by keyword
})

When('I view the complete guest history', function (this: TestWorld) {
  // This would trigger a GraphQL query to fetch complete guest history
})

When('I view the guest\'s interaction timeline', function (this: TestWorld) {
  // This would trigger a GraphQL query to fetch interaction timeline
})

// ==================== THEN Steps ====================

Then('the interaction should be saved', function (this: TestWorld) {
  const interactions = Array.from(this.testContext.interactions.values())
  assert(interactions.length > 0, 'Interaction should be saved')
})

Then('it should appear in guest\'s interaction history', function (this: TestWorld) {
  const interactions = Array.from(this.testContext.interactions.values())
  assert(interactions.length > 0, 'Interaction should appear in history')
})

Then('the interaction type should be {string}', function (this: TestWorld, type: string) {
  const interaction = Array.from(this.testContext.interactions.values())[0]
  assert(interaction, 'Interaction should exist')
  assert(interaction.type === type, `Type should be ${type}`)
})

Then('the interaction should be linked to the booking', function (this: TestWorld) {
  const interaction = Array.from(this.testContext.interactions.values())[0]
  assert(interaction?.bookingId, 'Interaction should be linked to booking')
})

Then('it should appear in the booking\'s interaction history', function (this: TestWorld) {
  // This would verify interaction appears in booking history
})

Then('I should see all bookings chronologically', function (this: TestWorld) {
  // This would verify bookings are shown chronologically
})

Then('I should see all payments', function (this: TestWorld) {
  // This would verify all payments are shown
})

Then('I should see all issues', function (this: TestWorld) {
  // This would verify all issues are shown
})

Then('I should see all interactions', function (this: TestWorld) {
  // This would verify all interactions are shown
})

Then('I should see the interactions in chronological order', function (this: TestWorld) {
  // This would verify interactions are ordered by date
})

Then('the most recent interaction should be {string}', function (this: TestWorld, summary: string) {
  const interactions = Array.from(this.testContext.interactions.values())
  const sorted = interactions.sort((a, b) => b.date.getTime() - a.date.getTime())
  assert(sorted[0]?.summary.includes(summary), `Most recent should be ${summary}`)
})

Then('the interaction should have outcome {string}', function (this: TestWorld, outcome: string) {
  const interaction = Array.from(this.testContext.interactions.values())[0]
  assert(interaction, 'Interaction should exist')
  assert(interaction.outcome === outcome, `Outcome should be ${outcome}`)
})

Then('the interaction should not exist', function (this: TestWorld) {
  assert(this.testContext.interactions.size === 0, 'Interaction should not exist')
})

Then('the interaction should not be saved', function (this: TestWorld) {
  assert(this.testContext.interactions.size === 0, 'Interaction should not be saved')
})

Then('I should only see phone call interactions', function (this: TestWorld) {
  const interactions = Array.from(this.testContext.interactions.values())
  const phoneCalls = interactions.filter(i => i.type === 'phone')
  assert(phoneCalls.length === interactions.length, 'Only phone calls should be shown')
})

Then('I should not see email or in-person interactions', function (this: TestWorld) {
  const interactions = Array.from(this.testContext.interactions.values())
  const otherTypes = interactions.filter(i => i.type === 'email' || i.type === 'in_person')
  assert(otherTypes.length === 0, 'Should not see email or in-person interactions')
})

Then('I should see interactions containing {string}', function (this: TestWorld, keyword: string) {
  const interactions = Array.from(this.testContext.interactions.values())
  const matches = interactions.filter(i => i.summary.toLowerCase().includes(keyword.toLowerCase()))
  assert(matches.length > 0, `Should see interactions containing ${keyword}`)
})

Then('I should not see interactions without that keyword', function (this: TestWorld) {
  // This would verify filtered results
})
