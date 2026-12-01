const clock = document.getElementById("local-clock");

if (clock) {
    function updateClock() {
        clock.textContent = new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
    }

    updateClock();
    setInterval(updateClock, 1000);
}

async function loadAPOD() {
    const container = document.getElementById("apod");
    if (!container) return;

    container.textContent = "Receiving transmission...";

    try {
        const response = await fetch(
            "https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=DEMO_KEY"
        );

        if (!response.ok) {
            throw new Error(`NASA API error: ${response.status}`);
        }

        const data = await response.json();

        const title = document.createElement("h3");
        title.textContent = data.title;

        const date = document.createElement("p");
        date.textContent = data.date;

        const explanation = document.createElement("p");
        explanation.textContent = data.explanation;

        container.replaceChildren(title, date);

        if (data.media_type === "image" && data.hdurl) {
            const img = document.createElement("img");
            img.src = data.hdurl;
            img.alt = data.alt || data.title;
            img.style.width = "100%";
            img.style.border = "3px ridge #fff";
            img.loading = "lazy";

            container.appendChild(img);
        } else {
            const link = document.createElement("a");
            link.href = data.permalink;
            link.textContent = "View today's APOD on NASA";
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            container.appendChild(link);
        }

        container.appendChild(explanation);

    } catch (error) {
        console.error("APOD:", error);
        container.textContent =
            `NASA transmission failed: ${error.message}`;
    }
}


async function loadISS() {
    const container = document.getElementById("iss-position");
    if (!container) return;

    try {
        const response = await fetch(
            "https://api.wheretheiss.at/v1/satellites/25544"
        );

        if (!response.ok) {
            throw new Error(`ISS API error: ${response.status}`);
        }

        const data = await response.json();

        container.innerHTML = `
            <p><strong>Latitude:</strong> ${data.latitude.toFixed(3)}°</p>
            <p><strong>Longitude:</strong> ${data.longitude.toFixed(3)}°</p>
            <p><strong>Altitude:</strong> ${data.altitude.toFixed(2)} km</p>
            <p><strong>Velocity:</strong> ${data.velocity.toFixed(2)} km/h</p>
            <p><small>Updated: ${new Date().toLocaleTimeString()}</small></p>
        `;

    } catch (error) {
        container.textContent = "ISS tracking data unavailable.";
        console.error("ISS:", error);
    }
}

loadAPOD();
loadISS();

setInterval(loadISS, 10000);


// VISITOR COUNTER

const visitorCount = document.getElementById("visitor-count");

if (visitorCount) {
    const waitForGoatCounter = setInterval(() => {
        if (!window.goatcounter?.visit_count) return;

        clearInterval(waitForGoatCounter);

        visitorCount.textContent = "";

        window.goatcounter.visit_count({
            append: "#visitor-count",
            type: "png",
            path: "TOTAL"
        });
    }, 100);
}

// 

async function loadStickerWall() {
    const wall = document.getElementById("sticker-wall");
    if (!wall) return;

    try {
        const response = await fetch("/decoration-assets.json");
        if (!response.ok) throw new Error("Sticker assets unavailable");

        const assets = await response.json();

        // Shuffle ALL assets
        const shuffled = [...assets].sort(() => Math.random() - 0.5);

        shuffled.forEach((src, index) => {
            const img = document.createElement("img");

            img.src = src;
            img.alt = "";
            img.className = "wall-sticker";
            img.loading = "lazy";
            img.decoding = "async";

            const size = 45 + Math.random() * 95;

            img.style.width = `${size}px`;
            img.style.transform = `
                rotate(${Math.random() * 50 - 25}deg)
                scale(${0.8 + Math.random() * 0.5})
            `;

            img.style.margin = `${-8 - Math.random() * 18}px`;

            wall.appendChild(img);
        });

    } catch (error) {
        console.error("Sticker wall:", error);
        wall.textContent = "the stickers escaped.";
    }
}

loadStickerWall();