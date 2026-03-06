import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber'

// Import actual types from generated GraphQL schema
import {
  BookingStatusType,
  PaymentStatusType,
  IssuePriorityType,
  IssueStatusType,
  GuestInteractionTypeType,
  UserRoleType,
  Amenity,
  Unit,
  Guest,
  Booking,
  Payment,
  Issue,
  GuestInteraction,
  User,
} from '../../types/generated'

// Re-export for use in step definitions
export { 
  BookingStatusType, 
  PaymentStatusType, 
  IssuePriorityType, 
  IssueStatusType, 
  GuestInteractionTypeType, 
  UserRoleType,
  Amenity,
  Unit,
  Guest,
  Booking,
  Payment,
  Issue,
  GuestInteraction,
  User,
}

// Use generated types for test context with flexibility for test data
// These allow both ID references and full objects for relationships
export type TestAmenity = Amenity
export type TestUnit = Unit
export type TestGuest = Guest
export type TestBooking = Booking
export type TestPayment = Payment
export type TestIssue = Issue
export type TestInteraction = GuestInteraction

export interface TestContext {
  currentUser: { id: string; role: UserRoleType } | null
  authToken: string | null
  amenities: Map<string, any>
  units: Map<string, any>
  guests: Map<string, any>
  bookings: Map<string, any>
  payments: Map<string, any>
  issues: Map<string, any>
  interactions: Map<string, any>
  lastError: string | null
  apiUrl: string
  lastViewedUnit: string | null
  viewedCalendarBookings: any[]
  viewedMasterCalendar: boolean
  masterCalendarBookings: any[]
  currentGuests: string[]
  // Booking UI workflow properties
  currentPage: string | null
  viewingAvailableUnits: boolean
  creatingBooking: boolean
  bookingFormOpen: boolean
  selectedCheckIn: Date | null
  selectedCheckOut: Date | null
  availableUnits: any[]
  selectedUnit: any | null
  selectedGuest: any | null
  bookingConfirmed: boolean
  creatingNewGuest: boolean
  searchResults: any[]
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
    // Booking UI workflow properties
    currentPage: null,
    viewingAvailableUnits: false,
    creatingBooking: false,
    bookingFormOpen: false,
    selectedCheckIn: null,
    selectedCheckOut: null,
    availableUnits: [],
    selectedUnit: null,
    selectedGuest: null,
    bookingConfirmed: false,
    creatingNewGuest: false,
    searchResults: [],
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

  generateConfirmationNumber(): string {
    // Generate exactly 8 characters: 2 letters + 6 alphanumeric
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let result = ''
    // First 2 characters as letters
    for (let i = 0; i < 2; i++) {
      result += chars.charAt(Math.floor(Math.random() * 26))
    }
    // Next 6 characters as alphanumeric
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return result
  }

  // Helper method to simulate availability check for booking UI
  updateAvailableUnits() {
    const allUnits = Array.from(this.testContext.units.values())
    const checkIn = this.testContext.selectedCheckIn
    const checkOut = this.testContext.selectedCheckOut
    
    if (!checkIn || !checkOut) {
      this.testContext.availableUnits = []
      return
    }
    
    const existingBookings = Array.from(this.testContext.bookings.values())
    
    this.testContext.availableUnits = allUnits.filter((unit: any) => {
      const unitBookings = existingBookings.filter((b: any) => b.unitId === unit.id)
      const hasOverlap = unitBookings.some((b: any) => 
        b.status !== 'cancelled' &&
        !(b.checkOut <= checkIn || b.checkIn >= checkOut)
      )
      return !hasOverlap
    })
  }
}

// Register the custom World constructor with Cucumber
setWorldConstructor(TestWorld)
