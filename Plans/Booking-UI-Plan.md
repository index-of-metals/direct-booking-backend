# Booking UI Plan

## Overview

This document outlines the plan to create a booking page and workflow that satisfies the updated BookingBusinessRequirements.

---

## Updated Requirements Summary

**Core Workflow:**
1. User navigates to the booking page
2. User clicks "Create Booking"
3. User selects a date range for the booking
4. System presents available units based on the selected dates
5. User picks a unit
6. User creates the booking

---

## Implementation Phases

### Phase 1: Booking Page Setup

#### 1.1 Create Booking Page Component
- Create admin page at `/bookings` path
- Add "Create Booking" button
- Layout with date selection area

#### 1.2 Date Selection
- Check-in date picker
- Check-out date picker
- Validation: check-out must be after check-in
- Minimum stay validation (optional)

---

### Phase 2: Availability Search

#### 2.1 Query Available Units
- On date selection, query database for available units
- Filter out units with overlapping bookings
- Return list of available units with details

#### 2.2 Display Available Units
- Show available units in a grid/list
- Display unit name, capacity, amenities, price
- Allow selection of unit

---

### Phase 3: Booking Creation

#### 3.1 Booking Form
- Pre-fill with selected dates and unit
- Guest selection (existing or create new)
- Optional: notes field

#### 3.2 Submit Booking
- Validate no overlaps (server-side)
- Generate confirmation number
- Save booking to database
- Show success message

---

## GraphQL Queries Needed

### Query Available Units
```graphql
query GetAvailableUnits($checkIn: DateTime!, $checkOut: DateTime!) {
  units {
    id
    name
    capacity
    price
    amenities { name }
    bookings(where: {
      status: { notEquals: "cancelled" }
      OR: [
        { checkIn: { gte: $checkOut } }
        { checkOut: { lte: $checkIn } }
      ]
    }) {
      id
    }
  }
}
```

### Mutation Create Booking
```graphql
mutation CreateBooking($data: BookingCreateInput!) {
  createBooking(data: $data) {
    id
    confirmationNumber
    checkIn
    checkOut
    status
  }
}
```

---

## File Structure

```
rental-property-backend/
├── keystone.ts                          # Admin UI configuration
├── admin/
│   └── components/
│       └── pages/
│           └── BookingPage.tsx          # Main booking page
└── Plans/
    └── Booking-UI-Plan.md               # This document
```

---

## Dependencies

Required npm packages:
- `react-big-calendar` - Calendar for availability display
- `date-fns` - Date manipulation
- `@apollo/client` - GraphQL client (for Keystone admin)

---

## Acceptance Criteria

1. User can navigate to booking page
2. User can click "Create Booking" button
3. User can select check-in and check-out dates
4. System displays only units available for selected dates
5. User can select a unit from available options
6. User can complete booking creation
7. Booking is saved with unique confirmation number
8. Overlapping bookings are prevented (already implemented)

---

## BDD Test Scenarios

See `tests/features/booking-calendar.feature` for test scenarios.

---

*Document created: March 2026*
