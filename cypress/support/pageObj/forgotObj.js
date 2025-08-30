class ForgotObj {
  visitPage() {
    cy.visit("https://opensource-demo.orangehrmlive.com/");
  }

  //click

  clickButton() {
    cy.get('button[type="submit"]').click();
  }

  cancelButton() {
    cy.get(".orangehrm-forgot-password-button--cancel").click();
  }

  //input

  inputUsername(username) {
    cy.get('input[name="username"]').type(username);
  }

  interceptForgot() {
    cy.intercept("GET", "**/auth/requestPasswordResetCode").as("forgot");
  }

  verifyinterceptForgot() {
    cy.wait("@forgot").then((res) => {
      expect(res.response.statusCode).to.eq(200);
    });
  }

  interceptToLogin() {
    cy.intercept("GET", "**/auth/login").as("forgot");
  }

  verifyinterceptToLogin() {
    cy.wait("@forgot").then((res) => {
      expect(res.response.statusCode).to.eq(200);
    });
  }

  statusForgot() {
    cy.get(".orangehrm-forgot-password-title")
      .should("be.visible")
      .and("contain", "Reset Password");
  }

  statusResetSuccess() {
    cy.get(".orangehrm-forgot-password-title").should(
      "contain",
      "Reset Password link sent successfully"
    );
  }

  //assert

  assert_forgot() {
    cy.url().should("include", "/requestPasswordResetCode");
  }

  //forgot

  contain_forgot() {
    cy.contains("Forgot your password? ").click();
  }

  //assert

  assertion() {
    cy.url().should("include", "https://opensource-demo.orangehrmlive.com/");
  }
}

export default new ForgotObj();
