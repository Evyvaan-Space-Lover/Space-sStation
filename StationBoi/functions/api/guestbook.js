const REPO = "Evyvaan-Space-Lover/Space-sStation";

function json(data, status = 200) {
    return new Response(JSON.stringify(data), {
        status,
        headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store"
        }
    });
}

async function github(path, env, options = {}) {
    return fetch(`https://api.github.com/repos/${REPO}/${path}`, {
        ...options,
        headers: {
            "User-Agent": "SpaceStationGuestbook",
            "Authorization": `Bearer ${env.GUESTBOOK_GITHUB_TOKEN}`,
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            "Content-Type": "application/json",
            ...options.headers
        }
    });
}

export async function onRequest({ request, env }) {
    if (!env.GUESTBOOK_GITHUB_TOKEN) {
        return json({ error: "Guestbook is not configured." }, 500);
    }

        // GET: show approved entries
    if (request.method === "GET") {
        try {
            const response = await github(
                "issues?labels=guestbook-approved&state=open&per_page=50&sort=created&direction=desc",
                env
            );

            const raw = await response.text();

            let data;
            try {
                data = JSON.parse(raw);
            } catch {
                data = { message: raw.slice(0, 300) };
            }

            if (!response.ok) {
                return json({
                    error: "GitHub API failed",
                    github_status: response.status,
                    github_message: data.message || "Unknown GitHub error"
                }, 502);
            }

            if (!Array.isArray(data)) {
                return json({ error: "Unexpected GitHub response." }, 502);
            }

            const entries = data
                .filter(issue => !issue.pull_request)
                .map(issue => ({
                    nickname: issue.title.replace(/^Guestbook:\s*/, ""),
                    message: issue.body || "",
                    date: issue.created_at
                }));

            return json(entries);

        } catch (error) {
            return json({
                error: "Guestbook function failed",
                details: String(error)
            }, 500);
        }
    }
    // POST: submit a new entry
    if (request.method !== "POST") {
        return json({ error: "Method not allowed." }, 405);
    }

    const origin = request.headers.get("Origin");

    if (origin && origin !== new URL(request.url).origin) {
        return json({ error: "Invalid origin." }, 403);
    }

    try {
        const data = await request.json();

        // Honeypot field
        if (data.website) {
            return json({ success: true });
        }

        const nickname = String(data.nickname || "").trim();
        const message = String(data.message || "").trim();
        const captcha = String(data.captcha || "");

        if (nickname.length < 1 || nickname.length > 24) {
            return json({ error: "Nickname must be 1–24 characters." }, 400);
        }

        if (message.length < 1 || message.length > 280) {
            return json({ error: "Message must be 1–280 characters." }, 400);
        }

        if (!captcha || !env.TURNSTILE_SECRET_KEY) {
            return json({ error: "Please complete the spam check." }, 400);
        }

        // Verify Turnstile
        const verify = await fetch(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: new URLSearchParams({
                    secret: env.TURNSTILE_SECRET_KEY,
                    response: captcha
                })
            }
        );

        const result = await verify.json();

        if (!result.success) {
            return json({ error: "Spam check failed. Try again." }, 400);
        }

        // Create a pending GitHub issue
        const response = await github("issues", env, {
            method: "POST",
            body: JSON.stringify({
                title: `Guestbook: ${nickname}`,
                body: message,
                labels: ["guestbook-pending"]
            })
        });

        if (!response.ok) {
            return json({ error: "Could not submit your entry." }, 502);
        }

        return json({
            success: true,
            message: "Submitted! Your entry is waiting for approval."
        });

    } catch {
        return json({ error: "Something went wrong." }, 500);
    }
}
