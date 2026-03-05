import { Before, After, BeforeAll, AfterAll, AfterStep, Status } from '@cucumber/cucumber'
import { createTestContext } from './world'

// Initialize testContext on world if not present
function initTestContext(this: any) {
  if (!this.testContext) {
    this.testContext = createTestContext()
  }
  return this.testContext
}

function clearTestData(this: any) {
  if (this.testContext) {
    this.testContext.amenities.clear()
    this.testContext.units.clear()
    this.testContext.guests.clear()
    this.testContext.bookings.clear()
    this.testContext.payments.clear()
    this.testContext.issues.clear()
    this.testContext.interactions.clear()
  }
}

// Global hooks - run once before/after all scenarios
BeforeAll(async function () {
  console.log('🚀 Starting test suite...')
})

AfterAll(async function () {
  console.log('✅ Test suite completed')
})

// Scenario hooks - run before/after each scenario
Before(async function (this: any) {
  console.log(`📋 Starting scenario...`)
  initTestContext.call(this)
  this.testContext.currentUser = null
  this.testContext.authToken = null
  this.testContext.lastError = null
  clearTestData.call(this)
})

After(async function (this: any, scenario) {
  console.log(`🏁 Finished scenario: ${scenario.pickle?.name || 'unnamed'}`)
  clearTestData.call(this)
  
  if (scenario.result?.status === Status.FAILED) {
    console.log(`❌ Scenario failed: ${scenario.pickle?.name}`)
  }
})

// Hook for tagged scenarios
Before('@admin', async function (this: any) {
  initTestContext.call(this)
  this.testContext.currentUser = { id: 'admin-test-user-id', role: 'admin' }
  console.log('   → Set up as admin user')
})

Before('@booking_agent', async function (this: any) {
  initTestContext.call(this)
  this.testContext.currentUser = { id: 'booking-agent-test-user-id', role: 'booking_agent' }
  console.log('   → Set up as booking agent user')
})

Before('@api', async function (this: any) {
  console.log('   → Setting up API context')
})

Before('@slow', async function () {
  console.log('   → Slow test detected')
})

AfterStep(async function (this: any, step) {
  // Log step execution details if needed
})
