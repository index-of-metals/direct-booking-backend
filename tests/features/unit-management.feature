# language: en
Feature: Property Unit Management
  As an admin
  I want to manage rental units
  So that I can organize my properties

  Background:
    Given I am authenticated as an admin

  Scenario: Admin creates a new unit
    When I create a unit with name "Ocean Suite" and capacity 4
    Then the unit should be saved in the system
    And the unit should appear in the unit list

  Scenario: Admin creates a unit with description
    When I create a unit with:
      | field       | value                    |
      | name        | Mountain View            |
      | capacity    | 6                        |
      | description | Beautiful mountain retreat with panoramic views |
    Then the unit should be saved in the system
    And the unit should have description "Beautiful mountain retreat with panoramic views"

  Scenario: Admin creates multiple units
    When I create the following units:
      | name         | capacity | description              |
      | Ocean Suite  | 4        | Beachfront with ocean    |
      | Mountain View| 6        | Mountain retreat         |
      | Garden Room  | 2        | Cozy garden-facing       |
    Then all 3 units should exist in the system

  Scenario: Admin assigns amenities to a unit
    Given the following amenities exist:
      | name  |
      | WiFi  |
      | Pool  |
      | AC    |
    When I create a unit "Ocean Suite" with amenities "WiFi", "Pool", and "AC"
    Then the unit should have 3 amenities

  Scenario: Admin updates a unit
    Given a unit "Garden Room" exists with capacity 2
    When I update the unit "Garden Room" to have capacity 4
    Then the unit "Garden Room" should have capacity 4

  Scenario: Admin deletes a unit
    Given a unit "Old Unit" exists
    When I delete the unit "Old Unit"
    Then the unit "Old Unit" should not exist in the system
