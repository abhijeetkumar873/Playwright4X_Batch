function getTestResult(){
    //return "Pass";
    return new Promise(function(resolve, reject){
        //setTimeout(function(){
            resolve("Pass");
      //  }, 1000);
    });
}
// getTestResult().then(function(results){
//     console.log(results);
// });

getTestResult().then(function(results){
    console.log(results);
});

// Example 2

async function getTestResults(){
    return Promise.resolve("abc");
}

// getTestResults().then(function(results){
//         console.log(results);
// });

async function test(){
   let r = await getTestResults();
}


async function testAPI(){
    try {
        let result = await Promise.reject("503 Service Unavailable");
        console.log('Result', result);
    } catch (error) {
        console.log('Error', error);
    } finally {
        console.log("Clean up!!");
    }
}

testAPI();