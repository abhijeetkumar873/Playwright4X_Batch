async function apiRequest() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ status: 200 });
        }, 1000);
    });
    //Promise.resolve(setTimeout(() => {
//   return { status: 200 };
// }, 1000));

}
async function runAPIRequest() {
    try {
        const response = await apiRequest();
        console.log("API status:", response.status);
    } catch (error) {
        console.error("Error:", error);
    } finally {
        console.log("Test complete");
    }
}

runAPIRequest();