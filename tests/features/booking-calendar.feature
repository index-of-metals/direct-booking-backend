# language: en
Feature: Booking Calendar Management
  As an admin
  I want to view and manage bookings on a calendar
  So that I can track property occupancy

  Background:
    Given I am authenticated as an admin
    And the following amenities exist:
      | name  |
      | WiFi  |
    And the following units exist:
      | name         | capacity | amenities |
      | Ocean Suite  | 4        | WiFi      |
      | Mountain View| 6        | WiFi      |
    And the following guests exist:
      | name        | email             |
      | John Doe    | john@example.com  |
      | Jane Smith  | jane@example.com  |

  Scenario: Admin creates a booking
    When I create a booking from "2026-06-01 15:00" to "2026-06-07 12:00" for guest "John Doe" in unit "Ocean Suite"
    Then the booking should be saved with status "confirmed"
    And the unit should show as occupied from "2026-06-01 15:00" to "2026-06-07 14:00"

  Scenario: Admin views individual unit calendar
    Given the following bookings exist:
      | unit         | guest       | check_in          | check_out         |
      | Ocean Suite  | John Doe    | 2026-06-01 15:00 | 2026-06-07 12:00 |
      | Ocean Suite  | Jane Smith  | 2026-06-15 15:00 | 2026-06-20 12:00 |
    When I view the calendar for unit "Ocean Suite"
    Then I should see occupancy from June 1-7
    And I should see occupancy from June 15-20
    And I should see availability between bookings

  Scenario: Admin views master calendar
    Given the following bookings exist:
      | unit         | guest       | check_in          | check_out         |
      | Ocean Suite  | John Doe    | 2026-06-01 15:00 | 2026-06-07 12:00 |
      | Mountain View| Jane Smith  | 2026-06-03 15:00 | 2026-06-10 12:00 |
    When I view the master calendar
    Then I should see all units with their occupancy
    And I should see that bookings do not overlap

  Scenario: Booking prevents overlapping dates
    Given a booking exists for unit "Ocean Suite" from "2026-06-01 15:00" to "2026-06-07 12:00"
    When I try to create a booking for "2026-06-05 15:00" to "2026-06-10 12:00" in unit "Ocean Suite"
    Then I should see an error "Dates conflict with existing booking"
    And the booking should not be created

  Scenario: Booking prevents exact date overlap
    Given a booking exists for unit "Ocean Suite" from "2026-06-01 15:00" to "2026-06-07 12:00"
    When I try to create a booking for "2026-06-01 15:00" to "2026-06-07 12:00" in unit "Ocean Suite"
    Then I should see an error "Dates conflict with existing booking"
    And the booking should not be created

  Scenario: Booking allows consecutive dates
    Given a booking exists for unit "Ocean Suite" from "2026-06-01 15:00" to "2026-06-07 12:00"
    When I try to create a booking for "2026-06-07 14:00" to "2026-06-14 12:00" in unit "Ocean Suite"
    Then the booking should be saved successfully

  Scenario: Admin checks in a guest
    Given a confirmed booking exists for guest "John Doe" in unit "Ocean Suite"
    When I check in the guest
    Then the booking status should be "active"
    And the check-in time should be recorded

  Scenario: Admin checks out a guest
    Given an active booking exists for guest "John Doe" in unit "Ocean Suite"
    When I check out the guest
    Then the booking status should be "completed"
    And the checkout time should be recorded

  Scenario: Admin cancels a booking
    Given a confirmed booking exists for guest "John Doe" in unit "Ocean Suite"
    When I cancel the booking
    Then the booking status should be "cancelled"
    And the unit should be available after 2pm on checkout day

  Scenario: Admin views current guests
    Given the following bookings exist:
      | unit         | guest       | status      | check_in          | check_out         |
      | Ocean Suite  | John Doe    | active  | 2026-03-01 15:00 | 2026-03-07 12:00 |
      | Mountain View| Jane Smith  | confirmed   | 2026-03-10 15:00 | 2026-03-15 12:00 |
    When I view current guests
    Then I should see "John Doe" in "Ocean Suite"
    # And I should not see "Jane Smith" (booking not yet started)

  Scenario: Admin adds notes to a booking
    Given a booking exists for guest "John Doe" in unit "Ocean Suite"
    When I add notes "Guest requested early check-in" to the booking
    Then the notes should be saved
    And the notes should appear in the booking details

  Scenario: Booking generates confirmation number
    When I create a booking from "2026-07-01 15:00" to "2026-07-07 12:00" for guest "John Doe" in unit "Ocean Suite"
    Then the booking should have a unique confirmation number
    And the confirmation number should be retrievable

  Scenario: Default checkout time is noon and room available by 2pm
    When I create a booking from "2026-06-01 15:00" to "2026-06-03" for guest "John Doe" in unit "Ocean Suite"
    Then the checkout time should default to "12:00"
    And the unit should be available from "14:00" on checkout day
