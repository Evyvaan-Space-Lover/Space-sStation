const form = document.getElementById("guestbook-form");
const status = document.getElementById("guestbook-status");
const entriesContainer = document.getElementById("guestbook-entries");

async function loadGuestbook() {
    try {
        const response = await fetch("/api/guestbook");

        if (!response.ok) throw new Error("Could not load entries");

        const entries = await response.json();

        entriesContainer.replaceChildren();

        if (!entries.length) {
            entriesContainer.textContent = "Nobody has signed it yet. Be the first!";
            return;
        }

        entries.forEach(entry => {
            const article = document.createElement("article");
            article.className = "guestbook-entry";

            const heading = document.createElement("h3");
            heading.textContent = entry.nickname;

            const message = document.createElement("p");
            message.textContent = entry.message;

            const date = document.createElement("time");
            date.textContent = new Date(entry.date).toLocaleDateString("en-IN");

            article.append(heading, message, date);
            entriesContainer.appendChild(article);
        });

    } catch {
        entriesContainer.textContent = "The guestbook is having a moment. Try again later.";
    }
}

form?.addEventListener("submit", async event => {
    event.preventDefault();

    status.textContent = "Submitting...";

    const captcha = window.turnstile?.getResponse();

    if (!captcha) {
        status.textContent = "Please complete the spam check!";
        return;
    }

    const data = {
        nickname: form.nickname.value,
        message: form.message.value,
        website: form.website.value,
        captcha
    };

    try {
        const response = await fetch("/api/guestbook", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) throw new Error(result.error);

        status.textContent = result.message || "Submitted!";
        form.reset();
        window.turnstile?.reset();

    } catch (error) {
        status.textContent = error.message || "Something went wrong.";
        window.turnstile?.reset();
    }
});

loadGuestbook();