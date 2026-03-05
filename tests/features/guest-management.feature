# language: en
Feature: Guest Information Management
  As an admin
  I want to manage guest information
  So that I can track visitor details and history

  Background:
    Given I am authenticated as an admin

  Scenario: Admin creates a new guest
    When I create a guest with:
      | field       | value              |
      | name        | John Doe           |
      | email       | john@example.com   |
      | phone       | +1-555-0123        |
    Then the guest should be saved in the system
    And the guest should have email "john@example.com"

  Scenario: Admin creates guest with minimal information
    When I create a guest with name "Jane Smith" and email "jane@example.com"
    Then the guest should be saved in the system
    And the guest should have name "Jane Smith"

  Scenario: Admin views guest details with history
    Given a guest "John Doe" exists with email "john@example.com"
    And the guest has stayed at the property before
    When I view the guest's profile
    Then I should see their payment history
    And I should see their previous stay records
    And I should see any notes about the guest

  Scenario: Admin adds a note to guest profile
    Given a guest "Jane Smith" exists
    When I add a note "VIP guest - prefers ground floor" to the guest
    Then the note should be saved
    And the note should appear in the guest's profile

  Scenario: Admin updates guest information
    Given a guest "John Doe" exists with email "john@example.com"
    When I update the guest "John Doe" to have phone "+1-555-9999"
    Then the guest should have phone "+1-555-9999"

  Scenario: Admin tracks returning guests
    Given guest "Bob Wilson" has stayed 3 times before
    When I view guest "Bob Wilson"
    Then I should see a "returning guest" indicator
    And I should see their total stay count as 3

  Scenario: Admin deletes a guest
    Given a guest "Test Guest" exists
    When I delete the guest "Test Guest"
    Then the guest "Test Guest" should not exist in the system
