// Example of using a callback USING setTimeout to simulate an asynchronous operation

function testData(name, callback) {
    setTimeout(() => {
        const data = { id: 1, name: name };
        callback(data);
    }, 1000);
}

testData("Jane Doe", (data) => {
    console.log(data);
});

// Output (after 1 second):
// { id: 1, name: "Jane Doe" }

// Example of using a callback with an array method to filter data
const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" }
];

const filteredUsers = users.filter((user) => {
    return user.name.startsWith("A");
});

console.log(filteredUsers);
// Output:
// [ { id: 1, name: "Alice" }, { id: 3, name: "Charlie" } ]

// Example of using a callback with an array method to map data
const userNames = users.map((user) => {
    return user.name;
});

console.log(userNames);
// Output:
// [ "Alice", "Bob", "Charlie" ]

// Example of using a callback with an array method to reduce data
const totalIds = users.reduce((accumulator, user) => {
    return accumulator + user.id;
}, 0);

console.log(totalIds);
// Output:
// 6

// Example of using a callback with an array method to find data
const foundUser = users.find((user) => {
    return user.name === "Bob";
});

console.log(foundUser);
// Output:
// { id: 2, name: "Bob" }