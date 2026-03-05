import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber'

export interface TestContext {
  currentUser: { id: string; role: 'admin' | 'booking_agent' } | null
  authToken: string | null
  amenities: Map<string, { id: string; name: string }>
  units: Map<string, { id: string; name: string; capacity: number; amenities: string[] }>
  guests: Map<string, { id: string; name: string; email: string; phone?: string }>
  bookings: Map<string, { id: string; confirmationNumber: string; unitId: string; guestId: string; checkIn: Date; checkOut: Date; status: string; totalAmount?: number; notes?: string }>
  payments: Map<string, { id: string; confirmationNumber: string; bookingId: string; guestId: string; amount: number; status: string; stripePaymentId?: string }>
  issues: Map<string, { id: string; bookingId?: string; guestId: string; title: string; description?: string; priority: string; status: string }>
  interactions: Map<string, { id: string; guestId: string; bookingId?: string; type: string; date: Date; summary: string; details?: string; outcome?: string }>
  lastError: string | null
  apiUrl: string
  lastViewedUnit: string | null
  viewedCalendarBookings: any[]
  viewedMasterCalendar: boolean
  masterCalendarBookings: any[]
  currentGuests: string[]
}

// Create initial context
export function createTestContext(): TestContext {
  return {
    currentUser: null,
    authToken: null,
    amenities: new Map(),
    units: new Map(),
    guests: new Map(),
    bookings: new Map(),
    payments: new Map(),
    issues: new Map(),
    interactions: new Map(),
    lastError: null,
    apiUrl: process.env.API_URL || 'http://localhost:3000',
    lastViewedUnit: null,
    viewedCalendarBookings: [],
    viewedMasterCalendar: false,
    masterCalendarBookings: [],
    currentGuests: [],
  }
}

// Custom World class - must extend World from Cucumber
export class TestWorld extends World {
  testContext: TestContext

  constructor(options: IWorldOptions) {
    super(options)
    this.testContext = createTestContext()
  }

  setCurrentUser(role: 'admin' | 'booking_agent', id: string = 'test-user-id') {
    this.testContext.currentUser = { id, role }
  }

  clearTestData() {
    this.testContext.amenities.clear()
    this.testContext.units.clear()
    this.testContext.guests.clear()
    this.testContext.bookings.clear()
    this.testContext.payments.clear()
    this.testContext.issues.clear()
    this.testContext.interactions.clear()
  }

  generateConfirmationNumber(prefix: string = 'CONF'): string {
    const timestamp = Date.now().toString(36).toUpperCase()
    const random = Math.random().toString(36).substring(2, 6).toUpperCase()
    return `${prefix}-${timestamp}-${random}`
  }
}

// Register the custom World constructor with Cucumber
setWorldConstructor(TestWorld)
