# language: en
Feature: Guest Interaction History
  As an admin
  I want to record all interactions with guests
  So that I have a complete history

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
      | John Doe    | john@example.com |
      | Jane Smith  | jane@example.com  |

  Scenario: Admin logs a phone call
    Given guest "John Doe" exists
    When I log an interaction:
      | field       | value                    |
      | type        | phone call               |
      | date        | 2026-03-01               |
      | summary     | Guest asked for late     |
      |             | checkout                 |
      | outcome     | Approved 2pm checkout    |
    Then the interaction should be saved
    And it should appear in guest's interaction history

  Scenario: Admin logs an email interaction
    Given guest "John Doe" exists
    When I log an interaction:
      | field       | value              |
      | type        | email              |
      | date        | 2026-03-05         |
      | summary     | Sent booking       |
      |             | confirmation       |
      | outcome     | Email delivered    |
    Then the interaction should be saved
    And the interaction type should be "email"

  Scenario: Admin logs an in-person interaction
    Given guest "Jane Smith" exists
    When I log an interaction:
      | field       | value              |
      | type        | in_person          |
      | date        | 2026-03-10         |
      | summary     | Guest checked in   |
      | details     | Arrived at 3pm,    |
      |             | requested ground   |
      |             | floor room         |
      | outcome     | Assigned room 101  |
    Then the interaction should be saved

  Scenario: Admin logs a general note
    Given guest "John Doe" exists
    When I log an interaction:
      | field       | value                    |
      | type        | note                     |
      | date        | 2026-03-15               |
      | summary     | Guest preference noted   |
      | details     | Prefers early morning    |
      |             | checkout                 |
    Then the interaction should be saved

  Scenario: Admin logs interaction linked to a booking
    Given a booking exists for guest "John Doe" in unit "Ocean Suite"
    When I log an interaction:
      | field       | value              |
      | type        | phone call        |
      | date        | 2026-03-01        |
      | summary     | Early check-in    |
      |             | request            |
      | outcome     | Approved           |
    Then the interaction should be linked to the booking
    And it should appear in the booking's interaction history

  Scenario: Admin views complete guest history
    Given guest "John Doe" has:
      | record_type  | count |
      | bookings     | 2     |
      | payments     | 3     |
      | issues       | 1     |
      | interactions | 2     |
    When I view the complete guest history
    Then I should see all bookings chronologically
    And I should see all payments
    And I should see all issues
    And I should see all interactions

  Scenario: Admin views guest interaction timeline
    Given guest "John Doe" has the following interactions:
      | type        | date        | summary              |
      | phone call  | 2026-01-15 | Booking inquiry      |
      | email       | 2026-02-01 | Reservation confirmed|
      | phone call  | 2026-03-01 | Late checkout request|
    When I view the guest's interaction timeline
    Then I should see the interactions in chronological order
    And the most recent interaction should be "Late checkout request"

  Scenario: Admin can update an interaction
    Given guest "John Doe" has an interaction "Booking inquiry"
    When I update the interaction to add outcome "Guest booked for June"
    Then the interaction should have outcome "Guest booked for June"

  Scenario: Admin can delete an interaction
    Given guest "John Doe" has an interaction "Test note"
    When I delete the interaction
    Then the interaction should not exist

  Scenario: Interaction requires summary
    Given guest "John Doe" exists
    When I try to log an interaction without a summary
    Then I should see an error "Summary is required"
    And the interaction should not be saved

  Scenario: Interaction requires date
    Given guest "John Doe" exists
    When I try to log an interaction without a date
    Then I should see an error "Date is required"
    And the interaction should not be saved

  Scenario: Admin filters interactions by type
    Given guest "John Doe" has multiple interactions of different types
    When I filter interactions by type "phone call"
    Then I should only see phone call interactions
    And I should not see email or in-person interactions

  Scenario: Admin searches interactions by keyword
    Given guest "John Doe" has multiple interactions
    When I search interactions for "checkout"
    Then I should see interactions containing "checkout"
    And I should not see interactions without that keyword
