/**
 * Step definitions index - exports all step definitions
 */

import * as bookingSteps from './booking';
import * as guestSteps from './guest';
import * as paymentSteps from './payment';
import * as unitSteps from './unit';
import * as interactionSteps from './interaction';
import * as issueSteps from './issue';

// Combine all step definitions
export const steps = {
  ...bookingSteps,
  ...guestSteps,
  ...paymentSteps,
  ...unitSteps,
  ...interactionSteps,
  ...issueSteps,
};

export default steps;
