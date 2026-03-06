import { Page, Locator } from '@playwright/test';
import { BasePage } from './Page';

/**
 * Page Object for Guest management UI
 */
export class GuestPage extends BasePage {
  readonly createGuestButton: Locator;
  readonly guestFirstNameInput: Locator;
  readonly guestLastNameInput: Locator;
  readonly guestEmailInput: Locator;
  readonly guestPhoneInput: Locator;
  readonly saveGuestButton: Locator;
  readonly guestList: Locator;
  readonly guestDetails: Locator;
  readonly paymentHistory: Locator;
  readonly stayHistory: Locator;
  readonly addNoteButton: Locator;
  readonly noteInput: Locator;
  readonly saveNoteButton: Locator;

  constructor(page: Page) {
    super(page);
    
    this.createGuestButton = page.locator('button:has-text("Create Guest"), button:has-text("Add Guest")');
    this.guestFirstNameInput = page.locator('input[name="firstName"]');
    this.guestLastNameInput = page.locator('input[name="lastName"]');
    this.guestEmailInput = page.locator('input[name="email"]');
    this.guestPhoneInput = page.locator('input[name="phone"]');
    this.saveGuestButton = page.locator('button:has-text("Save"), button:has-text("Create")');
    this.guestList = page.locator('.guest-list, .guests-table, [data-testid="guest-list"]');
    this.guestDetails = page.locator('.guest-details, [data-testid="guest-details"]');
    this.paymentHistory = page.locator('.payment-history, [data-testid="payment-history"]');
    this.stayHistory = page.locator('.stay-history, .booking-history, [data-testid="stay-history"]');
    this.addNoteButton = page.locator('button:has-text("Add Note")');
    this.noteInput = page.locator('textarea[name="note"], textarea[id="note"], input[name="note"]');
    this.saveNoteButton = page.locator('button:has-text("Save Note")');
  }

  async goto() {
    await this.page.goto('/admin/guests');
  }

  async createGuest(firstName: string, lastName: string, email: string, phone?: string) {
    await this.createGuestButton.click();
    await this.guestFirstNameInput.fill(firstName);
    await this.guestLastNameInput.fill(lastName);
    await this.guestEmailInput.fill(email);
    if (phone) {
      await this.guestPhoneInput.fill(phone);
    }
    await this.saveGuestButton.click();
  }

  async searchGuest(query: string) {
    const searchInput = this.page.locator('input[placeholder*="search"], input[name="search"]');
    await searchInput.fill(query);
    await this.page.keyboard.press('Enter');
  }

  async getGuestNames(): Promise<string[]> {
    const rows = this.page.locator('.guest-row, tr, [data-testid="guest-row"]');
    const count = await rows.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await rows.nth(i).textContent();
      if (text) names.push(text.trim());
    }
    return names;
  }
}
