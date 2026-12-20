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
- Projects and screenshots are editable. DailyDish and Healthy Mama use original application screenshots; the other illustrated project cards are stylized representations.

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
