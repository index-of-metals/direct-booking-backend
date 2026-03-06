# language: en
Feature: Booking Creation Workflow
  As an admin
  I want to create bookings through the booking page
  So that I can manage property reservations

  Background:
    Given I am authenticated as an admin
    And the following amenities exist:
      | name  |
      | WiFi  |
    And the following units exist:
      | name         | capacity | nightlyRate |
      | Ocean Suite  | 4        | 150.00     |
      | Mountain View| 6        | 200.00     |
    And the following guests exist:
      | firstName | lastName | email             |
      | John      | Doe      | john@example.com  |
      | Jane      | Smith    | jane@example.com  |

  Scenario: Admin creates a booking successfully
    Given I am on the booking page
    When I click "Create Booking"
    And I select check-in date "2026-06-01"
    And I select check-out date "2026-06-07"
    Then I should see available units for the selected dates

  Scenario: Admin sees available units after selecting dates
    Given I am on the booking page
    When I click "Create Booking"
    And I select check-in date "2026-06-01"
    And I select check-out date "2026-06-07"
    Then I should see "Ocean Suite" as available
    And I should see "Mountain View" as available

  Scenario: Admin creates booking for available unit
    Given I am on the booking page
    And I have selected dates "2026-06-01" to "2026-06-07"
    And "Ocean Suite" is available
    When I select unit "Ocean Suite"
    And I select guest "John Doe"
    And I click "Confirm Booking"
    Then the booking should be saved with status "confirmed"
    And I should see a confirmation number

  Scenario: Admin cannot book unavailable unit
    Given a booking exists for "Ocean Suite" from "2026-06-01" to "2026-06-07"
    And I am on the booking page
    When I select check-in date "2026-06-01"
    And I select check-out date "2026-06-07"
    Then I should not see "Ocean Suite" as available
    But I should see "Mountain View" as available

  Scenario: Admin creates new guest during booking
    Given I am on the booking page
    And I have selected dates "2026-06-01" to "2026-06-07"
    And "Ocean Suite" is available
    When I select to create a new guest
    And I enter guest details:
      | firstName | lastName | email              |
      | Bob       | Wilson   | bob@example.com    |
    And I select unit "Ocean Suite"
    And I click "Confirm Booking"
    Then a new guest "Bob Wilson" should be created
    And the booking should be saved with guest "Bob Wilson"

  Scenario: Booking generates unique confirmation number
    Given I am on the booking page
    And I have selected dates "2026-07-01" to "2026-07-07"
    And "Ocean Suite" is available
    When I select unit "Ocean Suite"
    And I select guest "John Doe"
    And I click "Confirm Booking"
    Then the booking should have a unique confirmation number
    And the confirmation number should be 8 characters

  Scenario: Admin can view booking after creation
    Given a booking exists for guest "John Doe" in unit "Ocean Suite"
    And I am on the booking page
    When I search for the booking
    Then I should see the booking details
    And I should see check-in and check-out dates
    And I should see the confirmation number

  Scenario: Booking can start same day as previous booking ends
    Given a booking exists for "Ocean Suite" from "2026-06-01" to "2026-06-07"
    And I am on the booking page
    When I select check-in date "2026-06-07"
    And I select check-out date "2026-06-10"
    Then "Ocean Suite" should be available
    And I can create a booking starting on "2026-06-07"
