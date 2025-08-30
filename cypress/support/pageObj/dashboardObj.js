class DashboardObj {
  visit() {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    );
  }

  visitDash() {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory"
    );
  }

  //reset
  resetButton() {
    cy.get('button[type="reset"]').click();
  }

  //input

  inputEmployeeName(name) {
    cy.get('input[placeholder="Type for hints..."]').type(name);
  }

  inputReset() {
    cy.get("input[data-v-75e744cd]").should("have.value", "");
  }

  //dropdown

  dropdown(num, name) {
    cy.get(".oxd-select-text-input").eq(num).click();
    cy.get(".oxd-select-dropdown").contains(name).click();
  }

  dropdownData(num) {
    cy.get(".oxd-select-text-input")
      .eq(num)
      .should("have.text", "-- Select --");
  }

  dropDownClick() {
    cy.get(".oxd-userdropdown-tab").click();
  }

  //Record status

  recordStatus(status) {
    cy.get(".orangehrm-horizontal-padding .oxd-text").should("contain", status);
  }

  //assert
  assert() {
    cy.url().should(
      "eq",
      "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index"
    );
  }

  assertNavDash() {
    cy.url().should(
      "include",
      "https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory"
    );
  }

  assertLogin() {
    cy.url().should(
      "include",
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    );
  }

  assertLog;

  //status

  statusDash() {
    cy.get(".oxd-input-field-error-message").should("contain", "Invalid");
  }

  //intercept

  interceptLogout() {
    cy.intercept(
      "GET",
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/logout"
    ).as("logout");
  }

  verifyInterceptLogout() {
    cy.wait("@logout").then((intercept) => {
      expect(intercept.response.statusCode).to.eq(302);
    });
  }

  interceptDashboard() {
    cy.intercept(
      "GET",
      "https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory"
    ).as("directory");
  }

  verifyInterceptDashboard() {
    cy.wait("@directory").then((intercept) => {
      expect(intercept.response.statusCode).to.eq(200);
    });
  }

  interceptDirectory() {
    cy.intercept(
      "GET",
      "https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/directory/employees?limit=14&offset=0"
    ).as("direct");
  }

  verifyInterceptDirect() {
    cy.wait("@direct").then((intercept) => {
      expect(intercept.response.statusCode).to.eq(200);
    });
  }

  //logout
  contain_logout() {
    cy.contains("Logout").should("be.visible").click();
  }

  contain_dash() {
    cy.contains("Directory").should("be.visible").click();
  }
}

export default new DashboardObj();
