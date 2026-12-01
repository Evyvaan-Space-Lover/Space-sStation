Space Station

<p align="center">
  <a href="https://spacestation-6xp.pages.dev/">
    <strong>site</strong>
  </a>
</p>Space Station is my personal website, built to be more than just a portfolio. It's a place where I can document projects, share things I've written, collect memories, experiment with web development and put random things on the internet.

The website has its own visual identity: a mixture of space-related imagery, early-web aesthetics, clutter-core, colourful decorations and a little bit of organised chaos. I specifically went with this because I DESPISE AI slop purple tailwind.css webdites with no personality.

It is designed and maintained by me, with the aim of quack.

Live website: https://spacestation-6xp.pages.dev/

Repository: https://github.com/Evyvaan-Space-Lover/Space-sStation

Current release: "v1.0.0"

---

Contents

- "About the project" (#about-the-project)
- "Features" (#features)
- "Website sections" (#website-sections)
- "How it works" (#how-it-works)
- "Technology stack" (#technology-stack)
- "Project structure" (#project-structure)
- "Content management" (#content-management)
- "External services and APIs" (#external-services-and-apis)
- "Running locally" (#running-locally)
- "Deployment" (#deployment)
- "Adding content" (#adding-content)
- "Credits and acknowledgements" (#credits-and-acknowledgements)
- "License" (#license)

---

About the project

I wanted a website where I could put practically anything I found interesting.

A conventional portfolio usually focuses on a small selection of projects, a biography and contact information. I wanted something more flexible.

Space Station brings together several different kinds of content:

- Engineering and programming projects.
- Space and astronomy-related material.
- Personal writing and observations.
- Photographs and memories.
- Random images, stickers and decorations.
- Small interactive features.

The design takes inspiration from older personal websites and the early internet, where websites often had their own personality, unusual layouts, colourful decorations and plenty of things to discover.

The result is intentionally busy. It isn't trying to look like a minimalist professional portfolio.

Features

1. Personal homepage

The homepage acts as the main entrance to the website.

It contains:

- A short introduction.
- Current status information.
- A local clock.
- Recent website updates.
- A collection of external links.
- An embedded Spotify playlist.
- A dynamically populated sticker wall.
- A visitor counter.

The sticker wall reads the generated "decoration-assets.json" file and uses images found in the website's assets directory. It excludes the background and uploads folders so those images aren't automatically treated as stickers.

There is also a random sticker-rebellion effect that occasionally lets the stickers escape their usual section.

2. Project archive

The Projects section documents the projects I'm working on or have worked on.

Each project has its own generated page containing information such as its description, status, technologies, source repository and development details.


3. Observatory

The Observatory contains space-related features and live information.

It currently includes:

- NASA Astronomy Picture of the Day: retrieves the current APOD information and displays its image, title, date and explanation when available.
- International Space Station tracker: retrieves the ISS's current latitude, longitude, altitude and velocity.

The ISS information refreshes periodically.

4. Scrapbook

The Scrapbook is a collection of personal entries, photographs and memories.

Entries are written in Markdown and can contain:

- Titles and dates.
- Categories.
- Multiple images.
- Written content.

Each entry gets its own generated page.

5. Articles

A section for longer pieces of writing, research, explanations and other things worth documenting.

Articles are stored as Markdown files and generated into individual pages.

6. Field Notes

A place for smaller observations, discoveries, experiments and notes.

Like the articles and scrapbook, field notes are stored as Markdown and automatically added to the relevant collection.

i suppose this section of the site would be *VERY* much not maintained.

7. Guestbook

Visitors can leave messages through the guestbook form.

The guestbook includes:

- Nickname and message fields.
- Character limits.
- A honeypot field for basic bot detection.
- Cloudflare Turnstile verification. (THIS was SOOO HARD TO IMPLEMENT OMG FOR NO REASON)
- A server-side API endpoint.
- GitHub Issues integration for storing submissions.
- Manual approval before messages become publicly visible.

New submissions receive a "guestbook-pending" label. Approved entries use the "guestbook-approved" label.

8. Contact

A dedicated page containing ways to get in touch and links to my online presence.

9. Hogwarts side-page

A separate Hogwarts-themed page accessible through the Observatory.


---

How it works

Space Station uses Eleventy to generate the website.

The project combines two types of content:

Static pages

Pages such as the homepage, Observatory and contact page are written using HTML or Nunjucks templates.

Collection-based content

Projects, articles, scrapbook entries, field notes and homepage updates are stored as Markdown files.

Eleventy reads these files, processes their front matter and content, and generates the corresponding HTML pages.

This means new content can be added without manually creating a separate HTML page for every entry.

Content generation

The Eleventy configuration defines these collections:

Collection| Source directory
Projects| "content/projects/"
Articles| "content/articles/"
Scrapbook| "content/scrapbook/"
Field Notes| "content/field-notes/"
Homepage Updates| "content/updates/"

Collections are sorted by date, with newer entries appearing first.

The generated website is placed in "_site/".

---

Technology stack

Technology| Purpose
HTML| Page structure
CSS| Styling and layout
JavaScript| Interactive features and API requests
Nunjucks| Page templates
Eleventy 3| Static site generation
Markdown| Content storage
Decap CMS| Browser-based content management
Cloudflare Pages| Website hosting and deployment
Cloudflare Pages Functions| Guestbook backend
GitHub Issues API| Guestbook submission storage
Cloudflare Turnstile| Spam protection
GoatCounter| Visitor statistics
Spotify Embed| Music playlist

The site does not require a frontend framework such as React or Vue.

---

Project structure

The repository is organised into a website directory and a few supporting directories.

Space-sStation/

│

├── README.md

│

├── admin/

│   ├── config.yml

│   └── index.html

│
├── StationBoi/

│   │

│   ├── index.njk

│   ├── projects.njk

│   ├── articles.njk

│   ├── scrapbook.njk

│   ├── field-notes.njk

│   ├── guestbook.njk

│   ├── observatory.html

│   ├── contact.html

│   ├── hogwarts.html

│   │
│   ├── style.css

│   ├── script.js

│   ├── guestbook.js

│   ├── hogwarts-assets.js

│   ├── Hogwarts.css
│   │

│   ├── eleventy.config.js

│   ├── package.json
│   │

│   ├── _includes/

│   │   ├── content-page.njk

│   │   ├── project-page.njk

│   │   └── scrapbook-page.njk

│   │

│   ├── content/

│   │   ├── projects/

│   │   ├── articles/

│   │   ├── scrapbook/

│   │   ├── field-notes/

│   │   └── updates/
│   │
│   ├── assets/

│   │   ├── backgrounds/

│   │   └── uploads/

│   │
│   └── functions/

│       └── api/

│           └── guestbook.js

│
└── content/

    └── CMS collection configuration files




The "StationBoi/" directory contains the Eleventy site. The root-level "admin/" directory contains the Decap CMS interface and configuration.

---

Content management

Space Station uses Decap CMS to manage content through a browser-based interface.

The CMS is configured to use the GitHub backend and the repository's "main" branch.

It supports the following collections:

- Projects
- Articles
- Scrapbook
- Field Notes
- Homepage Updates

The CMS writes content into the corresponding Markdown directories inside "StationBoi/content/".

Images uploaded through the CMS are stored in:

StationBoi/assets/uploads/

Their public paths begin with:

/assets/uploads/

The CMS configuration is located at:

admin/config.yml

The CMS interface is intended for editing content, while the templates determine how that content appears on the website.

---

External services and APIs

Some features depend on services outside the repository.

Service| Usage
NASA APOD endpoint| Astronomy Picture of the Day
Where the ISS at API| ISS position information
GitHub API| Guestbook submissions and retrieval
Cloudflare Turnstile| Guestbook spam protection
GoatCounter| Visitor counting
Spotify| Embedded playlist

These services may have their own availability limits, usage policies or configuration requirements.

If an external service becomes unavailable, the corresponding feature may stop working even if the rest of the website is functioning.

Guestbook configuration

The guestbook backend requires server-side environment variables:

- "GUESTBOOK_GITHUB_TOKEN"
- "TURNSTILE_SECRET_KEY"

These must be configured as secrets in the hosting environment.

Never commit private API tokens or secret keys to the repository.

The Turnstile site key used by the frontend is public; its secret key must remain server-side.

---

Running locally

You'll need:

- Node.js
- npm
- Git

1. Clone the repository

git clone https://github.com/Evyvaan-Space-Lover/Space-sStation.git

2. Enter the website directory

cd Space-sStation/StationBoi

3. Install dependencies

npm install

4. Build the website

npm run build

Eleventy generates the finished website in:

_site/

5. Run a local development server

npx eleventy --serve

Eleventy will serve the generated site locally and rebuild it when supported source files change.

Some features, particularly the guestbook, require the deployed Cloudflare Functions and their environment variables. They will not automatically work in a plain local Eleventy preview.

---

Deployment

The live website is hosted on Cloudflare Pages.

Website source files are maintained in this GitHub repository.

The static-site build is handled by Eleventy, which generates the deployable output.

The deployed website can be accessed at:

https://spacestation-6xp.pages.dev/

The guestbook's server-side functionality is handled separately through Cloudflare Pages Functions.

---


Credits and acknowledgements

Space Station uses and integrates several open-source tools and external services.

A few important ones:

- "Eleventy" (https://www.11ty.dev/)
- "Decap CMS" (https://decapcms.org/)
- "Cloudflare Pages" (https://pages.cloudflare.com/)
- "NASA" (https://www.nasa.gov/)
- "GoatCounter" (https://www.goatcounter.com/)
- "Spotify" (https://www.spotify.com/)

The website's layout, styling, content, project documentation and code are maintained as part of this personal project.

External images, embedded media and other third-party assets remain subject to their respective owners' licences and terms.

---

License
Do whatever you wanna do man just dont hurt your mom and dad and mother earth

---

<p align="center">
  <strong>Built by Evyvaan Singh</strong><br>
  <a href="https://github.com/Evyvaan-Space-Lover">GitHub</a> ·
  <a href="https://spacestation-6xp.pages.dev/">Space Station</a>
  <br><br>
  ✦ Thanks for visiting! and don't forget to like the subscribe button✦
</p>