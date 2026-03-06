// Pricing service - business logic for calculating booking prices
// This can be reused by both Keystone hooks and future API endpoints

/**
 * Calculate the number of nights between check-in and check-out dates
 */
export function calculateNights(checkIn: Date | string, checkOut: Date | string): number {
  const checkInDate = typeof checkIn === 'string' ? new Date(checkIn) : checkIn
  const checkOutDate = typeof checkOut === 'string' ? new Date(checkOut) : checkOut
  
  const nights = Math.ceil(
    (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
  )
  
  return nights
}

/**
 * Calculate the total booking amount based on unit price and stay duration
 */
export function calculateTotalAmount(
  pricePerNight: number,
  checkIn: Date | string,
  checkOut: Date | string
): number | null {
  const nights = calculateNights(checkIn, checkOut)
  
  if (nights <= 0) {
    return null
  }
  
  return pricePerNight * nights
}

/**
 * Calculate booking total with context (for use in Keystone hooks)
 * This function fetches the unit price and calculates the total
 */
export async function calculateBookingTotal(
  context: any,
  unitId: string,
  checkIn: Date | string,
  checkOut: Date | string
): Promise<number | null> {
  const unit = await context.query.Unit.findOne({
    where: { id: unitId },
    query: 'price',
  })
  
  if (!unit?.price) {
    return null
  }
  
  return calculateTotalAmount(unit.price, checkIn, checkOut)
}
