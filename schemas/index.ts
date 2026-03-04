// Schema index - exports all lists

import { User } from './User'
import { Amenity } from './Amenity'
import { Unit } from './Unit'
import { Guest } from './Guest'
import { Booking } from './Booking'
import { Payment } from './Payment'
import { Issue } from './Issue'
import { GuestInteraction } from './GuestInteraction'

export const lists = {
  User,
  Amenity,
  Unit,
  Guest,
  Booking,
  Payment,
  Issue,
  GuestInteraction,
}

export { userRoles } from './User'
export { bookingStatus } from './Booking'
export { paymentStatus } from './Payment'
export { issuePriority, issueStatus } from './Issue'
export { interactionType } from './GuestInteraction'
