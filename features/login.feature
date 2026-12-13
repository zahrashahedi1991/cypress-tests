Feature: Login

  Scenario: Login page is displayed
    Given the user opens the login page
    Then the email field, the password field, the Log In button and the Sign Up link are shown

  Scenario: Login with correct email and password
    Given a registered user exists
    And the user opens the login page
    When the user enters the correct email and password
    And clicks the Log In button
    Then the message "Login successful!" is shown
    And the user goes to the dashboard page

  Scenario: Login with a wrong password
    Given a registered user exists
    And the user opens the login page
    When the user enters the correct email and a wrong password
    And clicks the Log In button
    Then the message "Login failed. Please check your email and password." is shown
    And the user stays on the login page

  Scenario: Login with an email that is not registered
    Given the user opens the login page
    When the user enters an email that is not registered
    And clicks the Log In button
    Then the message "Login failed. Please check your email and password." is shown

  Scenario: Login with empty fields
    Given the user opens the login page
    When the user clicks the Log In button without filling the fields
    Then the form is not submitted
    And the user stays on the login page

  Scenario: Login with a wrong email format
    Given the user opens the login page
    When the user enters "not-an-email" as the email
    And clicks the Log In button
    Then the form is not submitted

  Scenario: Go to sign up page
    Given the user opens the login page
    When the user clicks the Sign Up link
    Then the sign up page is opened

  Scenario: Logged in user opens the login page
    Given the user is already logged in
    When the user opens the login page
    Then the user goes to the dashboard page
