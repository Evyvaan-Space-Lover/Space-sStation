# La Space Station

<p align="center">
  <a href="https://spacestation-6xp.pages.dev/"><strong><i>la website</i></strong></a>
</p>

My ‘Space Station’ personal website allows me to describe my projects, publish my writing, store my memories and play around with web technology, as well as posting random shi online.

Ome of the maim goals with thiw website is to well learn web dev, AND make something that d9esn't seems like AI slop. I DESPISE those slop websites with purple tailwind elements. DISGUSTING.
My website has the CHARACTER, PERSONALITY that the old websites had. Regardless, I had lots of fun making it.

## Screenshots

Below are a selection of real site screens. (Look away if you have epilepsy ig cuz it b3 cluttered)

Projects | Observatory

--- | ---

![Projects screen] (docs/screenshots/projects.png) | ![Observatory screen] (docs/screenshots/observatory.png)

Scrapbook | Guestbook

--- | ---

![Scrapbook screen] (docs/screenshots/scrapbook.png) | ![Guestbook screen] (docs/screenshots/guestbook.png)

Contact | Scrapbook entry

--- | ---

![Contact screen] (docs/screenshots/contact.png) | ![Scrapbook entry] (docs/screenshots/scrapbook-entry.png)

### Additional homepage screenshots

![Homepage details] (docs/screenshots/homepage-details.png)

![Entire homepage] (docs/screenshots/Screenshot_20261202-004606.Chrome.png)


## Features

### Homepage

This is the homepage of my website (duh). It provides a brief summary, current information, a local time display, site updates, hyperlinks, an integrated Spotify music list (preview of my playlist) and an auto-populating wall of stickers (that sometimes rebel and get EVERYWHERE), alongside visitor counter

The sticker wall analyses the contents of a generated JSON file called ‘decoration-assets.json’.

### Project archive

This site section details my ongoing and/or past projects. Each project has an associated auto-generated page which describes it, states its current status and lists the technologies used. The relevant code repository is also linked and further project information is included (Though I must remove the link to the source code so that I can add non-programming projects)

### Observatory

This houses space related features and real-time information. It:

- fetches and presents today’s NASA APOD including an associated image, heading and (where applicable) description.

- Obtains and shows current data for the International Space Station comprising of its latitude, longitude, height above ground and speed.

- also relays to the Hogwarts page 

- Will add more fool stuff and webgames if mood

### Scrapbook (Since Hack Club Scrapboom no more)

This is a compilation of my personal reflections, images and recollections. Each entry is written in Markdown and can include headings, dates and categorisations, in addition to multiple images. Again, each item has its own auto-generated page.


### Articles and Field Notes

Articles are for more in-depth writing, investigations and other information that I wish to record and basic articles I tend to write sometimes. Field Notes are for brief reflections, findings, tests and notes.

Both are in Markdown format and are auto-generated into individual pages.

### Guestbook

People can post entries in this. However, these will only be displayed on my site once they have been reviewed and approved by me.

The guestbook backend includes components for a person’s nickname, message, character restrictions, a honeypot question and Cloudflare Turnstile validation. Furthermore, there is a server API, GitHub Issues linkage and a manual review procedur.

Pending guestbook messages are labelled accordingly with a ‘guestbook-pending’ tag. Approved messages have the ‘guestbook-approved’ tag applied.

You might say, "Why does a stoopid website like this need user verification and mmanual approval" and to that I say, I wanted ti learn how to use Cloudflare Turnstile amd Github App APIs AND i lowkey don't trust my friends.

(THIS was SOOO difficult to implement for no REASON at all OMG btw)

### Contact

This provides details relating to how I can be contacted, plus links to my digital profiles. (I will add more trust)

### Hogwarts
Self explanatory ngl


## Inner Workings

Eleventy is used to create my website.

### Static content

Various pages e.g. homepage, Observatory and contact page are developed using either HTML or Nunjucks templates. blep

### Collections

Project, article, scrapbook, field note and homepage update content is all saved in Markdown format.

Eleventy analyses the front matter and body of these files to then construct HTML versions. Consequently, there is no need to hand-craft an HTML page for each new piece of content.

Generated content is saved within the `_site/` folder.

## Technologies

Technology | Function

--- | ---

HTML | Structural

CSS | Design

JavaScript | Interactivity and API interaction

Nunjucks | Templates

Eleventy 3 | Static site creation

Markdown | Information

Decap CMS | Web content management (browser based)

Cloudflare Pages | Hosting and deployment

Cloudflare Pages Functions | Guestbook backend

GitHub Issues API | Guestbook entry submission and retrieval

Cloudflare Turnstile | Anti-spam

GoatCounter | Statistics

SpotiFy Embed | Musical playlist

No front-end frameworks (such as React or Vue) are needed for this site (becuase I lowkey dunno how to implement them).


## Content management

I use Decap CMS to manage my website content via a browser.

This CMS is set up to utilise a GitHub backend and to access the ‘main’ branch of my code repository. It can edit Projects, Articles, Scrapbook, Field Notes and Homepage Updates.

CMS content is saved in the relevant Markdown sub-folders of ‘StationBoi/content/’.

Images can also be uploaded to the CMS. These are saved to:

```text

StationBoi/assets/uploads/

```
CMS settings can be found in ‘admin/config.yml’.

External services and APIs

Service | Function

--- | ---

NASA APOD endpoint | Astronomy Picture of the Day

Where the ISS at API | ISS location data

GitHub API | Guestbook entry submission and retrieval

Cloudflare Turnstile | Anti-spam for guestbook

GoatCounter | Statistics

Spotify | Playlist embed

Each of these services may have its own service constraints, rules and/or setup procedures. If an external service is unavailable, even if the remainder of my site is operational, the relevant feature may also cease to function.

Guestbook setup

The guestbook backend needs the following server-side environment variables:

GUESTBOOK_GITHUB_TOKEN

TURNSTILE_SECRET_KEY

These should be defined as secrets within the hosting environment. Never store API tokens and/or secret keys within your code repository.

Whilst the Turnstile frontend site key is publically available, the associated secret key should always stay on the server.

## Running the site

Prior to running my site, One needs to install:

```text
Node.js

npm

Git
```

1. Obtain a copy of the code repository:

```bash

git clone https://github.com/Evyvaan-Space-Lover/Space-sStation.git

```

2. Navigate to the site folder:

```bash

cd Space-sStation/StationBoi

```

3. Install the required packages:

```bash

npm install

```

4. Generate the site:

```bash

npm run build

```

Eleventy will produce my website in the `_site/` folder.

5. Launch a local server:

```bash

npx eleventy --serve

```

Eleventy will then host my site locally and re-generate it as appropriate when source files are altered.

However, certain features (particularly the guestbook) rely on the Cloudflare Functions and their environment variables. Therefore, these will not automatically function during a straightforward local Eleventy preview :(

Deployment

Cloudflare Pages is used to host my site. Source code is in this GitHub repository. Again, Eleventy is utilised to generate static deployment content. In addition, the guestbook server-side functionality is separately deployed using Cloudflare Pages Functions.

Website: https://spacestation-6xp.pages.dev/

## Credits and acknowledgements and that typa stuff 

Eleventy – https://www.11ty.dev/

Decap CMS – https://decapcms.org/

Cloudflareare Pages – https://pages.cloudflare.com/

NASA – https://www.nasa.gov/

GoatCounter – https://www.goatcounter.com/

Spotify – https://www.spotify.com/

For the graphics and stickers i have NO idea where Igot them from. Most of them were already on my destop or were downloaded from google images.


License

Do what you wanna do man

just dont hurt your mom and dad and  the mother earth
(epic salmon bhai reference)

GitHub | Space Station

--- | ---

https://github.com/Evyvaan-Space-Lover | https://spacestation-6xp.pages.dev/

Thanks for viewing! And don’t forget to like and subscribe ✦