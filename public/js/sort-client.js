document
    .getElementById("left-card")
    .addEventListener("click", async (event) => {
        event.preventDefault();

        console.log("Left chosen");

        await fetch("/sort/choose", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                leftWins: true
            })
        });

        window.location.href = window.location.pathname;
    });


document
    .getElementById("right-card")
    .addEventListener("click", async (event) => {
        event.preventDefault();

        console.log("Right chosen");

        await fetch("/sort/choose", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                leftWins: false
            })
        });

        window.location.href = window.location.pathname;
    });