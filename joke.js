const setupEl = document.getElementById("setup");
const punchlineEl = document.getElementById("punchline");
const getJokeBtn = document.getElementById("getJokeBtn");

async function fetchJoke() {
    setupEl.textContent = "Loading joke...";
    punchlineEl.textContent = "";

    try {
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        if (!response.ok) throw new Error("Failed to fetch joke");

        const data = await response.json();
        setupEl.textContent = data.setup;
        punchlineEl.textContent = data.punchline;
    } catch (error) {
        setupEl.textContent = "Oops! Something went wrong.";
        punchlineEl.textContent = "Try again later.";
        console.error(error);
    }
}

getJokeBtn.addEventListener("click", fetchJoke);

// Load a joke on page load
fetchJoke();