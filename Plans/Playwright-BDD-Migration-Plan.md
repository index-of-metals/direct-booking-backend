# Playwright-BDD Migration Plan

## Overview

This plan outlines the migration from CucumberJS to playwright-bdd for end-to-end testing of the rental property backend. The goal is to leverage Playwright's browser automation capabilities while maintaining the human-readable Gherkin feature specifications.

## Important: Preserve Existing Cucumber Setup

**DO NOT delete any existing Cucumber files or dependencies** during this migration. The old tests will be archived and may serve as reference or fallback.

---

## Phase 1: Installation & Setup

### 1.1 Install playwright-bdd

```bash
# Install Playwright if not already installed
npm install -D @playwright/test

# Install playwright-bdd generator
npm install -D playwright-bdd

# Install Playwright browsers
npx playwright install chromium
```

### 1.2 Update package.json scripts

Add new test script:

```json
{
  "scripts": {
    "test:e2e": "playwright test",
    "test:e2e:headed": "playwright test --headed",
    "test:e2e:ui": "playwright test --ui"
  }
}
```

### 1.3 Create Playwright configuration

Create `playwright.config.ts` in project root:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: 'reports/playwright' }],
    ['list']
  ],
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
```

---

## Phase 2: Directory Restructuring

### 2.1 Rename existing test directory

```bash
# Rename tests to tests_old
mv tests tests_old
```

### 2.2 Create new tests directory structure

```
tests/
├── features/           # Gherkin feature files (copied from tests_old)
├── pages/              # Page Object Models
├── fixtures/            # Test data and fixtures
├── playwright.config.ts
└── bdd.ts              # playwright-bdd entry point
```

### 2.3 Copy feature files

```bash
# Copy all feature files to new location
cp -r tests_old/features tests/
```

---

## Phase 3: Page Object Model Setup

### 3.1 Create base page

Create `tests/pages/Page.ts`:

```typescript
import { Page, Locator } from '@playwright/test';

export class Page {
  constructor(public page: Page) {}

  async goto(path: string) {
    await this.page.goto(path);
  }

  async click(selector: string) {
    await this.page.click(selector);
  }

  async fill(selector: string, value: string) {
    await this.page.fill(selector, value);
  }
}
```

### 3.2 Create page objects

Create page objects for each major UI area:

- `tests/pages/BookingPage.ts` - Booking creation UI
- `tests/pages/GuestPage.ts` - Guest management UI
- `tests/pages/UnitPage.ts` - Unit management UI
- `tests/pages/PaymentPage.ts` - Payment processing UI

### 3.3 Example: BookingPage

```typescript
import { Page, Locator } from '@playwright/test';

export class BookingPage {
  readonly page: Page;
  readonly createBookingButton: Locator;
  readonly checkInInput: Locator;
  readonly checkOutInput: Locator;
  readonly unitSelector: Locator;
  readonly guestSelector: Locator;
  readonly confirmButton: Locator;
  readonly availableUnitsList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.createBookingButton = page.locator('button:has-text("Create Booking")');
    this.checkInInput = page.locator('input[name="checkIn"]');
    this.checkOutInput = page.locator('input[name="checkOut"]');
    this.unitSelector = page.locator('select[name="unit"]');
    this.guestSelector = page.locator('select[name="guest"]');
    this.confirmButton = page.locator('button:has-text("Confirm Booking")');
    this.availableUnitsList = page.locator('.available-units .unit');
  }

  async goto() {
    await this.page.goto('/bookings/new');
  }

  async selectDates(checkIn: string, checkOut: string) {
    await this.checkInInput.fill(checkIn);
    await this.checkOutInput.fill(checkOut);
  }

  async selectUnit(unitName: string) {
    await this.unitSelector.selectOption({ label: unitName });
  }

  async selectGuest(guestName: string) {
    await this.guestSelector.selectOption({ label: guestName });
  }

  async confirmBooking() {
    await this.confirmButton.click();
  }

  async getAvailableUnits(): Promise<string[]> {
    return this.availableUnitsList.allTextContents();
  }
}
```

---

## Phase 4: Translate Step Definitions to Playwright

### 4.1 Map Cucumber steps to Playwright actions

| Cucumber Step | Playwright Action |
|--------------|-------------------|
| `Given I am authenticated as an admin` | Set auth cookie/token via API |
| `Given I am on the booking page` | `await bookingPage.goto()` |
| `When I click "Create Booking"` | `await bookingPage.createBookingButton.click()` |
| `When I select check-in date "2026-06-01"` | `await bookingPage.checkInInput.fill('2026-06-01')` |
| `Then I should see "Ocean Suite" as available` | Assert in available units list |

### 4.2 Create step binding file

Create `tests/bdd.ts` as the main entry point:

```typescript
import { test as bdd } from 'playwright-bdd';
import { Given, When, Then } from './steps';

// Export bdd test for use in feature files
export { bdd };
```

### 4.3 Create step definitions

Create `tests/steps/booking.ts`:

```typescript
import { When, Then, Given } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { BookingPage } from '../pages/BookingPage';

export const bookingSteps = {
  Given: {
    'I am on the booking page': async ({ page }: { page: Page }) => {
      const bookingPage = new BookingPage(page);
      await bookingPage.goto();
    },
    'I have selected dates {string} to {string}': async (
      { page }: { page: Page },
      checkIn: string,
      checkOut: string
    ) => {
      const bookingPage = new BookingPage(page);
      await bookingPage.selectDates(checkIn, checkOut);
    },
    'a booking exists for {string} from {string} to {string}': async (
      { page }: { page: Page },
      unitName: string,
      checkIn: string,
      checkOut: string
    ) => {
      // Call API to create booking
      await createBookingAPI(unitName, checkIn, checkOut);
    },
  },
  
  When: {
    'I click "Create Booking"': async ({ page }: { page: Page }) => {
      const bookingPage = new BookingPage(page);
      await bookingPage.createBookingButton.click();
    },
    'I select check-in date {string}': async (
      { page }: { page: Page },
      date: string
    ) => {
      const bookingPage = new BookingPage(page);
      await bookingPage.checkInInput.fill(date);
    },
    // ... more steps
  },
  
  Then: {
    'I should see {string} as available': async (
      { page }: { page: Page },
      unitName: string
    ) => {
      const bookingPage = new BookingPage(page);
      const units = await bookingPage.getAvailableUnits();
      expect(units).toContain(unitName);
    },
    'I should see available units for the selected dates': async ({ page }: { page: Page }) => {
      const bookingPage = new BookingPage(page);
      const units = await bookingPage.getAvailableUnits();
      expect(units.length).toBeGreaterThan(0);
    },
    // ... more steps
  },
};
```

---

## Phase 5: Handling API/GraphQL Operations

### 5.1 Create API helper

For scenarios that need backend operations (create booking, create guest, etc.):

```typescript
// tests/helpers/api.ts
import { request } from '@playwright/test';

const API_BASE = process.env.API_URL || 'http://localhost:3000/api/graphql';

export async function graphqlRequest(query: string, variables: object = {}) {
  const response = await request.post(API_BASE, {
    data: { query, variables },
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return response.json();
}

export async function createBooking(unitId: string, checkIn: string, checkOut: string, guestId: string) {
  return graphqlRequest(`
    mutation CreateBooking($input: BookingCreateInput!) {
      createBooking(data: $input) {
        id
        confirmationNumber
      }
    }
  `, { input: { unit: unitId, checkIn, checkOut, guest: guestId } });
}
```

### 5.2 Update steps that need API

```typescript
Given('a booking exists for {string} from {string} to {string}', async ({}, unitName, checkIn, checkOut) => {
  // Use API to create booking in database
  await createBookingAPI(unitName, checkIn, checkOut);
});
```

---

## Phase 6: Test Data Management

### 6.1 Create fixture files

Create test data that can be reused across scenarios:

```typescript
// tests/fixtures/test-data.ts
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
};

export const testGuests = {
  johnDoe: {
    id: 'guest-john-doe',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
  },
  janeSmith: {
    id: 'guest-jane-smith',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
  },
};
```

### 6.2 Use fixtures in steps

```typescript
Given('the following units exist:', async ({}, dataTable) => {
  for (const unit of dataTable.hashes()) {
    await createUnitAPI(unit);
  }
});
```

---

## Phase 7: Running Tests

### 7.1 Run all tests

```bash
npm run test:e2e
```

### 7.2 Run with UI mode

```bash
npm run test:e2e:ui
```

### 7.3 Run headed (visible browser)

```bash
npm run test:e2e:headed
```

### 7.4 Run specific feature

```bash
npx playwright test tests/features/booking-calendar.feature
```

---

## Feature File Compatibility Notes

### Column Format Changes Required

Some existing feature files use incompatible column formats. Update these:

**Before (Cucumber format):**
```gherkin
And the following guests exist:
  | name        | email             |
  | John Doe    | john@example.com  |
```

**After (playwright-bdd format):**
```gherkin
And the following guests exist:
  | firstName | lastName | email             |
  | John      | Doe      | john@example.com  |
```

### Features to Update

| File | Required Changes |
|------|-----------------|
| `payment-processing.feature` | Change guest `name` to `firstName`/`lastName` |
| `guest-management.feature` | May need similar updates |
| `guest-interactions.feature` | Check column formats |

---

## Rollback Plan

If playwright-bdd doesn't meet needs:

1. Keep `tests_old/` directory intact
2. Keep Cucumber dependencies in `package.json`
3. Simply run `npm test` (Cucumber) or `npm run test:e2e` (Playwright)

---

## Files to Create/Modify

### New Files
- `playwright.config.ts` - Playwright configuration
- `tests/pages/Page.ts` - Base page class
- `tests/pages/BookingPage.ts` - Booking page object
- `tests/pages/GuestPage.ts` - Guest page object
- `tests/pages/UnitPage.ts` - Unit page object
- `tests/pages/PaymentPage.ts` - Payment page object
- `tests/helpers/api.ts` - GraphQL API helper
- `tests/fixtures/test-data.ts` - Test data fixtures
- `tests/steps/booking.ts` - Booking step definitions
- `tests/steps/guest.ts` - Guest step definitions
- `tests/steps/payment.ts` - Payment step definitions
- `tests/steps/unit.ts` - Unit step definitions

### Modified Files
- `package.json` - Add playwright-bdd dependencies and scripts

### Preserved Files (in tests_old/)
- All existing Cucumber feature files
- All existing step definition files
- `tests/support/world.ts`
- `tests/support/hooks.ts`

---

## Execution Order

1. Phase 1: Install dependencies
2. Phase 2: Rename tests directory
3. Phase 3: Create page objects
4. Phase 4: Create step definitions
5. Phase 5: Set up API helpers
6. Phase 6: Create fixtures
7. Phase 7: Run and verify tests

---

## Success Criteria

- All feature files run via Playwright
- Tests interact with real browser and API
- Page objects provide clean abstraction
- Test output is readable and actionable
- Can toggle between Cucumber and Playwright testing
