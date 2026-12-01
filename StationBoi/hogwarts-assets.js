
const HP_CATEGORIES = [
    "Gryffindor common room",
    "Hogwarts",
    "Harry Potter film series",
    "Warner Bros. Studio Tour London",
    "Harry Potter",
    "Hogwarts Express",
    "Diagon Alley",
    "Platform 9¾"
];

const API = "https://commons.wikimedia.org/w/api.php";

async function getCategoryImages(category) {
    const params = new URLSearchParams({
        action: "query",
        generator: "categorymembers",
        gcmtitle: `Category:${category}`,
        gcmtype: "file",
        gcmlimit: "500",
        prop: "imageinfo",
        iiprop: "url",
        iiurlwidth: "180",
        format: "json",
        origin: "*"
    });

    const response = await fetch(`${API}?${params}`);
    if (!response.ok) return [];

    const data = await response.json();

    return Object.values(data.query?.pages || {})
        .filter(page => /\.(jpe?g|png|webp)$/i.test(page.title))
        .filter(page => page.imageinfo?.[0]?.thumburl)
        .map(page => ({
            title: page.title,
            url: page.imageinfo[0].thumburl
        }));
}

async function getSearchImages() {
    const params = new URLSearchParams({
        action: "query",
        generator: "search",
        gsrsearch: '"Harry Potter"',
        gsrnamespace: "6",
        gsrlimit: "500",
        prop: "imageinfo",
        iiprop: "url",
        iiurlwidth: "180",
        format: "json",
        origin: "*"
    });

    const response = await fetch(`${API}?${params}`);
    if (!response.ok) return [];

    const data = await response.json();

    return Object.values(data.query?.pages || {})
        .filter(page => /\.(jpe?g|png|webp)$/i.test(page.title))
        .filter(page => page.imageinfo?.[0]?.thumburl)
        .map(page => ({
            title: page.title,
            url: page.imageinfo[0].thumburl
        }));
}

async function buildHarryPotterWall() {
    const wall = document.getElementById("hp-asset-wall");
    if (!wall) return;

    try {
        const collections = await Promise.all(
            HP_CATEGORIES.map(getCategoryImages)
        );

        let images = collections.flat();

        // Remove duplicate files
        const unique = new Map();
        images.forEach(img => unique.set(img.title, img));
        images = [...unique.values()];

        // Search Commons as well if the categories don't give enough
        if (images.length < 100) {
            const extra = await getSearchImages();
            extra.forEach(img => unique.set(img.title, img));
            images = [...unique.values()];
        }

        if (!images.length) {
            console.warn("No Hogwarts images could be loaded.");
            return;
        }

        // Shuffle so the wall doesn't always look identical
        images.sort(() => Math.random() - 0.5);

        // Four lanes, up to 160 photographs
        images = images.slice(0, 160);

        const lanes = 4;
        const rows = Math.ceil(images.length / lanes);

        images.forEach((image, index) => {
            const lane = index % lanes;
            const row = Math.floor(index / lanes);

            const picture = document.createElement("img");

            picture.src = image.url;
            picture.alt = "";
            picture.loading = "lazy";
            picture.decoding = "async";
            picture.className = "hp-photo";

            picture.title = image.title.replace("File:", "");

            const verticalPosition =
                ((row + 0.5) / rows) * 96 + 2;

            picture.style.top = `${verticalPosition}%`;

            const offset = 5 + Math.random() * 9;

            if (lane === 0) {
                picture.style.left = `${offset}px`;
            } else if (lane === 1) {
                picture.style.left = `${65 + offset}px`;
            } else if (lane === 2) {
                picture.style.right = `${65 + offset}px`;
            } else {
                picture.style.right = `${offset}px`;
            }

            picture.style.setProperty(
                "--tilt",
                `${Math.random() * 14 - 7}deg`
            );

            picture.style.setProperty(
                "--photo-width",
                `${58 + Math.random() * 22}px`
            );

            picture.addEventListener("error", () => {
                picture.remove();
            });

            wall.appendChild(picture);
          const lane = index % 4;
const row = Math.floor(index / 4);

const verticalPosition =
    ((row + Math.random() * 1.5) / rows) * 96 + 2;

picture.style.top = `${verticalPosition}%`;

if (lane < 2) {
    picture.style.left = `${Math.random() * 100 + 5}px`;
} else {
    picture.style.right = `${Math.random() * 100 + 5}px`;
}
        });

        console.log(`Loaded ${images.length} Harry Potter-related images.`);
    } catch (error) {
        console.error("Hogwarts image wall failed:", error);
    }
}

buildHarryPotterWall();
