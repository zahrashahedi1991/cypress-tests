// Tests for the sign up page (see features/signup.feature)

describe("Sign up page", () => {
  const newUser = {
    email: "sara@example.com",
    firstname: "Sara",
    lastname: "Ahmadi",
    birthdate: "1998-03-14",
    phone: "09351234567",
    password: "Secret5678",
  };

  // fills every field of the form
  function fillForm(user, confirmPassword) {
    cy.get("#email").type(user.email);
    cy.get("#firstname").type(user.firstname);
    cy.get("#lastname").type(user.lastname);
    cy.get("#birthdate").type(user.birthdate);
    cy.get("#phone").type(user.phone);
    cy.get("#password").type(user.password);
    cy.get("#password-confirm").type(confirmPassword || user.password);
  }

  beforeEach(() => {
    cy.on("window:alert", cy.stub().as("alert"));
    cy.visit("/signUp/signup.html");
  });

  it("shows all the fields", () => {
    cy.get("h1").should("have.text", "Sign Up");
    cy.get("#email").should("be.visible");
    cy.get("#firstname").should("be.visible");
    cy.get("#lastname").should("be.visible");
    cy.get("#birthdate").should("be.visible");
    cy.get("#phone").should("be.visible");
    cy.get("#password").should("be.visible");
    cy.get("#password-confirm").should("be.visible");
    cy.contains("button", "Sign Up").should("be.visible");
  });

  it("signs up a new user", () => {
    fillForm(newUser);
    cy.contains("button", "Sign Up").click();

    cy.get("@alert").should("have.been.calledWith", "Sign up successful!");
    cy.url().should("include", "/login/login.html");

    // the user should be saved in localStorage
    cy.window().then((win) => {
      const users = JSON.parse(win.localStorage.getItem("users"));
      expect(users).to.have.length(1);
      expect(users[0].email).to.eq(newUser.email);
      expect(users[0].firstname).to.eq(newUser.firstname);
    });
  });

  it("shows an error when the passwords are different", () => {
    fillForm(newUser, "Different123");
    cy.contains("button", "Sign Up").click();

    cy.get("@alert").should("have.been.calledWith", "Passwords do not match!");
    cy.url().should("include", "/signUp/signup.html");
    cy.window().its("localStorage.users").should("not.exist");
  });

  // one test for each required field
  const fields = ["#email", "#firstname", "#lastname", "#birthdate", "#phone", "#password", "#password-confirm"];

  fields.forEach((field) => {
    it(`does not submit when ${field} is empty`, () => {
      fillForm(newUser);
      cy.get(field).clear();
      cy.contains("button", "Sign Up").click();

      cy.get("@alert").should("not.have.been.called");
      cy.url().should("include", "/signUp/signup.html");
      cy.get(field).then(($input) => {
        expect($input[0].validity.valueMissing).to.be.true;
      });
    });
  });

  it("does not submit when the email format is wrong", () => {
    fillForm(newUser);
    cy.get("#email").clear().type("not-an-email");
    cy.contains("button", "Sign Up").click();

    cy.get("@alert").should("not.have.been.called");
    cy.get("#email").then(($input) => {
      expect($input[0].validity.typeMismatch).to.be.true;
    });
  });

  it("redirects to the dashboard if the user is already logged in", () => {
    cy.visit("/signUp/signup.html", {
      onBeforeLoad(win) {
        win.localStorage.setItem("users", JSON.stringify([newUser]));
        win.localStorage.setItem("loggedInUser", newUser.email);
      },
    });
    cy.url().should("include", "/dashboard/dashboard.html");
  });

  it("a new user can sign up and then log in", () => {
    fillForm(newUser);
    cy.contains("button", "Sign Up").click();
    cy.url().should("include", "/login/login.html");

    cy.get("#login-email").type(newUser.email);
    cy.get("#login-password").type(newUser.password);
    cy.contains("button", "Log In").click();

    cy.url().should("include", "/dashboard/dashboard.html");
    cy.contains("Hello Sara!").should("be.visible");
  });
});
