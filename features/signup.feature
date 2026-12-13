Feature: Sign Up

  Scenario: Sign up page is displayed
    Given the user opens the sign up page
    Then all seven fields and the Sign Up button are shown

  Scenario: Sign up with valid data
    Given the user opens the sign up page
    When the user fills all fields with valid data
    And clicks the Sign Up button
    Then the message "Sign up successful!" is shown
    And the user goes to the login page
    And the new user is saved

  Scenario: Passwords do not match
    Given the user opens the sign up page
    When the user fills all fields
    And enters a different value in Confirm Password
    And clicks the Sign Up button
    Then the message "Passwords do not match!" is shown
    And no user is saved

  Scenario Outline: A required field is empty
    Given the user opens the sign up page
    When the user fills all fields except <field>
    And clicks the Sign Up button
    Then the form is not submitted

    Examples:
      | field            |
      | Email            |
      | First Name       |
      | Last Name        |
      | Birth date       |
      | Phone Number     |
      | Password         |
      | Confirm Password |

  Scenario: Wrong email format
    Given the user opens the sign up page
    When the user fills all fields and enters "not-an-email" as the email
    And clicks the Sign Up button
    Then the form is not submitted

  Scenario: Logged in user opens the sign up page
    Given the user is already logged in
    When the user opens the sign up page
    Then the user goes to the dashboard page

  Scenario: Sign up and then log in
    Given the user opens the sign up page
    When the user signs up with valid data
    And logs in with the same email and password
    Then the dashboard is shown with the text "Hello Sara!"
