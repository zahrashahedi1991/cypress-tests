// Tests for the dashboard page (see features/dashboard.feature)

describe("Dashboard page", () => {
  const user = {
    email: "john@example.com",
    firstname: "John",
    lastname: "Doe",
    birthdate: "1995-05-20",
    phone: "09121234567",
    password: "Pass1234",
  };

  // opens the dashboard as a logged in user
  function visitLoggedIn() {
    cy.visit("/dashboard/dashboard.html", {
      onBeforeLoad(win) {
        win.localStorage.setItem("users", JSON.stringify([user]));
        win.localStorage.setItem("loggedInUser", user.email);
      },
    });
  }

  it("redirects to login when the user is not logged in", () => {
    cy.visit("/dashboard/dashboard.html");
    cy.url().should("include", "/login/login.html");
  });

  it("shows the welcome message and the user's first name", () => {
    visitLoggedIn();
    cy.get("h1").should("have.text", "Welcome to Your Dashboard");
    cy.get("#user-name").should("have.text", "John");
    cy.contains("Hello John!").should("be.visible");
  });

  it("shows the current date and time", () => {
    visitLoggedIn();
    cy.get("#current-time")
      .invoke("text")
      .should("contain", new Date().getFullYear());
  });

  it("signs out and goes back to the login page", () => {
    visitLoggedIn();
    cy.contains("button", "Sign Out").click();

    cy.url().should("include", "/login/login.html");
    cy.window().its("localStorage.loggedInUser").should("not.exist");
  });

  it("can not open the dashboard again after sign out", () => {
    visitLoggedIn();
    cy.contains("button", "Sign Out").click();
    cy.visit("/dashboard/dashboard.html");
    cy.url().should("include", "/login/login.html");
  });
});
