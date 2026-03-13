@mock
Feature: Mock Integration Example
  As a developer
  I want to be able to simulate third-party API failures
  So that I can verify my application's error handling

  Scenario: Verify handling of an external 500 error
    Given the external payment service is down and returns a 500 error
    When I attempt to process a payment for $50
    Then the system should gracefully catch the error
    And return a "Payment Gateway Unavailable" message to the user
