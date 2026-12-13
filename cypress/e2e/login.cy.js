// Tests for the login page (see features/login.feature)

describe("Login page", () => {
  const user = {
    email: "john@example.com",
    firstname: "John",
    lastname: "Doe",
    birthdate: "1995-05-20",
    phone: "09121234567",
    password: "Pass1234",
  };

  beforeEach(() => {
    // save alert messages so we can check them later
    cy.on("window:alert", cy.stub().as("alert"));

    // put one registered user in localStorage before the page loads
    cy.visit("/login/login.html", {
      onBeforeLoad(win) {
        win.localStorage.setItem("users", JSON.stringify([user]));
      },
    });
  });

  it("shows the login form", () => {
    cy.get("h1").should("have.text", "Login");
    cy.get("#login-email").should("be.visible");
    cy.get("#login-password").should("be.visible");
    cy.contains("button", "Log In").should("be.visible");
    cy.contains("a", "Sign Up").should("be.visible");
  });

  it("logs in with correct email and password", () => {
    cy.get("#login-email").type(user.email);
    cy.get("#login-password").type(user.password);
    cy.contains("button", "Log In").click();

    cy.get("@alert").should("have.been.calledWith", "Login successful!");
    cy.url().should("include", "/dashboard/dashboard.html");
    cy.window().its("localStorage.loggedInUser").should("eq", user.email);
  });

  it("shows an error for a wrong password", () => {
    cy.get("#login-email").type(user.email);
    cy.get("#login-password").type("WrongPass");
    cy.contains("button", "Log In").click();

    cy.get("@alert").should(
      "have.been.calledWith",
      "Login failed. Please check your email and password."
    );
    cy.url().should("include", "/login/login.html");
  });

  it("shows an error for an email that is not registered", () => {
    cy.get("#login-email").type("nobody@example.com");
    cy.get("#login-password").type(user.password);
    cy.contains("button", "Log In").click();

    cy.get("@alert").should(
      "have.been.calledWith",
      "Login failed. Please check your email and password."
    );
  });

  it("does not submit when the fields are empty", () => {
    cy.contains("button", "Log In").click();

    cy.get("@alert").should("not.have.been.called");
    cy.url().should("include", "/login/login.html");
    cy.get("#login-email").then(($input) => {
      expect($input[0].validity.valueMissing).to.be.true;
    });
  });

  it("does not submit when the email format is wrong", () => {
    cy.get("#login-email").type("not-an-email");
    cy.get("#login-password").type(user.password);
    cy.contains("button", "Log In").click();

    cy.get("@alert").should("not.have.been.called");
    cy.get("#login-email").then(($input) => {
      expect($input[0].validity.typeMismatch).to.be.true;
    });
  });

  it("goes to the sign up page from the link", () => {
    cy.contains("a", "Sign Up").click();
    cy.url().should("include", "/signUp/signup.html");
  });

  it("redirects to the dashboard if the user is already logged in", () => {
    cy.visit("/login/login.html", {
      onBeforeLoad(win) {
        win.localStorage.setItem("users", JSON.stringify([user]));
        win.localStorage.setItem("loggedInUser", user.email);
      },
    });
    cy.url().should("include", "/dashboard/dashboard.html");
  });
});
