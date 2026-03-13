@api
Feature: API Testing Example
  As a developer
  I want to be able to test REST APIs
  So that I can verify backend functionality directly

  Scenario: Verify retrieving a user from a public API
    Given I want to query the JSONPlaceholder API
    When I send a GET request to "/users/1"
    Then the response status should be 200
    And the response should contain a user named "Leanne Graham"
