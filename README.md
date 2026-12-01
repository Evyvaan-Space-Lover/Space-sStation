# Space's Station Website

<p align="center">
  <a href="https://spacestation-6xp.pages.dev/"><strong><i>la website</i></strong></a>
</p>

Space Station is my personal website, built to be more than just a portfolio. It's a place where I can document projects, share things I've written, collect memories, experiment with web development and put random things on the internet.

The website has its own visual identity: a mixture of space-related imagery, early-web aesthetics, clutter-core, colourful decorations and a little bit of organised chaos. I specifically went with this because I DESPISE AI slop purple tailwind.css websites with no personality.

It is designed and maintained by me, with the aim of quack.

- **Live website:** https://spacestation-6xp.pages.dev/
- **Repository:** https://github.com/Evyvaan-Space-Lover/Space-sStation
- **Current release:** `v1.0.0`

---

## Contents

- [Screenshots](#screenshots)
- [About the project](#about-the-project)
- [Features](#features)
- [Website sections](#website-sections)
- [How it works](#how-it-works)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Content management](#content-management)
- [External services and APIs](#external-services-and-apis)
- [Running locally](#running-locally)
- [Deployment](#deployment)
- [Things I learned](#things-i-learned)
- [Credits and acknowledgements](#credits-and-acknowledgements)
- [License](#license)

---

## Screenshots

A few views of the actual website. These aren't mockups; they're screenshots from the running site.

| Projects | Observatory |
|:--:|:--:|
| ![Projects page](docs/screenshots/projects.png) | ![Observatory page](docs/screenshots/observatory.png) |

| Scrapbook | Guestbook |
|:--:|:--:|
| ![Scrapbook page](docs/screenshots/scrapbook.png) | ![Guestbook page](docs/screenshots/guestbook.png) |

| Contact | Individual scrapbook entry |
|:--:|:--:|
| ![Contact page](docs/screenshots/contact.png) | ![Scrapbook entry](docs/screenshots/scrapbook-entry.png) |

<details>
<summary>More homepage screenshots</summary>

![Homepage details](docs/screenshots/homepage-details.png)

![Full homepage view](docs/screenshots/Screenshot_20261202-004606.Chrome.png)

</details>

---

## About the project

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

## Features

### The homepage

The homepage acts as the main entrance to the website. It contains a short introduction, current status information, a local clock, recent updates, external links, an embedded Spotify playlist, a dynamically populated sticker wall and a visitor counter.

The sticker wall reads the generated `decoration-assets.json` file and uses images found in the website's assets directory. It excludes the background and uploads folders so those images aren't automatically treated as stickers.

There is also a random sticker-rebellion effect that occasionally lets the stickers escape their usual section and cause problems across the homepage. They have very little respect for authority.

### Project archive

The Projects section documents the projects I'm working on or have worked on. Each project has its own generated page containing its description, status, technologies, source repository and development details.

### Observatory

The Observatory contains space-related features and live information:

- **NASA Astronomy Picture of the Day:** retrieves the current APOD information and displays its image, title, date and explanation when available.
- **International Space Station tracker:** retrieves the ISS's current latitude, longitude, altitude and velocity.

The ISS information refreshes periodically.

### Scrapbook

A collection of personal entries, photographs and memories. Entries are written in Markdown and can contain titles, dates, categories, multiple images and written content. Each entry gets its own generated page.

### Articles and Field Notes

Articles are for longer pieces of writing, research, explanations and other things worth documenting. Field Notes are for smaller observations, discoveries, experiments and notes.

Both are stored as Markdown and generated into their own pages.

### Guestbook

Visitors can leave messages through the guestbook form. Messages appear only after I approve them.

The backend includes nickname and message fields, character limits, a honeypot field, Cloudflare Turnstile verification, a server-side API endpoint, GitHub Issues integration and manual approval.

New submissions receive a `guestbook-pending` label. Approved entries use the `guestbook-approved` label.

(THIS was SOOO HARD TO IMPLEMENT OMG FOR NO REASON)

### Contact

A dedicated page containing ways to get in touch and links to my online presence.

### Hogwarts side-page

A separate Hogwarts-themed page accessible through the Observatory.

## Things that make this website weird

- **Sticker rebellion:** stickers have a small random chance of escaping their usual area and wandering around the homepage.
- **A live clock:** the homepage clock updates every second.
- **Space updates:** the Observatory pulls information from NASA's APOD service and an ISS-position API.
- **A sticker wall built from the assets folder:** the wall uses a generated asset list instead of requiring every sticker to be manually written into the page.
- **A moderated guestbook:** entries are sent to GitHub Issues and are not displayed publicly until approved.
- **A very normal amount of visual clutter:** there are 88×31 buttons, stickers, random images, textured backgrounds and decorative bits everywhere.

---

## How it works

Space Station uses Eleventy to generate the website.

The project combines two types of content:

**Static pages**

Pages such as the homepage, Observatory and contact page are written using HTML or Nunjucks templates.

**Collection-based content**

Projects, articles, scrapbook entries, field notes and homepage updates are stored as Markdown files.

Eleventy reads these files, processes their front matter and content, and generates the corresponding HTML pages. This means new content can be added without manually creating a separate HTML page for every entry.

The generated website is placed in `_site/`.

## Technology stack

| Technology | Purpose |
|---|---|
| HTML | Page structure |
| CSS | Styling and layout |
| JavaScript | Interactive features and API requests |
| Nunjucks | Page templates |
| Eleventy 3 | Static site generation |
| Markdown | Content storage |
| Decap CMS | Browser-based content management |
| Cloudflare Pages | Website hosting and deployment |
| Cloudflare Pages Functions | Guestbook backend |
| GitHub Issues API | Guestbook submission storage |
| Cloudflare Turnstile | Spam protection |
| GoatCounter | Visitor statistics |
| Spotify Embed | Music playlist |

The site does not require a frontend framework such as React or Vue.

## Project structure

The main website lives inside `StationBoi/`. The important parts are:

```text
Space-sStation/
├── admin/
│   └── config.yml
├── StationBoi/
│   ├── assets/
│   │   └── uploads/
│   ├── content/
│   │   ├── projects/
│   │   ├── articles/
│   │   ├── scrapbook/
│   │   ├── field-notes/
│   │   └── updates/
│   ├── ...
│   ├── .eleventy.js
│   └── package.json
├── functions/
└── README.md
```

The `...` represents the other templates, stylesheets, scripts and assets in the website directory.

## Content management

Space Station uses Decap CMS to manage content through a browser-based interface.

The CMS is configured to use the GitHub backend and the repository's `main` branch. It supports Projects, Articles, Scrapbook, Field Notes and Homepage Updates.

The CMS writes content into the corresponding Markdown directories inside `StationBoi/content/`.

Images uploaded through the CMS are stored in:

```text
StationBoi/assets/uploads/
```

Their public paths begin with `/assets/uploads/`.

The CMS configuration is located at `admin/config.yml`.

The CMS interface is intended for editing content, while the templates determine how that content appears on the website.

## External services and APIs

| Service | Usage |
|---|---|
| NASA APOD endpoint | Astronomy Picture of the Day |
| Where the ISS at API | ISS position information |
| GitHub API | Guestbook submissions and retrieval |
| Cloudflare Turnstile | Guestbook spam protection |
| GoatCounter | Visitor counting |
| Spotify | Embedded playlist |

These services may have their own availability limits, usage policies or configuration requirements. If an external service becomes unavailable, the corresponding feature may stop working even if the rest of the website is functioning.

### Guestbook configuration

The guestbook backend requires these server-side environment variables:

- `GUESTBOOK_GITHUB_TOKEN`
- `TURNSTILE_SECRET_KEY`

These must be configured as secrets in the hosting environment. Never commit private API tokens or secret keys to the repository.

The Turnstile site key used by the frontend is public; its secret key must remain server-side.

## Running locally

You'll need:

- Node.js
- npm
- Git

1. Clone the repository:

   ```bash
   git clone https://github.com/Evyvaan-Space-Lover/Space-sStation.git
   ```

2. Enter the website directory:

   ```bash
   cd Space-sStation/StationBoi
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Build the website:

   ```bash
   npm run build
   ```

   Eleventy generates the finished website in `_site/`.

5. Run a local development server:

   ```bash
   npx eleventy --serve
   ```

Eleventy will serve the generated site locally and rebuild it when supported source files change.

Some features, particularly the guestbook, require the deployed Cloudflare Functions and their environment variables. They will not automatically work in a plain local Eleventy preview.

## Deployment

The live website is hosted on Cloudflare Pages. Website source files are maintained in this GitHub repository. Eleventy generates the deployable static output, while the guestbook's server-side functionality is handled separately through Cloudflare Pages Functions.

Live website: https://spacestation-6xp.pages.dev/

## Things I learned

A non-exhaustive list, because apparently making a personal website involves learning an unreasonable number of things:

- Setting up Eleventy and generating pages from Markdown collections.
- Connecting Decap CMS to a GitHub repository.
- Building reusable templates for different kinds of content.
- Working with APIs and displaying external data.
- Making a dynamic sticker wall from files in an assets directory.
- Building a guestbook with Cloudflare Pages Functions.
- Adding Turnstile verification and basic spam protection.
- Deploying the site with Cloudflare Pages.

## Credits and acknowledgements

Space Station uses and integrates several open-source tools and external services:

- [Eleventy](https://www.11ty.dev/)
- [Decap CMS](https://decapcms.org/)
- [Cloudflare Pages](https://pages.cloudflare.com/)
- [NASA](https://www.nasa.gov/)
- [GoatCounter](https://www.goatcounter.com/)
- [Spotify](https://www.spotify.com/)

The website's layout, styling, content, project documentation and code are maintained as part of this personal project.

External images, embedded media and other third-party assets remain subject to their respective owners' licences and terms.

## License

Do whatever you wanna do man just dont hurt your mom and dad and mother earth

---

<p align="center">
  <strong>Built by Evyvaan Singh</strong><br>
  <a href="https://github.com/Evyvaan-Space-Lover">GitHub</a> ·
  <a href="https://spacestation-6xp.pages.dev/">Space Station</a>
  <br><br>
  ✦ Thanks for visiting! and don't forget to like the subscribe button ✦
</p>
