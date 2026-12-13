# Login / Sign Up / Dashboard - Cypress tests

E2E tests for the three pages in the `app` folder, written with Cypress.
The Gherkin scenarios are in the `features` folder and each one has a test in `cypress/e2e`.

## Install

You need Node.js and npm.

    npm install

## Run the tests

    npm test

This starts a small web server on port 8080 and runs all tests in the terminal.

To use the Cypress window instead, open two terminals:

    npm start        (terminal 1 - starts the server)
    npm run open     (terminal 2 - opens Cypress)

## Folders

- `app/` - the pages (login, signUp, dashboard)
- `features/` - Gherkin scenarios
- `cypress/e2e/` - Cypress tests (login.cy.js, signup.cy.js, dashboard.cy.js)

## Notes

- The pages save users in `localStorage`, so the tests put a user there before opening the page.
- The pages show messages with `alert()`, so the tests check the alert text.
- Empty fields and wrong email format are checked by the browser, so the tests check `validity` of the input.

## Problems I found in the app

- The same email can be used to sign up many times.
- The phone field accepts letters.
- A birth date in the future is accepted.
- Passwords are saved as plain text in localStorage.
- `dashboard.html` has a test `alert("here")` that was left in the code.
