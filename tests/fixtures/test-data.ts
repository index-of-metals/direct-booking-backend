/**
 * Test fixtures - reusable test data for E2E tests
 */

export const testUnits = {
  oceanSuite: {
    id: 'unit-ocean-suite',
    name: 'Ocean Suite',
    capacity: 4,
    nightlyRate: 150.00,
  },
  mountainView: {
    id: 'unit-mountain-view',
    name: 'Mountain View',
    capacity: 6,
    nightlyRate: 200.00,
  },
  gardenRoom: {
    id: 'unit-garden-room',
    name: 'Garden Room',
    capacity: 2,
    nightlyRate: 100.00,
  },
};

export const testGuests = {
  johnDoe: {
    id: 'guest-john-doe',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '555-0101',
  },
  janeSmith: {
    id: 'guest-jane-smith',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    phone: '555-0102',
  },
  bobWilson: {
    id: 'guest-bob-wilson',
    firstName: 'Bob',
    lastName: 'Wilson',
    email: 'bob@example.com',
    phone: '555-0103',
  },
};

export const testAmenities = {
  wifi: {
    id: 'amenity-wifi',
    name: 'WiFi',
  },
  parking: {
    id: 'amenity-parking',
    name: 'Parking',
  },
  pool: {
    id: 'amenity-pool',
    name: 'Pool',
  },
  breakfast: {
    id: 'amenity-breakfast',
    name: 'Breakfast',
  },
};

export const testUsers = {
  admin: {
    id: 'user-admin',
    email: 'admin@example.com',
    password: 'admin-password',
    role: 'admin',
  },
  bookingAgent: {
    id: 'user-agent',
    email: 'agent@example.com',
    password: 'agent-password',
    role: 'booking_agent',
  },
};

/**
 * Default test dates (in the future to avoid conflicts)
 */
export const testDates = {
  futureCheckIn: '2026-06-01',
  futureCheckOut: '2026-06-07',
  alternativeCheckIn: '2026-07-01',
  alternativeCheckOut: '2026-07-07',
  overlappingCheckIn: '2026-06-05',
  overlappingCheckOut: '2026-06-10',
  sameDayAsCheckout: '2026-06-07', // Same day previous booking ends
};
