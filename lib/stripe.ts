import Stripe from 'stripe'

// Initialize Stripe with API key from environment
// Use test key for development/testing
const stripeSecretKey = process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder'

export const stripe = new Stripe(stripeSecretKey, {
  apiVersion: '2024-12-18.acacia',
  typescript: true,
})

// Payment intent creation options
export interface CreatePaymentIntentOptions {
  amount: number // Amount in cents
  currency?: string
  bookingId: string
  guestEmail: string
  description?: string
}

export interface PaymentIntentResult {
  success: boolean
  paymentIntentId?: string
  clientSecret?: string
  error?: string
}

// Create a payment intent for a booking
export async function createPaymentIntent(
  options: CreatePaymentIntentOptions
): Promise<PaymentIntentResult> {
  try {
    const { amount, bookingId, guestEmail, description } = options
    const currency = options.currency || 'usd'

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      metadata: {
        bookingId,
        guestEmail,
      },
      description: description || `Payment for booking ${bookingId}`,
      receipt_email: guestEmail,
    })

    return {
      success: true,
      paymentIntentId: paymentIntent.id,
      clientSecret: paymentIntent.client_secret || undefined,
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    console.error('Stripe payment intent creation failed:', errorMessage)
    return {
      success: false,
      error: errorMessage,
    }
  }
}

// Retrieve a payment intent
export async function retrievePaymentIntent(
  paymentIntentId: string
): Promise<Stripe.PaymentIntent | null> {
  try {
    return await stripe.paymentIntents.retrieve(paymentIntentId)
  } catch (error) {
    console.error('Failed to retrieve payment intent:', error)
    return null
  }
}

// Confirm a payment intent
export async function confirmPaymentIntent(
  paymentIntentId: string
): Promise<PaymentIntentResult> {
  try {
    const paymentIntent = await stripe.paymentIntents.confirm(paymentIntentId)
    return {
      success: paymentIntent.status === 'succeeded',
      paymentIntentId: paymentIntent.id,
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return {
      success: false,
      error: errorMessage,
    }
  }
}

// Process a refund
export async function processRefund(
  paymentIntentId: string,
  amount?: number // Optional - full refund if not provided
): Promise<{ success: boolean; refundId?: string; error?: string }> {
  try {
    const refund = await stripe.refunds.create({
      payment_intent: paymentIntentId,
      amount, // If not provided, refunds the full amount
    })

    return {
      success: refund.status === 'succeeded',
      refundId: refund.id,
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return {
      success: false,
      error: errorMessage,
    }
  }
}

// Webhook signature verification
export function constructWebhookEvent(
  payload: string | Buffer,
  signature: string,
  webhookSecret: string
): Stripe.Event | null {
  try {
    return stripe.webhooks.constructEvent(payload, signature, webhookSecret)
  } catch (error) {
    console.error('Webhook signature verification failed:', error)
    return null
  }
}

// Get Stripe test mode info
export function isTestMode(): boolean {
  return stripeSecretKey.startsWith('sk_test_')
}
