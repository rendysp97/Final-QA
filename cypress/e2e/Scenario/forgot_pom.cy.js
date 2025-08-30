import forgotObj from "../../support/pageObj/forgotObj";

describe("Scenario Orange HRM Forgot", () => {
  beforeEach(() => {
    forgotObj.visitPage();
  });

  it("TC-001 - Reset Password dengan username Kosong", () => {
    forgotObj.interceptForgot();
    forgotObj.contain_forgot();
    forgotObj.clickButton;
    forgotObj.verifyinterceptForgot();
    forgotObj.statusForgot();
  });

  it("TC-002 - Reset Password Success", () => {
    forgotObj.interceptForgot();
    forgotObj.contain_forgot();
    forgotObj.inputUsername("Admin");
    forgotObj.clickButton();
    forgotObj.verifyinterceptForgot();
    forgotObj.statusResetSuccess();
  });

  it("TC-003 - Cancel klik redirect ke login", () => {
    forgotObj.interceptToLogin();
    forgotObj.contain_forgot();
    forgotObj.cancelButton();
    forgotObj.verifyinterceptToLogin();
    forgotObj.assertion();
  });
});
