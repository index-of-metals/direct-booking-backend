# language: en
Feature: Stripe Payment Integration
  As an admin
  I want to process payments through Stripe
  So that I can collect payment for bookings

  Background:
    Given I am authenticated as an admin
    And the following amenities exist:
      | name  |
      | WiFi  |
    And the following units exist:
      | name         | capacity |
      | Ocean Suite  | 4        |
    And the following guests exist:
      | name        | email             |
      | John Doe    | john@example.com  |

  Scenario: Admin records a payment
    Given a booking exists for guest "John Doe" in unit "Ocean Suite" with total amount 500
    When I record a payment of $500 for the booking
    Then the payment should be saved with status "completed"
    And the booking should show as paid

  Scenario: Admin records partial payment
    Given a booking exists for guest "John Doe" in unit "Ocean Suite" with total amount 1000
    When I record a payment of $500 for the booking
    Then the payment should be saved with status "completed"
    And the booking should show balance due of $500

  Scenario: Admin records multiple partial payments
    Given a booking exists for guest "John Doe" in unit "Ocean Suite" with total amount 1000
    When I record a payment of $300 for the booking
    And I record a payment of $300 for the booking
    Then the booking should show balance due of $400
    And there should be 2 payment records

  Scenario: Admin records payment in full
    Given a booking exists for guest "John Doe" in unit "Ocean Suite" with total amount 750
    When I record a payment of $750 for the booking
    Then the payment status should be "completed"
    And the booking should show as fully paid

  Scenario: Admin views payment history for a guest
    Given guest "John Doe" has the following payments:
      | amount | status    | date       |
      | 500    | completed | 2026-01-15 |
      | 250    | completed | 2026-02-20 |
    When I view payment history for guest "John Doe"
    Then I should see total paid as $750
    And I should see 2 payment records
    And I should see the dates of each payment

  Scenario: Admin views payment history for a booking
    Given a booking exists for guest "John Doe" in unit "Ocean Suite" with total amount 1000
    And the following payments exist for the booking:
      | amount | status    |
      | 400    | completed |
      | 300    | completed |
    When I view payment history for the booking
    Then I should see total paid as $700
    And I should see balance due as $300

  Scenario: Admin records failed payment
    Given a booking exists for guest "John Doe" in unit "Ocean Suite" with total amount 500
    When I record a payment attempt of $500 that fails
    Then the payment should be saved with status "failed"
    And the booking should not show as paid

  Scenario: Admin processes refund
    Given a booking exists for guest "John Doe" in unit "Ocean Suite" with total amount 500
    And a completed payment of $500 exists for the booking
    When I process a refund of $500 for the booking
    Then the payment should have status "refunded"
    And the booking should show as refunded

  Scenario: Payment generates confirmation number
    Given a booking exists for guest "John Doe" in unit "Ocean Suite" with total amount 500
    When I record a payment of $500 for the booking
    Then the payment should have a unique confirmation number
    And the payment should have a stripe payment ID

  Scenario: Payment is linked to guest and booking
    Given a booking exists for guest "John Doe" in unit "Ocean Suite" with total amount 500
    When I record a payment of $500 for the booking
    Then the payment should be linked to the guest "John Doe"
    And the payment should be linked to the booking

  Scenario: Admin cannot overpay a booking
    Given a booking exists for guest "John Doe" in unit "Ocean Suite" with total amount 500
    When I try to record a payment of $600 for the booking
    Then I should see an error "Payment amount exceeds booking total"
    And the payment should not be saved
