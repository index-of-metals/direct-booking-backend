import { Page, Locator } from '@playwright/test';
import { BasePage } from './Page';

/**
 * Page Object for the Booking creation UI
 */
export class BookingPage extends BasePage {
  readonly createBookingButton: Locator;
  readonly checkInInput: Locator;
  readonly checkOutInput: Locator;
  readonly unitSelector: Locator;
  readonly guestSelector: Locator;
  readonly confirmButton: Locator;
  readonly availableUnitsList: Locator;
  readonly confirmationNumber: Locator;
  readonly errorMessage: Locator;
  readonly successMessage: Locator;
  readonly newGuestButton: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    
    // Main UI elements
    this.createBookingButton = page.locator('button:has-text("Create Booking")');
    this.confirmButton = page.locator('button:has-text("Confirm Booking")');
    this.newGuestButton = page.locator('button:has-text("Create New Guest"), button:has-text("Add New Guest")');
    
    // Form inputs
    this.checkInInput = page.locator('input[name="checkIn"], input[id="checkIn"], input[placeholder*="check-in"], input[type="date"]:nth-of-type(1)').first();
    this.checkOutInput = page.locator('input[name="checkOut"], input[id="checkOut"], input[placeholder*="check-out"], input[type="date"]:nth-of-type(2)').first();
    this.unitSelector = page.locator('select[name="unit"], select[id="unit"], .unit-select, [data-testid="unit-select"]').first();
    this.guestSelector = page.locator('select[name="guest"], select[id="guest"], .guest-select, [data-testid="guest-select"]').first();
    
    // New guest form
    this.firstNameInput = page.locator('input[name="firstName"], input[id="firstName"]').first();
    this.lastNameInput = page.locator('input[name="lastName"], input[id="lastName"]').first();
    this.emailInput = page.locator('input[name="email"], input[id="email"]').first();
    
    // Search
    this.searchInput = page.locator('input[name="search"], input[placeholder*="search"], input[type="search"]').first();
    this.searchButton = page.locator('button:has-text("Search")');
    
    // Results
    this.availableUnitsList = page.locator('.available-units .unit, .units-list .unit, [data-testid="available-units"] .unit-card');
    this.confirmationNumber = page.locator('.confirmation-number, [data-testid="confirmation-number"], .booking-confirmation');
    this.errorMessage = page.locator('.error, .error-message, [data-testid="error"], .alert-danger');
    this.successMessage = page.locator('.success, .success-message, [data-testid="success"], .alert-success');
  }

  async goto() {
    await this.page.goto('/admin/bookings/new');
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

  async createNewGuest() {
    await this.newGuestButton.click();
  }

  async fillGuestDetails(firstName: string, lastName: string, email: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
  }

  async searchBooking(query: string) {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }

  async getAvailableUnits(): Promise<string[]> {
    const count = await this.availableUnitsList.count();
    const units: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await this.availableUnitsList.nth(i).textContent();
      if (text) units.push(text.trim());
    }
    return units;
  }

  async getConfirmationNumber(): Promise<string> {
    return await this.confirmationNumber.textContent() || '';
  }
}
