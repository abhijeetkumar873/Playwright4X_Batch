fetchRandomJoke()
    .then((joke) => {
        console.log(joke);
        return translateJoke(joke);
    })
    .then((translatedJoke) => {
        console.log(translatedJoke);
        return postJoke(translatedJoke);
    })
    .then(() => {
        console.log("Joke posted successfully!");
    })
    .catch((error) => {
        console.error("Something went wrong:", error);
    });


// fetchRandomJoke()
//     .then((joke) => {
//         console.log(joke);
//         return translateJoke(joke);
//     })
//     .then((translatedJoke) => {
//         console.log(translatedJoke);
//         return postJoke(translatedJoke);
//     })

function fetchRandomJoke() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const joke = "Why did the scarecrow win an award? Because he was outstanding in his field!";
            resolve(joke);
        }, 1000);
    });
}

// Function to translate the joke
function translateJoke(joke) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const translatedJoke = `Translation: ${joke}`;
            resolve(translatedJoke);
        }, 1000);
    });
}

// Function to post the joke
function postJoke(joke) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(`Posting joke: ${joke}`);
            resolve();
        }, 1000);
    });
}

 // Output (after 3 seconds):
    // Why did the scarecrow win an award? Because he was outstanding in his field!
    // Translation: Why did the scarecrow win an award? Because he was outstanding in his field!
    // Posting joke: Translation: Why did the scarecrow win an award? Because he was outstanding in his field!
    // Joke posted successfully!