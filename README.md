# Abu-ubaidah Ali | Software Developer Portfolio

![Abu-ubaidah Ali — Software Developer. Full-stack web applications, Java desktop software, and Unreal Engine and Blender projects.](assets/branding/social-preview.png)

Welcome to my development portfolio. I build software that addresses practical problems, from full-stack web applications and desktop tools to interactive game systems and 3D environments. This site brings together personal projects, collaborative coursework, and functional portfolio demonstrations.

**[View my portfolio →](https://akhiali.github.io/)**

## Featured projects

| Project | Overview | Technologies |
| --- | --- | --- |
| **Healthy Mama** | A family caregiving coordination PWA for appointments, care coverage, medications, shared concerns, contacts and financial tracking. In development. | Next.js, React, TypeScript, Tailwind CSS, Supabase |
| **Echoes of Elaria** | A playable collaborative third-person fantasy RPG prototype set in the Verdant Flats, with an original gameplay showcase and development gallery. My contributions include component-based dialogue and quests, inventory and consumables, key-gated progression, combat feedback and the Fell Ogre boss encounter. | Unreal Engine, Blueprints, UMG, DataTables |
| **DailyDish** | A meal-kit storefront with customer shopping and role-based catalog-management workflows. | Node.js, Express, EJS, Bootstrap, MongoDB |
| **The Forgotten Century** | A collaborative dark fantasy concept. My Blender work includes environmental composition, lighting, volumetric fog, materials, UV mapping and individual props. | Blender, 3D modeling, material nodes, environment art |
| **Hotel Reservation System** | A JavaFX reservation kiosk and staff console with date-aware availability, guest management, housekeeping and persistent local billing records. Portfolio extension of a course project. | Java, JavaFX, JDBC, SQLite, Maven |
| **Emora** | A reflection and counselling-preparation workspace with journal records, session planning, coping exercises, personal goals and progress visualizations. Non-AI portfolio extension of a team prototype. | React, Vite, Node.js, Express, PostgreSQL |

Project details include original screenshots, technical breakdowns, an edited Echoes of Elaria gameplay showcase and an earlier systems demo, and The Forgotten Century team cinematic trailer. Echoes of Elaria’s captures show the actual prototype and earlier development builds, not a released game.

## Interactive project demos

- [Healthy Mama — browser-only demo](https://akhiali.github.io/demos/healthy-mama/): a static export of the existing Next.js interface, using fictional caregiving records, local-in-tab edits, financial workflows and reset. Family authentication, shared records, receipt uploads and service-worker installation are excluded.
- [Emora — browser-only demo](https://akhiali.github.io/demos/emora/): the React interface and a browser-only sample-data adapter supporting journal entries, sessions, reflection exercises, goals, progress and export. No real accounts, backend database, encryption, or AI run in this public demonstration.

The public demos do not send entered records to a server. Changes are held in browser-tab storage (or memory if storage is unavailable); do not enter personal, medical or financial information. Both can be reset. Screenshots and technical case studies also describe the separate full-stack projects.

## Technical overview

The portfolio itself is built with semantic HTML, CSS and vanilla JavaScript. It includes a responsive layout, project-category filters, keyboard-closeable project dialogs, interactive media galleries and embedded gameplay and trailer playback. It is hosted as a static website through GitHub Pages; the applications shown in the portfolio are separate projects.

## Run locally

Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/AkhiAli/AkhiAli.github.io.git
cd AkhiAli.github.io
```

Alternatively, serve the directory with a local HTTP server:

```bash
python -m http.server 8000
```

Open **http://localhost:8000**. No package installation or build step is required for the committed portfolio or built public demos. Use the HTTP server when opening the demos, since the Next.js export uses the deployed subdirectory. Keep the root `.nojekyll` file so GitHub Pages serves Next.js’s `_next` assets.

## Project media and scope

Health-related, financial and hotel examples are shown using fictional demonstration records. Screenshots and recordings represent the documented project or portfolio edition, not necessarily deployed production services. DailyDish’s catalog permissions require server-side access-control hardening before public deployment; Healthy Mama’s real family data must remain private. Emora is a non-clinical demonstration; it does not provide medical or crisis services. Collaborative projects are identified as team work, with individual contributions described in their case studies.

## Connect

- [Portfolio](https://akhiali.github.io/)
- [GitHub](https://github.com/AkhiAli)
- [LinkedIn](https://www.linkedin.com/in/abu-ubaidah-ali)

Thank you for exploring my work.
