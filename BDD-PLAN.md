# BDD (Behavior Driven Development) Plan
## Rental Property Management System - KeystoneJS Backend

---

## 1. Project Overview

This document outlines the Behavior Driven Development approach for building a multi-unit vacation rental property management system using KeystoneJS.

### Business Requirements Summary
- Administrative web application for managing multi-unit vacation rentals
- Calendar management (per-unit with React Big Calendar + aggregated list view)
- Guest management with payment history and notes
- Issue reporting from guests
- Record of all past guest interactions, payments, and issues
- Stripe payment processing

### MVP Scope Clarifications
- **Single client → Open Source**: Built for one client first, then published as OSS
- **Primary concerns**: Maintainability and Security
- **Two user roles**:
  - **Admin**: Full privileges (can do everything)
  - **Booking Agent**: Can manage bookings, guests, payments, issues, interactions; CANNOT modify property details (units, amenities)
- **Calendar**: React Big Calendar for individual units; list view for master/aggregated bookings
- **Booking validation**: Prevent overlapping bookings per unit (throw error)
- **PMS/OTA**: Not required for MVP (omitted entirely)
- **Performance testing**: Not required for MVP

---

## 2. Recommended BDD Stack

### Testing Framework
- **@cucumber/cucumber** (v10.x) - Industry-standard BDD framework with Gherkin language support
- **@cucumber/pretty-formatter** - For readable test output
- **Jest** - For unit tests (Keystone's native testing environment)

### API Testing
- **supertest** - For testing GraphQL/Express endpoints
- **@types/supertest** - TypeScript definitions
- **React Testing Library** - For Admin UI integration tests if needed

### Dependencies to Install
```json
{
  "@cucumber/cucumber": "^10.0.0",
  "@cucumber/pretty-formatter": "^1.0.0",
  "supertest": "^6.3.0",
  "@types/supertest": "^6.0.0",
  "jest": "^29.0.0",
  "@types/jest": "^29.0.0",
  "@keystone-6/core": "^6.0.0"
}
```

---

## 3. Feature Modules & Gherkin Scenarios

### 3.1 Unit Management

**Feature: Property Unit Management**

```gherkin
Feature: Property Unit Management
  As an admin
  I want to manage rental units
  So that I can organize my properties

  Scenario: Admin creates a new unit
    Given I am authenticated as an admin
    When I create a unit with name "Ocean Suite" and capacity 4
    Then the unit should be saved in the system
    And the unit should appear in the unit list

  Scenario: Admin creates multiple units
    Given I am authenticated as an admin
    When I create the following units:
      | name         | capacity | description              |
      | Ocean Suite  | 4        | Beachfront with ocean    |
      | Mountain View| 6        | Mountain retreat         |
      | Garden Room  | 2        | Cozy garden-facing       |
    Then all 3 units should exist in the system
```

### 3.2 Guest Management

**Feature: Guest Information Management**

```gherkin
Feature: Guest Information Management
  As an admin
  I want to manage guest information
  So that I can track visitor details and history

  Scenario: Admin creates a new guest
    Given I am authenticated as an admin
    When I create a guest with:
      | field       | value              |
      | name        | John Doe           |
      | email       | john@example.com   |
      | phone       | +1-555-0123        |
    Then the guest should be saved in the system

  Scenario: Admin views guest details with history
    Given I am authenticated as an admin
    And a guest "John Doe" exists with email "john@example.com"
    And the guest has stayed at the property before
    When I view the guest's profile
    Then I should see their payment history
    And I should see their previous stay records
    And I should see any notes about the guest

  Scenario: Admin adds a note to guest profile
    Given I am authenticated as an admin
    And a guest "Jane Smith" exists
    When I add a note "VIP guest - prefers ground floor" to the guest
    Then the note should be saved
    And the note should appear in the guest's profile

  Scenario: Admin tracks returning guests
    Given I am authenticated as an admin
    And guest "Bob Wilson" has stayed 3 times before
    When I view guest "Bob Wilson"
    Then I should see a "returning guest" indicator
    And I should see their total stay count as 3
```

### 3.3 Booking & Calendar Management

**Feature: Booking Calendar Management**

```gherkin
Feature: Booking Calendar Management
  As an admin
  I want to view and manage bookings on a calendar
  So that I can track property occupancy

  Scenario: Admin creates a booking
    Given I am authenticated as an admin
    And unit "Ocean Suite" exists and is available
    And guest "John Doe" exists
    When I create a booking from "2026-06-01" to "2026-06-07" for guest "John Doe" in unit "Ocean Suite"
    Then the booking should be saved with status "confirmed"
    And the unit should show as occupied for those dates

  Scenario: Admin views individual unit calendar
    Given I am authenticated as an admin
    And unit "Ocean Suite" has bookings:
      | guest       | check-in   | check_out  |
      | John Doe    | 2026-06-01 | 2026-06-07 |
      | Jane Smith  | 2026-06-15 | 2026-06-20 |
    When I view the calendar for unit "Ocean Suite"
    Then I should see occupancy from June 1-7
    And I should see occupancy from June 15-20
    And I should see availability between bookings

  Scenario: Admin views master calendar
    Given I am authenticated as an admin
    And the following bookings exist:
      | unit         | guest       | check_in   | check_out  |
      | Ocean Suite  | John Doe    | 2026-06-01 | 2026-06-07 |
      | Mountain View| Jane Smith  | 2026-06-03 | 2026-06-10 |
    When I view the master calendar
    Then I should see all units with their occupancy
    And I should see overlapping bookings highlighted

  Scenario: Booking prevents overlapping dates
    Given I am authenticated as an admin
    And unit "Ocean Suite" is booked from "2026-06-01" to "2026-06-07"
    When I try to create a booking for "2026-06-05" to "2026-06-10"
    Then I should see an error "Dates conflict with existing booking"
    And the booking should not be created

  Scenario: Admin checks out a guest
    Given I am authenticated as an admin
    And an active booking exists for guest "John Doe" in unit "Ocean Suite"
    When I check out the guest
    Then the booking status should be "completed"
    And the checkout date should be recorded

  Scenario: Admin views current guests
    Given I am authenticated as an admin
    And bookings exist:
      | unit         | guest       | status     | check_in   | check_out  |
      | Ocean Suite  | John Doe    | active     | 2026-03-01 | 2026-03-07 |
      | Mountain View| Jane Smith  | confirmed  | 2026-03-10 | 2026-03-15 |
    When I view current guests
    Then I should see "John Doe" in "Ocean Suite"
    And I should not see "Jane Smith" (booking not yet started)
```

### 3.4 Payment Processing

**Feature: Stripe Payment Integration**

```gherkin
Feature: Stripe Payment Integration
  As an admin
  I want to process payments through Stripe
  So that I can collect payment for bookings

  Scenario: Admin records a payment
    Given I am authenticated as an admin
    And a booking exists for guest "John Doe" with total amount 500
    When I record a payment of $500 for the booking
    Then the payment should be saved with status "completed"
    And the booking should show as paid

  Scenario: Admin records partial payment
    Given I am authenticated as an admin
    And a booking exists for guest "John Doe" with total amount 1000
    When I record a payment of $500 for the booking
    Then the payment should be saved with status "completed"
    And the booking should show balance due of $500

  Scenario: Admin views payment history
    Given I am authenticated as an admin
    And guest "John Doe" has payments:
      | amount | status    | date       |
      | 500    | completed | 2026-01-15 |
      | 250    | completed | 2026-02-20 |
    When I view payment history for guest "John Doe"
    Then I should see total paid as $750
    And I should see 2 payment records
```

### 3.5 Issue Reporting

**Feature: Guest Issue Management**

```gherkin
Feature: Guest Issue Management
  As an admin
  I want to track issues reported by guests
  So that I can resolve them quickly

  Scenario: Guest reports an issue
    Given I am authenticated as an admin
    And an active booking exists for guest "Jane Smith" in unit "Ocean Suite"
    When the guest reports an issue:
      | field       | value              |
      | title       | AC not working     |
      | description | Air conditioning   |
      |             | is blowing warm    |
      |             | air                |
      | priority    | high               |
    Then the issue should be saved with status "open"
    And it should be linked to the booking

  Scenario: Admin views open issues
    Given I am authenticated as an admin
    And issues exist:
      | title           | status | booking_guest |
      | AC not working  | open   | Jane Smith   |
      | WiFi issues     | open   | John Doe     |
      | Towel missing   | resolved | Jane Smith |
    When I view open issues
    Then I should see 2 open issues
    And "AC not working" should have priority "high"

  Scenario: Admin resolves an issue
    Given I am authenticated as an admin
    And an open issue "AC not working" exists for booking "Ocean Suite"
    When I resolve the issue with note "Replaced thermostat"
    Then the issue status should be "resolved"
    And the resolution note should be saved
```

### 3.6 Guest Interactions

**Feature: Guest Interaction History**

```gherkin
Feature: Guest Interaction History
  As an admin
  I want to record all interactions with guests
  So that I have a complete history

  Scenario: Admin logs a phone call
    Given I am authenticated as an admin
    And guest "John Doe" exists
    When I log an interaction:
      | field       | value                    |
      | type        | phone call               |
      | date        | 2026-03-01               |
      | summary     | Guest asked for late     |
      |             | checkout                 |
      | outcome     | Approved 2pm checkout    |
    Then the interaction should be saved
    And it should appear in guest's interaction history

  Scenario: Admin views complete guest history
    Given I am authenticated as an admin
    And guest "John Doe" has:
      - 2 previous bookings
      - 3 payments
      - 1 resolved issue
      - 2 interactions
    When I view the complete guest history
    Then I should see all bookings chronologically
    And I should see all payments
    And I should see all issues
    And I should see all interactions
```

---

## 4. Data Model (KeystoneJS Lists)

Based on the requirements and scenarios, the following lists need to be defined:

### 4.1 User (Extended from existing)
| Field | Type | Description |
|-------|------|-------------|
| role | select | admin, booking_agent |

### 4.2 Amenity
| Field | Type | Description |
|-------|------|-------------|
| name | text | Amenity name (e.g., "WiFi", "Pool", "AC") |

### 4.3 Unit
| Field | Type | Description |
|-------|------|-------------|
| name | text | Unit name (e.g., "Ocean Suite") |
| description | document | Unit description |
| capacity | integer | Maximum guests |
| amenities | relationship | Many-to-many with Amenity |

### 4.4 Guest
| Field | Type | Description |
|-------|------|-------------|
| name | text | Guest full name |
| email | text | Contact email |
| phone | text | Contact phone |
| notes | document | Admin notes about guest |
| isReturningGuest | virtual | Boolean indicating repeat visitor |

### 4.5 Booking
| Field | Type | Description |
|-------|------|-------------|
| confirmationNumber | text | Unique booking confirmation number |
| unit | relationship | Reference to Unit |
| guest | relationship | Reference to Guest |
| checkIn | timestamp | Arrival date/time |
| checkOut | timestamp | Departure date/time |
| status | select | confirmed, active, completed, cancelled |
| totalAmount | decimal | Total booking cost |
| notes | document | Booking-specific notes |

### 4.6 Payment
| Field | Type | Description |
|-------|------|-------------|
| confirmationNumber | text | Unique payment confirmation number |
| booking | relationship | Reference to Booking |
| guest | relationship | Reference to Guest |
| amount | decimal | Payment amount |
| status | select | no_payment, partial, completed, failed, refunded |
| stripePaymentId | text | Stripe transaction ID |
| paymentDate | timestamp | When payment was made |

### 4.7 Issue
| Field | Type | Description |
|-------|------|-------------|
| booking | relationship | Reference to Booking |
| guest | relationship | Reference to Guest |
| title | text | Issue title |
| description | document | Detailed description |
| priority | select | low, medium, high, urgent |
| status | select | open, in_progress, resolved |
| resolution | document | Resolution notes |
| reportedAt | timestamp | When issue was reported |
| resolvedAt | timestamp | When issue was resolved |

### 4.8 GuestInteraction
| Field | Type | Description |
|-------|------|-------------|
| guest | relationship | Reference to Guest |
| booking | relationship | Optional reference to Booking |
| type | select | phone, email, in_person, note |
| date | timestamp | When interaction occurred |
| summary | text | Brief summary |
| details | document | Detailed notes |
| outcome | text | Result of interaction |

### Access Control Matrix

| Action | Admin | Booking Agent |
|--------|-------|---------------|
| Create Users | YES | NO |
| Edit/Delete Users | YES | NO |
| Create/Edit/Delete Amenities | YES | NO |
| Create/Edit/Delete Units | YES | NO |
| Create/Edit/Delete Bookings | YES | YES |
| Create/Edit/Delete Guests | YES | YES |
| Create/Edit/Delete Payments | YES | YES |
| Create/Edit/Delete Issues | YES | YES |
| Create/Edit/Delete Interactions | YES | YES |
| View All | YES | YES |

---

## 5. Implementation Phases

### Phase 1: Infrastructure Setup
- [x] Install BDD dependencies
- [x] Create `cucumber.js` configuration
- [ ] Create `tsconfig.test.json` for test compilation
- [ ] Set up test database configuration
- [ ] Create `tests/support/hooks.ts` for setup/teardown
- [ ] Create `tests/support/world.ts` for test context

### Phase 2: Data Model Implementation
- [x] Implement Amenity list in schema (simple tag list)
- [x] Implement Unit list in schema
- [x] Implement Guest list in schema
- [x] Implement Booking list in schema (with overlapping date validation)
- [x] Implement Payment list in schema
- [x] Implement Issue list in schema
- [x] Implement GuestInteraction list in schema
- [x] Implement role-based access control

### Phase 3: Feature File Development
- [x] Create `tests/features/unit-management.feature`
- [x] Create `tests/features/guest-management.feature`
- [x] Create `tests/features/booking-calendar.feature`
- [x] Create `tests/features/payment-processing.feature`
- [x] Create `tests/features/issue-reporting.feature`
- [x] Create `tests/features/guest-interactions.feature`

### Phase 4: Step Definitions
- [x] Create `tests/support/world.ts` for test context
- [x] Create `tests/support/hooks.ts` for setup/teardown
- [x] Create `tests/steps/unit-steps.ts`
- [x] Create `tests/steps/guest-steps.ts`
- [x] Create `tests/steps/booking-steps.ts`
- [x] Create `tests/steps/payment-steps.ts`
- [x] Create `tests/steps/issue-steps.ts`
- [x] Create `tests/steps/interaction-steps.ts`

### Phase 5: Integration
- [x] Implement Stripe payment integration (`lib/stripe.ts`)
- [x] Add booking overlap validation hook (`lib/validation.ts`)
- [x] Add React Big Calendar utilities (`lib/calendar.ts`)
- [x] Create aggregated list view utilities (`lib/calendar.ts`)

---

## 6. Test Configuration Files

### 6.1 cucumber.js
```javascript
module.exports = {
  default: {
    format: ['@cucumber/pretty-formatter', 'json:reports/cucumber.json'],
    paths: ['tests/features/**/*.feature'],
    require: ['tests/steps/**/*.ts', 'tests/support/hooks.ts'],
    worldParameters: {
      apiUrl: process.env.API_URL || 'http://localhost:3000'
    }
  }
}
```

### 6.2 Package.json scripts
```json
{
  "test": "cucumber-js",
  "test:report": "cucumber-js --format html:reports/cucumber-report.html"
}
```

---

## 7. Testing Strategy (DECIDED)

### Database Configuration

| Environment | Database | Configuration |
|-------------|----------|---------------|
| Local Development | SQLite | `file:./keystone.db` |
| Unit/Integration Tests | SQLite | `file:./test-${process.env.JEST_WORKER_ID}.db` |
| CI/CD | MySQL | Docker container |
| Production | MySQL | Production MySQL server |

**Approach**: SQLite for tests (one database per Jest worker thread), MySQL for CI/CD and production to mirror production environment.

### Stripe Testing Strategy

| Test Type | Approach | Rationale |
|-----------|----------|-----------|
| Unit Tests | Mock | Fast, no network calls, complete control over edge cases |
| Integration Tests | Mock | Test error handling, no external dependencies |
| Acceptance/E2E Tests | Stripe Test Mode | Full payment flow validation with real Stripe API |
| CI/CD | Stripe Test Mode | Production-like validation |

**Approach**: Mock Stripe for unit and integration tests; use Stripe Test API for acceptance/E2E tests as deployment approaches.

### Test Types

| Type | Framework | Purpose |
|------|-----------|---------|
| Unit Tests | Jest | Test individual functions, hooks, business logic |
| Integration Tests | Jest | Test GraphQL resolvers, data validation |
| Acceptance Tests | Cucumber.js | BDD scenarios, user workflows |
| Admin UI Tests | React Testing Library | If needed for UI components |

### Authentication in Tests

- Implement simple authentication scheme for tests
- Use test users with appropriate roles
- Consider using Keystone's `sudo()` for administrative test operations

### Seed Data

- Create seed scripts for sample data (units, guests, bookings)
- Useful for development, demos, and test data setup

---

## 8. Open Questions

The following questions have been addressed by project decisions:

1. ✅ **Database for testing**: SQLite for local tests (fast), MySQL Docker for CI/CD
2. ✅ **Stripe testing**: Mock for unit/integration, Stripe Test API for E2E
3. ✅ **Admin UI testing**: React Testing Library if needed
4. ✅ **Seed data**: Will create seed scripts for sample data
5. ✅ **Access control**: Will implement simple authentication scheme for tests

---

## 9. File Structure

After implementation, the project structure should look like:

```
rental-property-backend/
├── BDD-PLAN.md                 # This document
├── cucumber.js                 # Cucumber configuration
├── tsconfig.test.json          # Test TypeScript config
├── package.json                # Updated with test deps
├── tests/
│   ├── support/
│   │   ├── hooks.ts           # Before/after hooks
│   │   └── world.ts          # Test world/context
│   ├── features/
│   │   ├── unit-management.feature
│   │   ├── guest-management.feature
│   │   ├── booking-calendar.feature
│   │   ├── payment-processing.feature
│   │   ├── issue-reporting.feature
│   │   └── guest-interactions.feature
│   └── steps/
│       ├── unit-steps.ts
│       ├── guest-steps.ts
│       ├── booking-steps.ts
│       ├── payment-steps.ts
│       ├── issue-steps.ts
│       └── interaction-steps.ts
└── src/                        # Main application
    ├── keystone.ts
    ├── schema.ts
    └── auth.ts
```

---

*Document created for BDD planning purposes. Update as requirements evolve.*
