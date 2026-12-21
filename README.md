# Abu-ubaidah Ali — Developer Portfolio

Responsive, resume-ready personal portfolio built with HTML, CSS, and vanilla JavaScript. No install, build step, or paid hosting required.

## Preview

Open `index.html` in a browser, or serve the folder using VS Code Live Server or `python -m http.server 8000`.

## Customize before sharing on your resume

1. Set your contact information in `PROFILE` at the beginning of `script.js`. Empty values hide unverified links.
2. In `PROJECTS`, add each project's `repo` GitHub URL and optional `demo` URL when available.
3. Replace illustrative project preview cards with actual screenshots or videos as projects become ready.
4. Review project descriptions and status labels for accuracy; this draft uses details discussed in previous sessions.
5. Edit `index.html` to update name, descriptions, skills and project ordering.
6. Test every link, mobile layout, and project dialog.

## Publish for free with GitHub Pages

1. Create a new public GitHub repository (for example, `portfolio`).
2. Upload `index.html`, `styles.css`, `script.js`, the entire `assets/` directory, and optionally `README.md` to the repository root.
3. In repository Settings → Pages → Build and deployment, select **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. GitHub will display the published URL when deployment completes. Add that exact URL to your resume's contact header.

Alternatively, drag the folder into a static hosting service such as Netlify.

## Notes

- This is a static portfolio; it does not collect or store visitor data.
- Fonts are fetched from Google Fonts when online; system fonts are used if unavailable.
- Projects and screenshots are editable. DailyDish, Healthy Mama, Hotel Reservation System and Emora use original application screenshots. The Forgotten Century uses real Blender evidence and its original team trailer; Echoes of Elaria still uses a clearly labeled illustration.

## DailyDish walkthrough

The DailyDish portfolio card now uses a browser capture of the original home page. Open **View project details** for seven selectable screenshots, a full-size image link, and customer and data-clerk workflows.

The screenshots were captured from the uploaded Express application using its original EJS templates, Bootstrap 5.3.8, images, route handlers, and bundled sample meal catalog. A local read/update data adapter and memory session store replaced MongoDB for this capture, and fictional demo identities were used. Login via bcrypt, menu browsing, adding two meals, updating quantity, subtotal/tax calculation, a customer denial on the clerk page, clerk sign-in, and opening the edit form were exercised. No actual customer data, public-site access, checkout submission, or email delivery was used or verified.

Before sharing a live DailyDish demo publicly, resolve the access-control issue in the uploaded source: the login form currently allows clients to select their own role, and the add-meal POST route has no clerk guard. Use a trusted role stored on the server and enforce it on all clerk routes; verify the deployed database/session and email configuration separately.

If you've already personalized the portfolio, merge the DailyDish card, project data, gallery markup/logic/styles, and `assets/dailydish/` directory into your current files rather than overwriting your personalized contact information or project links.

## Healthy Mama walkthrough

The Healthy Mama card now shows the real dashboard and an interactive gallery with 14 original screenshots. They cover overview, appointments, calendar, coverage, the shift editor, concerns, medication records and editor, contacts, notes, worker payments, the payment form, medical expenses and the mobile layout.

Captured from the uploaded Next.js production build in the app's own **Fictional demo** workspace, with no Supabase environment values. The seed examples and added demonstration entries are fictional. No family account, private database, actual medication, payment transfer, or receipt file was used. The original application source was not changed for the screenshots.

Before exposing any live demo, continue to use the isolated fictional workspace, and do not expose a real family's circle. The production build and unit tests ran locally; server-side Supabase authentication, row-level security, invitation handling, real receipt storage and multi-user syncing were not verified by this capture.

If the portfolio is already personalized, merge Healthy Mama's project card/data, the shared gallery logic, and the `assets/healthy-mama/` folder into your current files. This package is based on the previous DailyDish portfolio ZIP and preserves that gallery and the removed Contact navigation item.


## Echoes of Elaria case study

The title is corrected to match the Unreal Engine project file. The card describes it as a team game and the project details distinguish the author's contributions from broader team gameplay. The technical breakdown is based on the actual 5.8 project descriptor, GitHub asset tree, and commit history, including the user's commits for quests/dialogue, interaction range and prompt, inventory item use, key gates, attacks/health bars, and boss fight.

The private repository link and code contents are not added to the public portfolio. No Unreal Engine gameplay was run in this environment: Unreal assets are stored in Git LFS, and the large GDD document could not be retrieved through the GitHub connection. Until original screenshots or a video are provided, the card uses the existing stylized illustration explicitly labeled "Illustrative preview." No screenshot is simulated or claimed as actual gameplay. The system description identifies the assets present and contribution commits, not a gameplay test result.

To add real media later, provide the GDD document, landscape gameplay captures, or a short recording showing the menu, Verdant Flats, NPC dialogue, quest UI, inventory, progression and boss encounter. Only publish media that your team has permission to share.


## Hotel Reservation System walkthrough

The portfolio card and 15-screen gallery use genuine JavaFX scene captures of the enhanced APD Hotel application, rendered against a fresh fictional SQLite demonstration database. The application has a new JavaFX single-window interface, date-aware reservations, staff authentication, room inventory, searchable guest/reservation tables, billing records and feedback. The original course project models, schema and FXML prototypes were retained; the new operational interface uses a transactional JDBC service. All images show fictional data, not actual hotel guests or financial transfers.

The Java 21 sources compiled in the capture environment and ten JUnit integration tests passed. The real application UI flow was exercised using JavaFX's headless rendering; a sample reservation was created, a local payment recorded, the guest/reservation search tested, and the records reopened from SQLite. No real charge, deployed server or Windows UI was tested. Some legacy FXML screens (advanced loyalty, refunds, exports) are not connected to the new application.

If you already personalized your website or contact links, merge the Hotel project card/data, existing gallery assets and related CSS instead of replacing your personal settings. The DailyDish and Healthy Mama galleries and Echoes of Elaria case study are preserved.

## Emora — Emotional Growth Companion walkthrough

The Emora card and 19-screen gallery feature genuine Chromium captures from a functional non-AI extension of the original PRJ566 team React/Express prototype, running on an isolated embedded PostgreSQL demo database. Captures use fictional records; no real personal wellness information is displayed. The edition covers journal history, session preparation and post-session reflections, coping tools, personal goals, non-AI recorded data trends, account data export and deletion. Calendar reminders use downloadable .ics events; there is no push notification service. Support is a limited word check and an always-available resource panel, not clinical assessment. The website is static, so it presents the walkthrough rather than hosting the Express app itself.

Replace your website with this folder on GitHub Pages (or merge the Emora project card/data and assets/emora into your already-customized site). The DailyDish, Healthy Mama, Hotel Reservation System galleries and Echoes of Elaria technical case study are preserved.


## The Forgotten Century — Blender project & trailer

This team project replaces Nexus Cloud Provisioning System. The Games filter includes it. Its card uses the original final render from the December 8, 2026 Game Design Document; the project detail includes 11 original production images and an embedded, locally hosted team trailer (48.7 seconds, 1920 × 1080, H.264/AAC). The original video was copied without re-encoding. Visitors can play, pause, scrub, use fullscreen, or open the video in its own tab. It loads only when the project is opened and played and stops when its dialog closes.

The case study distinguishes my documented scene composition, environment lighting, fog, moon material, barrel/UV work and longsword modeling from the group's collaborative environment, procedural placement, character animation and video. Evidence is taken from the GDD's individual asset sections (pages 126, 140, 230, 232) and environment contribution screenshots (pages 254–256), plus frames extracted from the trailer near 0:33 and 0:37. The large group GDD itself and external reference images are not included. No Blender project file was supplied and no additional scene was generated or rendered. This is an academic cinematic environment, not a released, playable game.

To update an existing GitHub Pages site, replace or merge the portfolio's HTML, JS, CSS, and the complete assets/forgotten-century directory. Retain any personalized PROFILE and project URLs in script.js. Review team permission and asset/music licensing before public publication. The prior portfolio project galleries remain intact.
