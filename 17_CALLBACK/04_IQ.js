let value = 1;

function doSomething(callback) {
  callback();
}

doSomething(() => {
  value = 2;
});

console.log(value); // 1 or 2

// Naively expected output: 2
// Actual output: 1

const ratings = [5, 4, 5];
let sum = 0;

const sumFunction = async (a, b) => a + b;

ratings.forEach(async (rating) => {
  sum = await sumFunction(sum, rating);
});

console.log(sum);
// Naively expected output: 14
// Actual output: 0


async function addRatings() {
  const ratings = [5, 4, 5];
  let sum = 0;

  for (const rating of ratings) {
    sum = await sumFunction(sum, rating);
  }

  console.log(sum); // 14
}

addRatings();