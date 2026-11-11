let grid = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];
console.log(grid[0][0]); // 10

// console.log(grid[7][7]); // undefined

grid[0][0] = 99;
console.log(grid); // [[99, 20, 30], [40, 50, 60], [70, 80, 90]]

// Adding a new row
grid.push([100, 110, 120]);
console.log(grid); // [[99, 20, 30], [40, 50, 60], [70, 80, 90], [100, 110, 120]]

// Adding a new column to each row
for (let i = 0; i < grid.length; i++) {
    grid[i].push((i + 1) * 10); // Adding a new column with values 10, 20, 30, 40
}
console.log(grid); // [[99, 20, 30, 10], [40, 50, 60, 20], [70, 80, 90, 30], [100, 110, 120, 40]]

// Adding All ROW VALUES
let rowSums = [];   
for (let i = 0; i < grid.length; i++) {
    let sum = 0;
    for (let j = 0; j < grid[i].length; j++) {
        sum += grid[i][j];
    }   
    rowSums.push(sum);
}
console.log(rowSums); // [159, 170, 290, 430]

// Adding All ROW AND COLUMN VALUES
let totalSum = 0;
for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
        totalSum += grid[i][j];
    }
}
console.log(totalSum); // 969
