// API and Login tests are part of E2E tests, so we can have a multi-level inheritance structure


class TestCase {
    constructor(api) {
        // Store API configuration only; do not create a login property.
        // An instance property named login would shadow the LoginTest.login() method.
        this.api = api;
    }
    execute() {
        console.log("Running generic test");
    }
}

class APITest extends TestCase {
    execute() {
        console.log("Running API test — sending HTTP request");
    }
    response() {
        console.log("API test response");
    }
    result() {
        console.log("API test result — pass/fail");
    }
}
class LoginTest extends APITest {
    execute() {
        console.log("Running Login test — sending HTTP request");
    }
    login() {
        console.log("Login test — authenticating user");
    }
}
// const tests = [new APITest(), new LoginTest()];
// tests.forEach(function (test) {
//     test.execute();
//     test.response();
//     test.result();
//     test.login();
// });

// LoginTest inherits execute(), response(), and result().
// Calling login() executes the method from LoginTest itself.
let loginTest = new LoginTest();
loginTest.execute();
loginTest.response();
loginTest.result();
loginTest.login();