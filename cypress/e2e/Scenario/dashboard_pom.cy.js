import dashboardObj from "../../support/pageObj/dashboardObj";
import loginObj from "../../support/pageObj/loginObj";
import dashboard from "../../fixtures/dashboard.json";
import login from "../../fixtures/login.json";
import forgotObj from "../../support/pageObj/forgotObj";

Cypress.on("uncaught:exception", () => {
  return false;
});

describe("Scenario Dashboard", () => {
  beforeEach(() => {
    dashboardObj.visit();

    loginObj.inputUsername(login.valid_login.username);
    loginObj.inputPassword(login.valid_login.password);

    loginObj.interceptStatus();
    loginObj.clickButton();

    loginObj.verifyintercept(
      login.valid_login.username,
      login.valid_login.password
    );

    dashboardObj.assert();
  });

  it("TC-001 - User Click Profile Section And Logout", () => {
    dashboardObj.interceptLogout();

    dashboardObj.dropDownClick();

    dashboardObj.contain_logout();

    dashboardObj.verifyInterceptLogout();

    dashboardObj.assertLogin();
  });

  it("TC-002 - User Klik Menu Dashboard Directory", () => {
    dashboardObj.interceptDashboard();

    dashboardObj.contain_dash();

    dashboardObj.verifyInterceptDashboard();

    dashboardObj.assertNavDash();
  });

  it("TC-003 - User mencari employee name tidak valid", () => {
    dashboardObj.visitDash();

    dashboardObj.interceptDirectory();

    dashboardObj.inputEmployeeName(dashboard.dashboard_data.name);

    loginObj.clickButton();
    dashboardObj.verifyInterceptDirect();
    dashboardObj.statusDash();
  });

  it("TC-004 - User mencari berdasarkan Job Title Valid", () => {
    dashboardObj.visitDash();
    dashboardObj.interceptDirectory();

    dashboardObj.dropdown(0, dashboard.dashboard_data.job);

    loginObj.clickButton();

    dashboardObj.interceptDirectory();

    dashboardObj.recordStatus(dashboard.status_record.record_found);
  });

  it("TC-005 - User mencari berdasarkan  Location", () => {
    dashboardObj.visitDash();

    dashboardObj.interceptDirectory();

    dashboardObj.dropdown(1, dashboard.dashboard_data.location);

    loginObj.clickButton();

    dashboardObj.interceptDirectory();

    dashboardObj.recordStatus(dashboard.status_record.no_record_found);
  });
});
