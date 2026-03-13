@web
Feature: Web UI Testing Example
  As a user
  I want to be able to interact with standard Web applications
  So that I can verify frontend rendering and behavior

  Background: Shared Setup
    Given I have navigated to "/"

  Scenario: Verify Example Domain Title
    When I inspect the page
    Then the page title should be "Example Domain"
    And I should see the text "documentation examples" on the page
