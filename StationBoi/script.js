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

        // NASA returns an array!
        const apod = Array.isArray(data) ? data[0] : data;

        if (!apod) throw new Error("No APOD data received.");

        const title = document.createElement("h3");
        title.textContent = apod.title;

        const date = document.createElement("p");
        date.textContent = apod.date;

        container.replaceChildren(title, date);

        // ACTUAL IMAGE ON THE WEBSITE
        if (apod.media_type === "image" && apod.hdurl) {
            const link = document.createElement("a");
            link.href = apod.permalink;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            const img = document.createElement("img");
            img.src = apod.hdurl;
            img.alt = apod.alt || apod.title;
            img.style.width = "100%";
            img.style.height = "auto";
            img.style.border = "3px ridge white";
            img.loading = "lazy";

            link.appendChild(img);
            container.appendChild(link);
        } else {
            const message = document.createElement("p");
            message.textContent = "Today's APOD is not an image.";
            container.appendChild(message);
        }

        const explanation = document.createElement("div");
        explanation.className = "apod-explanation";
        explanation.innerHTML = apod.explanation;

        container.appendChild(explanation);

    } catch (error) {
        console.error("APOD:", error);
        container.textContent = `NASA transmission failed: ${error.message}`;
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
        const shuffled = [...assets].sort(() => Math.random() - 0.5);

        //  3% chance.
        const rebellion = Math.random() < 0.03;

        if (rebellion) {
            const pageWidth = document.documentElement.clientWidth;
            const pageHeight = document.documentElement.scrollHeight;

            shuffled.forEach((src) => {
                const img = document.createElement("img");

                img.src = src;
                img.alt = "";
                img.className = "sticker-rebel";
                img.loading = "eager";
                img.decoding = "async";

                const width = 40 + Math.random() * 85;

                img.style.width = `${width}px`;
                img.style.left = `${Math.random() * Math.max(0, pageWidth - width)}px`;
                img.style.top = `${Math.random() * Math.max(0, pageHeight - 100)}px`;
                img.style.transform = `rotate(${Math.random() * 70 - 35}deg)`;
                img.style.zIndex = Math.floor(Math.random() * 100);

                document.body.appendChild(img);
            });

            console.log("THE STICKERS HAVE ESCAPED.");
            return;
        }

        // Normal sticker wall.
        const placed = [];

        shuffled.forEach((src, index) => {
            const img = document.createElement("img");

            img.src = src;
            img.alt = "";
            img.className = "wall-sticker";
            img.loading = "lazy";
            img.decoding = "async";

            const width = 48 + Math.random() * 38;
            const maxX = Math.max(0, wall.clientWidth - width);
            const maxY = 270;

            let x = 0;
            let y = 0;
            let bestScore = -Infinity;

            for (let attempt = 0; attempt < 18; attempt++) {
                const testX = Math.random() * maxX;
                const testY = Math.random() * maxY;
                let score = Math.random() * 5;

                for (const other of placed) {
                    const dx = Math.abs(testX - other.x);
                    const dy = Math.abs(testY - other.y);

                    if (dx < 12 && dy < 12) score -= 100;
                    else if (dx < 45 && dy < 45) score -= 12;
                }

                if (score > bestScore) {
                    bestScore = score;
                    x = testX;
                    y = testY;
                }
            }

            img.style.width = `${width}px`;
            img.style.left = `${x}px`;
            img.style.top = `${y}px`;
            img.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;
            img.style.zIndex = index;

            placed.push({ x, y, width });
            wall.appendChild(img);
        });

    } catch (error) {
        console.error("Sticker wall:", error);
        wall.textContent = "the stickers escaped.";
    }
}

loadStickerWall();

