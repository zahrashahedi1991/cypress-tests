Feature: Dashboard

  Scenario: User is not logged in
    When the user opens the dashboard page
    Then the user goes to the login page

  Scenario: Dashboard shows the user name
    Given the user is logged in
    When the user opens the dashboard page
    Then the text "Welcome to Your Dashboard" is shown
    And the text "Hello John!" is shown

  Scenario: Dashboard shows the date and time
    Given the user is logged in
    When the user opens the dashboard page
    Then the current date and time is shown

  Scenario: Sign out
    Given the user is logged in
    And the user is on the dashboard page
    When the user clicks the Sign Out button
    Then the user goes to the login page
    And the user is no longer logged in

  Scenario: Open the dashboard after sign out
    Given the user signed out
    When the user opens the dashboard page
    Then the user goes to the login page
