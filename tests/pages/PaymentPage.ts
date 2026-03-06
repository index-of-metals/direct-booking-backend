import { Page, Locator } from '@playwright/test';
import { BasePage } from './Page';

/**
 * Page Object for Payment processing UI
 */
export class PaymentPage extends BasePage {
  readonly recordPaymentButton: Locator;
  readonly amountInput: Locator;
  readonly paymentMethodSelector: Locator;
  readonly processPaymentButton: Locator;
  readonly paymentHistory: Locator;
  readonly refundButton: Locator;
  readonly refundAmountInput: Locator;
  readonly confirmRefundButton: Locator;
  readonly paymentStatus: Locator;
  readonly balanceDue: Locator;
  readonly totalPaid: Locator;

  constructor(page: Page) {
    super(page);
    
    this.recordPaymentButton = page.locator('button:has-text("Record Payment"), button:has-text("Add Payment")');
    this.amountInput = page.locator('input[name="amount"]');
    this.paymentMethodSelector = page.locator('select[name="paymentMethod"], select[id="paymentMethod"]');
    this.processPaymentButton = page.locator('button:has-text("Process Payment"), button:has-text("Record Payment")');
    this.paymentHistory = page.locator('.payment-history, [data-testid="payment-history"]');
    this.refundButton = page.locator('button:has-text("Refund"), button:has-text("Process Refund")');
    this.refundAmountInput = page.locator('input[name="refundAmount"]');
    this.confirmRefundButton = page.locator('button:has-text("Confirm Refund"), button:has-text("Process Refund")');
    this.paymentStatus = page.locator('.payment-status, [data-testid="payment-status"]');
    this.balanceDue = page.locator('.balance-due, [data-testid="balance-due"]');
    this.totalPaid = page.locator('.total-paid, [data-testid="total-paid"]');
  }

  async goto() {
    await this.page.goto('/admin/payments');
  }

  async recordPayment(amount: number, method: string = 'card') {
    await this.recordPaymentButton.click();
    await this.amountInput.fill(amount.toString());
    await this.paymentMethodSelector.selectOption({ label: method });
    await this.processPaymentButton.click();
  }

  async processRefund(amount: number) {
    await this.refundButton.click();
    await this.refundAmountInput.fill(amount.toString());
    await this.confirmRefundButton.click();
  }

  async getPaymentHistory(): Promise<string[]> {
    const rows = this.page.locator('.payment-row, [data-testid="payment-row"]');
    const count = await rows.count();
    const history: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await rows.nth(i).textContent();
      if (text) history.push(text.trim());
    }
    return history;
  }

  async getBalanceDue(): Promise<string> {
    return await this.balanceDue.textContent() || '';
  }

  async getTotalPaid(): Promise<string> {
    return await this.totalPaid.textContent() || '';
  }
}
