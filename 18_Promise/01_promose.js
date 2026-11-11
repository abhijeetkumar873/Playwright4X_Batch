// example of using a Promise
function testData(name) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const data = { id: 1, name: name };
            resolve(data);
        }, 1000);
    });
}
 testData("Jane Doe")
        .then((data) => {   // resolve the promise and handle the result
            console.log(data);
        })
        .catch((error) => { // reject the promise and handle the error
            console.error(error);
        }); 


// example of using a Promise with an array method to filter data
const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Abhijeet" },
    { id: 3, name: "Charlie" }
]; 
function filterUsersByName(users, name) {
    return new Promise((resolve, reject) => {
        const filteredUsers = users.filter((user) => {
            return user.name.startsWith(name);
        });
        if (filteredUsers.length > 0) {
            resolve(filteredUsers);
        } else {
            reject(new Error("No users found"));
        }
    });
}
filterUsersByName(users, "A")
    .then((filteredUsers) => {
        console.log(filteredUsers);
    })
    .catch((error) => {
        console.error(error);
    });      