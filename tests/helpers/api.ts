import { request } from '@playwright/test';

const API_BASE = process.env.API_URL || 'http://localhost:3000/api/graphql';

/**
 * Helper functions for making GraphQL API calls
 * These are used when tests need to set up backend state (create bookings, guests, etc.)
 */
export async function graphqlRequest(query: string, variables: object = {}, authToken?: string) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }
  
  const response = await request.post(API_BASE, {
    data: JSON.stringify({ query, variables }),
    headers,
  });
  
  if (!response.ok()) {
    const error = await response.text();
    throw new Error(`GraphQL request failed: ${response.status()} - ${error}`);
  }
  
  const result = await response.json();
  
  if (result.errors) {
    throw new Error(`GraphQL errors: ${JSON.stringify(result.errors)}`);
  }
  
  return result.data;
}

/**
 * Create a booking via GraphQL API
 */
export async function createBookingAPI(unitId: string, checkIn: string, checkOut: string, guestId: string) {
  return graphqlRequest(`
    mutation CreateBooking($input: BookingCreateInput!) {
      createBooking(data: $input) {
        id
        confirmationNumber
        checkIn
        checkOut
        status
      }
    }
  `, { 
    input: { 
      unit: { connect: { id: unitId } }, 
      checkIn, 
      checkOut, 
      guest: { connect: { id: guestId } } 
    } 
  });
}

/**
 * Create a guest via GraphQL API
 */
export async function createGuestAPI(firstName: string, lastName: string, email: string, phone?: string) {
  const input: Record<string, string> = {
    firstName,
    lastName,
    email,
  };
  
  if (phone) {
    input.phone = phone;
  }
  
  return graphqlRequest(`
    mutation CreateGuest($input: GuestCreateInput!) {
      createGuest(data: $input) {
        id
        firstName
        lastName
        email
      }
    }
  `, { input });
}

/**
 * Create a unit via GraphQL API
 */
export async function createUnitAPI(name: string, capacity: number, nightlyRate: number) {
  return graphqlRequest(`
    mutation CreateUnit($input: UnitCreateInput!) {
      createUnit(data: $input) {
        id
        name
        capacity
        nightlyRate
      }
    }
  `, { 
    input: { 
      name, 
      capacity, 
      nightlyRate 
    } 
  });
}

/**
 * Create an amenity via GraphQL API
 */
export async function createAmenityAPI(name: string) {
  return graphqlRequest(`
    mutation CreateAmenity($input: AmenityCreateInput!) {
      createAmenity(data: $input) {
        id
        name
      }
    }
  `, { input: { name } });
}

/**
 * Create a payment via GraphQL API
 */
export async function createPaymentAPI(bookingId: string, amount: number, status: string = 'completed') {
  return graphqlRequest(`
    mutation CreatePayment($input: PaymentCreateInput!) {
      createPayment(data: $input) {
        id
        amount
        status
      }
    }
  `, { 
    input: { 
      booking: { connect: { id: bookingId } }, 
      amount, 
      status 
    } 
  });
}

/**
 * Authenticate as admin and get token
 */
export async function authenticateAdmin(email: string, password: string) {
  const result = await graphqlRequest(`
    mutation Authenticate($input: AuthenticateInput!) {
      authenticateUser(with: $input) {
        token
        item {
          id
        }
      }
    }
  `, { input: { email, password } });
  
  return result?.authenticateUser?.token;
}
