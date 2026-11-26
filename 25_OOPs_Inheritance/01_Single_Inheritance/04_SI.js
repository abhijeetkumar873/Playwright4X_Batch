class BaseTest {
    setup() {
        console.log("Base: open browser");
    }
    tearDown() {
        console.log("Base: close browser");
    }
}
class APITest extends BaseTest {
    setup() {
        console.log("APITest: open browser");
    }
    tearDown() {
        console.log("APITest: close browser");
    }
}

let test = new APITest();
test.setup();
test.tearDown();
let test1 = new BaseTest();
test1.setup();
test1.tearDown();