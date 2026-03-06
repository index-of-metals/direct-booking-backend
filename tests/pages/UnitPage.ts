import { Page, Locator } from '@playwright/test';
import { BasePage } from './Page';

/**
 * Page Object for Unit management UI
 */
export class UnitPage extends BasePage {
  readonly createUnitButton: Locator;
  readonly unitNameInput: Locator;
  readonly unitCapacityInput: Locator;
  readonly nightlyRateInput: Locator;
  readonly amenityCheckboxes: Locator;
  readonly saveUnitButton: Locator;
  readonly unitList: Locator;
  readonly unitCard: Locator;

  constructor(page: Page) {
    super(page);
    
    this.createUnitButton = page.locator('button:has-text("Create Unit"), button:has-text("Add Unit")');
    this.unitNameInput = page.locator('input[name="name"]');
    this.unitCapacityInput = page.locator('input[name="capacity"]');
    this.nightlyRateInput = page.locator('input[name="nightlyRate"], input[name="rate"]');
    this.amenityCheckboxes = page.locator('input[type="checkbox"][name="amenities"]');
    this.saveUnitButton = page.locator('button:has-text("Save"), button:has-text("Create")');
    this.unitList = page.locator('.unit-list, .units-grid, [data-testid="unit-list"]');
    this.unitCard = page.locator('.unit-card, [data-testid="unit-card"]');
  }

  async goto() {
    await this.page.goto('/admin/units');
  }

  async createUnit(name: string, capacity: number, nightlyRate: number, amenities: string[] = []) {
    await this.createUnitButton.click();
    await this.unitNameInput.fill(name);
    await this.unitCapacityInput.fill(capacity.toString());
    await this.nightlyRateInput.fill(nightlyRate.toString());
    
    for (const amenity of amenities) {
      const checkbox = this.page.locator(`input[type="checkbox"][value*="${amenity}" i]`);
      await checkbox.check();
    }
    
    await this.saveUnitButton.click();
  }

  async getUnitNames(): Promise<string[]> {
    const cards = this.page.locator('.unit-card, [data-testid="unit-card"]');
    const count = await cards.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await cards.nth(i).textContent();
      if (text) names.push(text.trim());
    }
    return names;
  }
}
