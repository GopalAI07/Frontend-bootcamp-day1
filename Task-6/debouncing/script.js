let apiCallCount = 0
const searchinput = document.getElementById("search")
const resultsdiv = document.getElementById("results")
const countdiv = document.getElementById("apiCallCount")

function debounce(func, delay) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout)
        timeout = setTimeout(() => func.apply(this, args), delay)
    }
}

async function searchAPI(query) {
    if (!query.trim()) {
        resultsdiv.innerHTML = ""
        return;
    }

    apiCallCount++;
    countdiv.textContent = `API calls: ${apiCallCount}`
    resultsdiv.innerHTML = "Searching....."

    await new Promise((resolve) => setTimeout(resolve, 300))

    const results = [
        `Result 1 for "${query}"`,
        `Result 2 for "${query}"`,
        `Result 3 for "${query}"`,
    ];

    resultsdiv.innerHTML = results
        .map((r) => `<div class="result-item">${r}</div>`)
        .join("");
}

const debouncedSearch = debounce(searchAPI, 500);

searchinput.addEventListener("input", function () {
    debouncedSearch(this.value);
    // searchAPI(this.value);
});

