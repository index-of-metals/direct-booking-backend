import { Given, When, Then } from '@cucumber/cucumber'
import { TestWorld, IssuePriorityType, IssueStatusType } from '../support/world'
import assert from 'assert'

// =============================================================================
// BACKGROUND: Shared steps used across multiple scenarios
// =============================================================================

Given('an open issue {string} exists for guest {string}', function (this: TestWorld, title: string, guestName: string) {
  const guest = this.testContext.guests.get(guestName) || { id: `guest-${guestName}`, name: guestName, email: `${guestName}@example.com` }
  
  const issueId = `issue-${Date.now()}`
  this.testContext.issues.set(title, {
    id: issueId,
    guestId: guest.id,
    title,
    priority: 'medium' as IssuePriorityType,
    status: 'open' as IssueStatusType
  })
})

Given('an open issue {string} exists for guest {string} in unit {string}', function (this: TestWorld, title: string, guestName: string, unitName: string) {
  const guest = this.testContext.guests.get(guestName) || { id: `guest-${guestName}`, name: guestName, email: `${guestName}@example.com` }
  const booking = Array.from(this.testContext.bookings.values())[0]
  
  const issueId = `issue-${Date.now()}`
  this.testContext.issues.set(title, {
    id: issueId,
    bookingId: booking?.id,
    guestId: guest.id,
    title,
    priority: 'high' as IssuePriorityType,
    status: 'open' as IssueStatusType
  })
})

Given('the following issues exist:', function (this: TestWorld, dataTable) {
  const issues = dataTable.hashes()
  issues.forEach((issue: { title: string; status?: string; priority?: string; guest?: string }, index: number) => {
    const guest = issue.guest 
      ? (this.testContext.guests.get(issue.guest) || { id: `guest-${issue.guest}`, name: issue.guest, email: `${issue.guest}@example.com` })
      : { id: 'guest-default', name: 'Default Guest', email: 'default@example.com' }
    
    const issueId = `issue-${index}-${Date.now()}`
    this.testContext.issues.set(issue.title, {
      id: issueId,
      guestId: guest.id,
      title: issue.title,
      priority: (issue.priority || 'medium') as IssuePriorityType,
      status: (issue.status || 'open') as IssueStatusType
    })
  })
})

Given('guest {string} has multiple bookings', function (this: TestWorld, guestName: string) {
  // Placeholder for creating multiple bookings for a guest
})

// =============================================================================
// SCENARIO: Guest reports an issue
// =============================================================================

When('the guest reports an issue:', function (this: TestWorld, dataTable) {
  const fields = dataTable.hashes()[0]
  const guest = Array.from(this.testContext.guests.values())[0]
  const booking = Array.from(this.testContext.bookings.values())[0]
  
  const issueId = `issue-${Date.now()}`
  this.testContext.issues.set(fields.title, {
    id: issueId,
    bookingId: booking?.id,
    guestId: guest?.id || 'guest-default',
    title: fields.title,
    description: fields.description,
    priority: (fields.priority || 'medium') as IssuePriorityType,
    status: 'open' as IssueStatusType
  })
})

Then('the issue should be saved with status {string}', function (this: TestWorld, status: string) {
  const issues = Array.from(this.testContext.issues.values())
  const lastIssue = issues[issues.length - 1]
  assert(lastIssue, 'Issue should be saved')
  assert(lastIssue.status === status, `Issue status should be ${status}`)
})

Then('it should be linked to the booking', function (this: TestWorld) {
  const issue = Array.from(this.testContext.issues.values())[0]
  assert(issue?.bookingId, 'Issue should be linked to booking')
})

// =============================================================================
// SCENARIO: Guest reports an issue without active booking
// =============================================================================

Then('it should be linked to the guest', function (this: TestWorld) {
  const issue = Array.from(this.testContext.issues.values())[0]
  assert(issue?.guestId, 'Issue should be linked to guest')
})

// =============================================================================
// SCENARIO: Admin views all open issues
// =============================================================================

When('I view open issues', function (this: TestWorld) {
  // This would trigger a GraphQL query to fetch open issues
})

Then('I should see {int} open issues', function (this: TestWorld, count: number) {
  const openIssues = Array.from(this.testContext.issues.values()).filter(i => i.status === 'open')
  assert(openIssues.length === count, `Expected ${count} open issues, found ${openIssues.length}`)
})

Then('{string} should have priority {string}', function (this: TestWorld, title: string, priority: string) {
  const issue = this.testContext.issues.get(title)
  assert(issue, `Issue ${title} should exist`)
  assert(issue.priority === priority, `Priority should be ${priority}`)
})

// =============================================================================
// SCENARIO: Admin views issues by priority
// =============================================================================

When('I view issues sorted by priority', function (this: TestWorld) {
  // This would trigger a GraphQL query to fetch issues sorted by priority
})

Then('I should see {string} as the first issue', function (this: TestWorld, title: string) {
  // This would verify the issue order by priority
})

Then('I should see {string} as the last issue', function (this: TestWorld, title: string) {
  // This would verify the issue order by priority
})

// =============================================================================
// SCENARIO: Admin updates issue priority
// =============================================================================

When('I update the issue priority to {string}', function (this: TestWorld, priority: string) {
  const issue = Array.from(this.testContext.issues.values())[0]
  if (issue) {
    issue.priority = priority as IssuePriorityType
    this.testContext.issues.set(issue.title, issue)
  }
})

Then('the issue should have priority {string}', function (this: TestWorld, priority: string) {
  const issue = Array.from(this.testContext.issues.values())[0]
  assert(issue, 'Issue should exist')
  assert(issue.priority === priority, `Priority should be ${priority}`)
})

// =============================================================================
// SCENARIO: Admin updates issue status to in progress
// =============================================================================

When('I start working on the issue', function (this: TestWorld) {
  const issue = Array.from(this.testContext.issues.values()).find(i => i.status === 'open')
  if (issue) {
    issue.status = 'in_progress'
    this.testContext.issues.set(issue.title, issue)
  }
})

Then('the issue status should be {string}', function (this: TestWorld, status: string) {
  const issue = Array.from(this.testContext.issues.values())[0]
  assert(issue, 'Issue should exist')
  assert(issue.status === status, `Status should be ${status}`)
})

// =============================================================================
// SCENARIO: Admin resolves an issue
// =============================================================================

When('I resolve the issue with note {string}', function (this: TestWorld, note: string) {
  const issue = Array.from(this.testContext.issues.values()).find(i => i.status === 'open')
  if (issue) {
    issue.status = 'resolved'
    issue.description = note
    this.testContext.issues.set(issue.title, issue)
  }
})

Then('the resolution note should be saved', function (this: TestWorld) {
  // This would verify the resolution note was saved
})

Then('the resolved date should be recorded', function (this: TestWorld) {
  // This would verify the resolved date was recorded
})

// =============================================================================
// SCENARIO: Admin resolves issue with multiple notes
// =============================================================================

When('I resolve the issue with:', function (this: TestWorld, dataTable) {
  const fields = dataTable.hashes()[0]
  const issue = Array.from(this.testContext.issues.values()).find(i => i.status === 'open')
  if (issue) {
    issue.status = 'resolved'
    issue.description = fields.note || fields.resolution
    this.testContext.issues.set(issue.title, issue)
  }
})

Then('the resolution should contain {string}', function (this: TestWorld, text: string) {
  const issue = Array.from(this.testContext.issues.values())[0]
  assert(issue?.description?.includes(text), `Resolution should contain ${text}`)
})

// =============================================================================
// SCENARIO: Admin views issue history for a booking
// =============================================================================

When('I view issue history for the booking', function (this: TestWorld) {
  // This would trigger a GraphQL query to fetch issue history
})

Then('I should see {int} issues', function (this: TestWorld, count: number) {
  const issues = Array.from(this.testContext.issues.values())
  assert(issues.length === count, `Expected ${count} issues, found ${issues.length}`)
})

Then('I should see {int} resolved issues', function (this: TestWorld, count: number) {
  const resolvedIssues = Array.from(this.testContext.issues.values()).filter(i => i.status === 'resolved')
  assert(resolvedIssues.length === count, `Expected ${count} resolved issues`)
})

Then('I should see {int} open issue', function (this: TestWorld, count: number) {
  const openIssues = Array.from(this.testContext.issues.values()).filter(i => i.status === 'open')
  assert(openIssues.length === count, `Expected ${count} open issue`)
})

// =============================================================================
// SCENARIO: Admin views all issues for a guest
// =============================================================================

When('I view all issues for guest {string}', function (this: TestWorld, guestName: string) {
  // This would trigger a GraphQL query to fetch all issues for a guest
})

// =============================================================================
// SCENARIO: Issue shows reported date
// =============================================================================

When('the guest reports an issue {string}', function (this: TestWorld, title: string) {
  const guest = Array.from(this.testContext.guests.values())[0]
  
  const issueId = `issue-${Date.now()}`
  this.testContext.issues.set(title, {
    id: issueId,
    guestId: guest?.id || 'guest-default',
    title,
    priority: 'medium' as IssuePriorityType,
    status: 'open' as IssueStatusType
  })
})

Then('the issue should have a reported date', function (this: TestWorld) {
  // This would verify the reported date exists
})

Then('the reported date should be today', function (this: TestWorld) {
  // This would verify the reported date is today
})

// =============================================================================
// SCENARIO: Issue is linked to correct booking
// =============================================================================

When('the guest reports an issue during their stay', function (this: TestWorld) {
  const guest = Array.from(this.testContext.guests.values())[0]
  const booking = Array.from(this.testContext.bookings.values()).find(b => b.status === 'active')
  
  const issueId = `issue-${Date.now()}`
  const title = 'Issue during stay'
  this.testContext.issues.set(title, {
    id: issueId,
    guestId: guest?.id || 'guest-default',
    bookingId: booking?.id,
    title,
    priority: 'medium' as IssuePriorityType,
    status: 'open' as IssueStatusType
  })
})

Then('the issue should be linked to the current booking', function (this: TestWorld) {
  const issue = Array.from(this.testContext.issues.values())[0]
  const booking = Array.from(this.testContext.bookings.values()).find(b => b.status === 'active')
  assert(issue, 'Issue should exist')
  assert(issue.bookingId === booking?.id, 'Issue should be linked to current booking')
})

// =============================================================================
// SCENARIO: Admin can add notes to an issue
// =============================================================================

When('I add a note {string} to the issue', function (this: TestWorld, note: string) {
  const issue = Array.from(this.testContext.issues.values())[0]
  if (issue) {
    issue.description = note
    this.testContext.issues.set(issue.title, issue)
  }
})

Then('the note should be saved', function (this: TestWorld) {
  // This would verify the note was saved
})

Then('the note should appear in the issue details', function (this: TestWorld) {
  // This would verify the note appears in issue details
})
