# language: en
Feature: Guest Issue Management
  As an admin
  I want to track issues reported by guests
  So that I can resolve them quickly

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

  Scenario: Guest reports an issue
    Given an active booking exists for guest "Jane Smith" in unit "Ocean Suite"
    When the guest reports an issue:
      | field       | value              |
      | title       | AC not working     |
      | description | Air conditioning   |
      |             | is blowing warm    |
      |             | air                |
      | priority    | high               |
    Then the issue should be saved with status "open"
    And it should be linked to the booking

  Scenario: Guest reports an issue without active booking
    Given guest "John Doe" exists
    When the guest reports an issue:
      | field       | value              |
      | title       | Question about     |
      |             | parking            |
      | description | Where do I park?   |
      | priority    | low                |
    Then the issue should be saved with status "open"
    And it should be linked to the guest

  Scenario: Admin views all open issues
    Given the following issues exist:
      | title           | status | priority | guest      |
      | AC not working  | open   | high     | Jane Smith |
      | WiFi issues     | open   | medium   | John Doe   |
      | Towel missing   | resolved | low    | Jane Smith |
    When I view open issues
    Then I should see 2 open issues
    And "AC not working" should have priority "high"

  Scenario: Admin views issues by priority
    Given the following issues exist:
      | title           | status | priority |
      | Urgent repair   | open   | urgent   |
      | AC not working  | open   | high     |
      | WiFi issues     | open   | medium   |
      | Extra towels    | open   | low      |
    When I view issues sorted by priority
    Then I should see "Urgent repair" as the first issue
    And I should see "Extra towels" as the last issue

  Scenario: Admin updates issue priority
    Given an open issue "WiFi issues" exists for guest "John Doe"
    When I update the issue priority to "high"
    Then the issue should have priority "high"

  Scenario: Admin updates issue status to in progress
    Given an open issue "WiFi issues" exists for guest "John Doe"
    When I start working on the issue
    Then the issue status should be "in_progress"

  Scenario: Admin resolves an issue
    Given an open issue "AC not working" exists for guest "Jane Smith" in unit "Ocean Suite"
    When I resolve the issue with note "Replaced thermostat"
    Then the issue status should be "resolved"
    And the resolution note should be saved
    And the resolved date should be recorded

  Scenario: Admin resolves issue with multiple notes
    Given an open issue "AC not working" exists for guest "Jane Smith"
    When I resolve the issue with:
      | field         | value              |
      | note          | Replaced thermostat|
      | resolution    | Guest confirmed    |
      |               | AC is working now  |
    Then the issue status should be "resolved"
    And the resolution should contain "Replaced thermostat"

  Scenario: Admin views issue history for a booking
    Given an active booking exists for guest "Jane Smith" in unit "Ocean Suite"
    And the following issues exist:
      | title           | status   |
      | Towel missing   | resolved |
      | WiFi issues     | resolved |
      | AC not working | open     |
    When I view issue history for the booking
    Then I should see 3 issues
    And I should see 2 resolved issues
    And I should see 1 open issue

  Scenario: Admin views all issues for a guest
    Given guest "Jane Smith" has multiple bookings
    And the following issues exist:
      | title            | status  | guest      |
      | Minor leak       | resolved | Jane Smith |
      | AC not working  | open     | Jane Smith |
    When I view all issues for guest "Jane Smith"
    Then I should see 2 issues

  Scenario: Issue shows reported date
    Given an active booking exists for guest "Jane Smith" in unit "Ocean Suite"
    When the guest reports an issue "WiFi not working"
    Then the issue should have a reported date
    And the reported date should be today

  Scenario: Issue is linked to correct booking
    Given multiple bookings exist for guest "Jane Smith"
    And an active booking from "2026-03-01" to "2026-03-07" exists in unit "Ocean Suite"
    When the guest reports an issue during their stay
    Then the issue should be linked to the current booking

  Scenario: Admin can add notes to an issue
    Given an open issue "WiFi issues" exists for guest "John Doe"
    When I add a note "Called ISP, outage in area" to the issue
    Then the note should be saved
    And the note should appear in the issue details
