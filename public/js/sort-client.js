async function choose(leftWins) {
    const stateElement = document.getElementById("sort-state");
    const state = stateElement.value;

    const response = await fetch("/sort/choose", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            leftWins,
            state
        })
    });

    if (!response.ok) {
        throw new Error(`Choose failed: ${response.status}`);
    }

    const data = await response.json();

    window.location.replace(data.redirect);
}

document
    .getElementById("left-card")
    .addEventListener("click", (event) => {
        event.preventDefault();
        choose(true);
    });

document
    .getElementById("right-card")
    .addEventListener("click", (event) => {
        event.preventDefault();
        choose(false);
    });