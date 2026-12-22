/**
 * PERSONALIZE BEFORE GOING LIVE.
 * Use your real contact links below. Empty strings hide external buttons.
 */
const PROFILE = {
  email: 'abu.ali8135@gmail.com',
  github: 'https://github.com/AkhiAli',
  linkedin: 'https://www.linkedin.com/in/abu-ubaidah-ali'
};

/**
 * Optional: Add a real source/repository URL, and demo URL, to each project.
 * Leave blank to omit unavailable links. Verify your own project details before publishing.
 */
const PROJECTS = {
  care: {
    category: 'WEB APPLICATION · IN DEVELOPMENT', title: 'Healthy Mama — Caregiving Coordination',
    description: 'A full-stack progressive web app built to help family members coordinate care from a shared workspace. Healthy Mama brings appointments, daily caregiver coverage, contacts, medication schedules, concerns, notes and financial tracking into a single responsive interface, with Supabase-backed family circles and an isolated fictional demo mode. The public interactive demo runs in the browser with fictional records; connected circles, receipt uploads and PWA installation are excluded from the demo.',
    highlights: [
      'Dashboard with upcoming appointments, uncovered caregiver days, priority concerns and payment reminders',
      'Searchable past and upcoming appointments, a shared calendar, and weekly shift planning',
      'Medication records with multiple scheduled times and amounts; contacts and appointment-linked concerns',
      'Medical expense logs, receipt-attachment support in connected private circles, and CSV exports',
      'Recurring caregiver payment plans with flat or hourly rates, due dates, payment history, and downloadable calendar reminders',
      'Responsive installable PWA interface; Supabase authentication, family invitations and database row-level access rules'
    ],
    tags: ['Next.js','React','TypeScript','Tailwind CSS','Supabase','PostgreSQL','PWA'], repo: '', demo: 'demos/healthy-mama/',
    galleryDir: 'healthy-mama',
    galleryIntro: 'Original Healthy Mama application screens captured in its isolated fictional demo. No real family, medical, or financial records were used.',
    gallery: [
      {file:'01-overview.png', label:'Overview', title:'Family care dashboard', caption:'A shared overview surfaces upcoming appointments, uncovered caregiver days, concerns, payment reminders and recent care notes.'},
      {file:'02-appointments.png', label:'Appointments', title:'Appointment records and search', caption:'Browse upcoming and past visits or search for a provider, location, appointment details, or outcome.'},
      {file:'03-calendar.png', label:'Calendar', title:'Shared care calendar', caption:'A month view marks scheduled appointments, family events and caregiver shifts, with the selected day’s schedule alongside.'},
      {file:'04-coverage.png', label:'Coverage', title:'Caregiver roster and coverage', caption:'The seven-day view shows assigned caregivers and days needing coverage alongside scheduled shifts.'},
      {file:'05-schedule-shifts.png', label:'Schedule shifts', title:'Weekly caregiver scheduler', caption:'Choose a caregiver, select days in the week, and set a shift type and custom start and end times.'},
      {file:'06-concerns.png', label:'Concerns', title:'Priority concerns', caption:'Organize open questions and concerns by priority, link them to upcoming appointments, and track resolution.'},
      {file:'07-medications.png', label:'Medications', title:'Shared medication record', caption:'The demo uses fictional medication names, strengths and amounts to illustrate the list without exposing real care information.'},
      {file:'08-medication-editor.png', label:'Medication editor', title:'Medication schedule editor', caption:'The original form supports more than one scheduled time and amount. The values shown are placeholders, not medical instructions.'},
      {file:'09-contacts.png', label:'Contacts', title:'Care-team contacts', caption:'Keep providers and caregivers in one directory with contact information and roles.'},
      {file:'10-care-notes.png', label:'Care notes', title:'Shared care notes', caption:'Maintain dated care notes and handoff information for family coordination.'},
      {file:'11-worker-payments.png', label:'Worker payments', title:'Caregiver payment plans and due dates', caption:'Sample plans show recurring payment schedules, outstanding amounts, due indicators, calendar reminders and payment-history controls.'},
      {file:'12-record-payment.png', label:'Record payment', title:'Hourly payment calculation', caption:'A fictional 4.5-hour payment at $22 per hour produces a $99.00 record; the app records payments rather than transferring funds.'},
      {file:'13-medical-expenses.png', label:'Medical expenses', title:'Medical expense log', caption:'Track fictional expenses, amounts, categories and tax-review flags with year filtering, search and CSV export. Receipt uploads require a connected private circle.'},
      {file:'14-mobile.png', label:'Mobile', title:'Responsive mobile application', caption:'The compact mobile dashboard uses a phone-friendly bottom navigation layout for access during day-to-day care.'}
    ],
    workflows: [
      {title:'Daily care coordination', steps:['Check the overview for appointments, open concerns, and days needing coverage.','Open the calendar or schedule caregiver shifts; search appointment records and log relevant outcomes.','Keep medication schedules, care-team contacts, questions and handoff notes in one place.']},
      {title:'Caregiving financials', steps:['Record expenses and mark items for later review; use a connected private circle for receipt attachments.','Create repeating flat or hourly worker payment plans and review due dates.','Record hours and payment status; review history, export records, or download calendar reminders.']}
    ]
  },
  elaria: {
    category: 'GAME DEVELOPMENT · GAM537 TEAM PROJECT', title: 'Echoes of Elaria',
    description: 'A playable third-person open-world fantasy RPG prototype built as a team in Unreal Engine 5.8. As aspiring adventurer Alaric, players explore the Verdant Flats, collect treasure, accept quests and discover a portal leading to the Fell Ogre. My contributions focus on reusable Blueprint gameplay systems, player interaction, inventory and the boss encounter.',
    highlightsHeading: 'My contributions',
    highlights: [
      'Implemented component-based NPC dialogue and quests using Blueprint actor components, structured dialogue options and DataTables; connected quest objectives, acceptance, tracking and turn-in feedback.',
      'Developed inventory item-use functionality, including a reusable consumable handler and separate quest-item inventory.',
      'Implemented key-based gates and refined contextual interaction prompts and interaction range.',
      'Added attacking and health-bar feedback, and implemented the boss fight with its AI behavior assets.'
    ],
    tags: ['Unreal Engine 5.8','Blueprints','UMG','DataTables','Enhanced Input','Behavior Trees'], repo: '', demo: '',
    trailer: {
      heading: 'Gameplay showcase',
      src: 'assets/elaria/echoes-of-elaria-gameplay.mp4',
      poster: 'assets/elaria/01-verdant-flats.webp',
      specs: '0:37 · 1080p',
      caption: 'An edited, silent showcase from the team’s supplied gameplay recording: Verdant Flats exploration, the Fell Ogre quest, the portal and boss encounter. The opening is an original environment screenshot; the remaining footage is captured in-game, with a brief hold on the quest offer.'
    },
    developmentReel: {src:'assets/elaria/echoes-of-elaria-development.mp4', label:'Watch earlier systems demo (0:16) ↗'},
    systems: [
      {title:'NPC dialogue & quests', detail:'Reusable components and DataTables separate dialogue, quest-giving and quest-log responsibilities. The prototype supports collect, location and interact objectives, live progress, turn-in rewards and completed-quest state.', assets:['BPAC_DialogueComponent','BPAC_QuestGiverComponent','BPAC_QuestLogComponent','DT_Dialogue · DT_QuestData','BP_MasterQuest']},
      {title:'Inventory & progression', detail:'Inventory and quest-item components, a consumable handler and key-gated progression provide reusable pickup and item-use logic. In the documented team progression loop, offering 100 treasure to complete the shrine quest unlocks the Gate of Echoes via an event dispatcher.', assets:['BPAC_InventoryComponent','BPAC_QuestInventory','BPFL_ConsumableHandler','BP_KeyGate']},
      {title:'Interaction & HUD', detail:'Contextual E interaction prompts, NPC quest markers, the J quest journal, the tracked objective, live treasure count and health bars connect game systems to the player. The journal separates main, side and completed quests.', assets:['BP_PlayerCharacter','WBP_InteractPrompt','WBP_QuestTracker','WBP_QuestLog','WBP_HealthBar']},
      {title:'Boss encounter', detail:'A dedicated boss map, AI controller, behavior tree and attack, chase and patrol task assets establish the Fell Ogre encounter. The gameplay recording shows the fight and changing player and boss health bars.', assets:['Bossfight map','BP_AI_Boss','BT_Boss','BT_Task_BossAttack']}
    ],
    experience: ['Explore the Verdant Flats by following landmarks, discovering treasure and managing health around hazards.','Approach a quest-giver, review the objective, accept the quest and track progress in the quest journal; return to turn in completed objectives.','Unlock routes, discover the shrine portal and enter the arena to challenge the Fell Ogre.'],
    galleryDir: 'elaria', galleryHeading: 'Gameplay & development gallery',
    galleryIntro: 'Original gameplay captures and earlier prototype screens, plus selected technical evidence from our design document. The environment, general guard AI and other team systems are collaborative; my individual contributions are described above.',
    gallery: [
      {file:'01-verdant-flats.webp',label:'Verdant Flats',title:'The Verdant Flats — world overview',caption:'The team’s original aerial environment capture shows the lake, village, forest, Echo Crystal and pink trees. These distinctive landmarks help orient exploration.'},
      {file:'02-npc-quest.webp',label:'Quest interaction',title:'Accepting the Fell Ogre quest',caption:'The contextual interaction prompt and quest offer show the objective to slay the Fell Ogre, with Accept and Decline choices.'},
      {file:'03-portal.webp',label:'Shrine portal',title:'Discovering the portal',caption:'Alaric approaches the glowing torii gate amid the trees. The latest gameplay recording shows the portal leading into the boss arena.'},
      {file:'04-boss-encounter.webp',label:'Boss arena',title:'Entering combat with the Fell Ogre',caption:'The player approaches the boss inside a dedicated arena, with separate player and boss health displays.'},
      {file:'05-combat.webp',label:'Combat feedback',title:'Health changes during the boss encounter',caption:'A later moment in the recorded fight shows the player’s reduced health and the boss health bar during combat.'},
      {file:'06-quest-objective.webp',label:'Quest objectives',title:'Quest journal and collect objective',caption:'Earlier prototype journal screen showing the 100-treasure objective, a progress indicator, and the main, side and completed categories.'},
      {file:'07-quest-completed.webp',label:'Quest completion',title:'Completed quest state',caption:'The lab capture shows the Collect, Location and Interact quests moved into the Completed Quests list.'},
      {file:'08-ancient-shrine.webp',label:'Shrine scene',title:'Ancient Shrine in the forest',caption:'An earlier gameplay capture frames the illuminated shrine with trees, dramatic shadows and the treasure and health HUD.'},
      {file:'09-sunset.webp',label:'Day–night',title:'Changing light across Verdant Flats',caption:'An earlier build demonstrates the day-night lighting cycle, with the Echo Crystal region still recognizable as the light changes.'},
      {file:'10-shrine-layout.webp',label:'World design',title:'Shrine clearing and composition',caption:'A development viewport shows the shrine as a strong visual focal point, surrounded by trees and lit by cyan effects.'},
      {file:'11-quest-blueprint.webp',label:'Quest Blueprint',title:'Enhanced Input opens the quest journal',caption:'The original Blueprint graph connects the quest-log input action to creation of the WBP Quest Log widget and Add to Viewport.'},
      {file:'12-sentinel-behavior-tree.webp',label:'Guard AI',title:'Team guard AI behavior tree',caption:'The GDD’s original Behavior Tree shows a selector with chase/attack and patrol branches, demonstrating the team’s navigation and behavior architecture.'}
    ]
  },
  daily: {
    category: 'FULL-STACK WEB APPLICATION', title: 'DailyDish Meal Kit Platform',
    description: 'A full-stack meal-kit storefront developed with Node.js, Express, EJS, Bootstrap, and MongoDB. It supports distinct shopping and data-clerk workflows using server-rendered views, session-based navigation, and a Mongoose data model.',
    highlights: ['Categorized catalog and featured meals rendered from meal-kit records', 'Customer and data-clerk interfaces with session-based route checks', 'Shopping cart with quantity updates, removal, and calculated totals', 'Catalog creation, editing, deletion, featured status, and image-upload forms', 'Checkout designed to generate an order-confirmation email through Mailgun'],
    tags: ['Node.js','Express','MongoDB','Mongoose','EJS','Bootstrap'], repo: '', demo: '',
    galleryDir: 'dailydish',
    galleryIntro: 'Original application screens captured locally with sample meal kits and demo accounts.',
    workflows: [
      {title:'Customer workflow', steps:['Browse featured meals or the full menu.','Sign in as a customer and select Buy to add meals.','Update quantities or remove items, then review the subtotal, tax and total before placing an order.']},
      {title:'Data-clerk workflow', steps:['Sign in as a data clerk to open the meal-kit catalog.','View, add, edit or delete meal-kit records.','Update pricing, ingredients, cooking time, servings, images and featured status.']}
    ],
    gallery: [
      {file:'01-home.png', label:'Home', title:'Home page', caption:'The landing page introduces DailyDish and directs visitors to the meal-kit menu.'},
      {file:'02-featured.png', label:'Featured', title:'Featured meals', caption:'Featured meal-kit records are selected and displayed with their original food images, descriptions and prices.'},
      {file:'03-login.png', label:'Log in', title:'Customer and data-clerk login', caption:'The login form presents separate customer and data-clerk workflows.'},
      {file:'04-menu.png', label:'Menu', title:'Categorized menu', caption:'Signed-in customers can browse meal kits grouped by cuisine and use Buy to add items to their cart.'},
      {file:'05-cart.png', label:'Cart', title:'Shopping cart and order summary', caption:'Two meal kits with updated quantities demonstrate a $40.97 subtotal, $4.10 tax and $45.07 grand total. The screenshot is from a sample cart; no order was submitted.'},
      {file:'06-clerk-catalog.png', label:'Clerk catalog', title:'Data-clerk meal-kit catalog', caption:'The clerk interface exposes controls for loading, adding, editing and deleting meal-kit records.'},
      {file:'07-edit-meal.png', label:'Edit meal', title:'Edit a meal kit', caption:'A populated product form allows a clerk to update meal details, pricing, cooking time, servings, image and featured status.'}
    ]
  },
  'forgotten-century': {
    category: '3D ENVIRONMENT & GAME ART · GAM536 TEAM PROJECT', title: 'The Forgotten Century',
    description: 'The Forgotten Century is a dark fantasy Soulslike game concept set in Verlonen, a city where different historical eras collide. Our team assembled a Victorian street environment in Blender to convey the world through architecture, props, character animation and atmosphere. My primary environment contribution was the scene composition, lighting, road, background and ground fog, alongside my individual 3D asset work.',
    highlightsHeading: 'My contributions',
    highlights: [
      'Built the Victorian street composition, arranging shared architectural assets and props along a cobblestone road, and created the supernatural oversized moon background.',
      'Balanced cool moonlight and warm lantern illumination by refining light positions, intensity and colour; tuned volumetric ground fog for atmosphere without obscuring the scene.',
      'Developed the moon emission material and a noise-driven fog shader; reviewed materials, shadows, visibility and visual consistency from the rendering camera.',
      'Modeled a reusable wooden barrel and longsword; created a UV-mapped barrel with individual wooden boards, metal bands, rivets, a 1024 × 1024 wood texture and a procedural metal material.',
      'Investigated camera occlusion caused by the source meshes used for procedural placement, and refined the environment composition before the final team cinematic render.'
    ],
    tags: ['Blender','3D Modeling','UV Mapping','Material Nodes','Volumetric Lighting','Environment Art','Cinematic Composition'], repo: '', demo: '',
    trailer: {
      src: 'assets/forgotten-century/the-forgotten-century-trailer.mp4',
      poster: 'assets/forgotten-century/10-trailer-wide.jpg',
      specs: '0:49 · 1080p',
      caption: 'The original team trailer (48.7 seconds) showcases the game concept and its animated Victorian street sequence. The environment, lighting and atmospheric effects highlighted in my contribution are visible near the end. The trailer and character animation are collaborative work.'
    },
    galleryDir: 'forgotten-century', galleryHeading: 'Blender production breakdown',
    galleryIntro: 'Original render, Blender screenshots and shader graphs extracted from the team’s Game Design Document (December 8, 2026), plus two stills from the supplied cinematic trailer. These images document the environment and individual asset work, not gameplay from a released game.',
    gallery: [
      {file:'01-final-render.png', label:'Final render', title:'Moonlit Victorian street', caption:'Final scene render from the production document. Repeated buildings, warm lanterns, foreground fog and an oversized moon establish Verlonen’s supernatural atmosphere.'},
      {file:'02-scene-layout.png', label:'Scene layout', title:'Integrated environment in Blender', caption:'The original Blender viewport shows the road, row houses, prop placement and atmospheric fog. Shared assets and my environment work come together in the composed street.'},
      {file:'03-moon-background.png', label:'Moon setup', title:'Oversized moon and background', caption:'The moon background is positioned to anchor the skyline and reinforce the unreal scale of the dark fantasy setting.'},
      {file:'04-moon-shader.png', label:'Moon shader', title:'Emissive moon material', caption:'The Blender nodes connect an image texture to an Emission shader and Material Output to create the luminous moon effect.'},
      {file:'05-fog-shader.png', label:'Fog shader', title:'Procedural volumetric fog material', caption:'Texture coordinates, noise, a color ramp and a density multiplier feed Principled Volume. The material creates depth and atmosphere through controlled ground fog.'},
      {file:'06-barrel-model.png', label:'Barrel model', title:'Modular wooden barrel model', caption:'My original environmental prop includes wooden staves, four metal bands and rivets. Beveling, duplication and mirroring helped create its curved profile.'},
      {file:'07-barrel-uv.png', label:'UV inspection', title:'Barrel body UV checker', caption:'A checker texture reveals the UV layout across the individual wooden boards, allowing inspection before applying final materials.'},
      {file:'08-barrel-textured.png', label:'Textured barrel', title:'Final reusable barrel asset', caption:'The revised asset uses a 1024 × 1024 wood texture and noise/color-ramp based metal material with roughness and metallic values for weathered bands.'},
      {file:'09-sword-model.png', label:'Longsword', title:'Individual longsword model', caption:'A basic early-game longsword designed and modeled as part of the asset-production assignment.'},
      {file:'10-trailer-wide.jpg', label:'Trailer scene', title:'Cinematic wide shot', caption:'A still at 0:33 from the supplied team trailer, showing the animated characters in the completed environment with ground fog, lanterns and the moon.'},
      {file:'11-trailer-close.jpg', label:'Trailer close-up', title:'Cinematic character close-up', caption:'A still at 0:37 highlighting the relationship between the team’s animated plague doctor assets and the environment lighting.'}
    ],
    workflows: [
      {title:'Environment production', steps:['Compose the Victorian street, prepare the background and integrate existing architectural models and props.','Tune contrasting moon and lantern lighting; add and refine procedural ground fog.','Review the camera framing and resolve visibility and source-mesh render issues before integrating the animated characters.']},
      {title:'Individual asset production', steps:['Model the curved barrel body, staves, metal bands and rivets with mesh editing and modifiers.','Inspect the board and lid UVs, seams and texture density; apply the wood texture and procedural weathered metal.','Review how the reusable asset looks in the original rendered environment.']}
    ]
  },
  hotel: {
    category: 'DESKTOP APPLICATION · COURSE PROJECT', title: 'Hotel Reservation System',
    description: 'APD Hotel is a single-window JavaFX desktop application built on a hotel reservation course project, later polished into a working portfolio demonstration. It combines a guided guest reservation kiosk with a staff operations console and SQLite persistence. A JDBC service connects the revised interface to the original relational schema.',
    highlights: [
      'Five-step guest booking flow with dates, guest counts, room selection, contact information, add-ons, and calculated pricing',
      'Date-overlap availability checks, room-capacity validation, and atomic reservation, room, add-on, and billing writes',
      'Staff sign-in with salted password hashing, reservation search, status transitions, guest editing, and room service-status management',
      'Live dashboard metrics, local payment records, outstanding balances, guest feedback, and persistent SQLite data',
      'Ten passing database integration tests and a full UI walkthrough using fictional demonstration records'
    ],
    tags: ['Java 21','JavaFX','SQLite','JDBC','Maven','JUnit 5'], repo: '', demo: '',
    galleryDir: 'hotel',
    galleryIntro: 'Original screenshots captured from the upgraded JavaFX application running with its SQLite demo database. All guest details, bookings, prices and payment records are fictional; the application does not charge cards.',
    gallery: [
      {file:'01-welcome.png', label:'Welcome', title:'Guest reservation kiosk', caption:'The guest-facing home screen offers direct booking, feedback and staff sign-in, with a room catalog and nightly sample rates.'},
      {file:'02-stay.png', label:'Stay details', title:'Travel dates and party size', caption:'Choose check-in and check-out dates, adults and children before requesting available rooms.'},
      {file:'03-room-selection.png', label:'Rooms', title:'Date-aware room selection', caption:'Room cards show available quantities, capacities and rates for the chosen stay. The application validates that the selected rooms fit the party.'},
      {file:'04-guest-details.png', label:'Guest details', title:'Primary guest contact form', caption:'Validated name, email and phone inputs capture the fictional guest’s contact information.'},
      {file:'05-add-ons.png', label:'Add-ons', title:'Optional services', caption:'Choose nightly or per-reservation extras such as breakfast, parking and spa access.'},
      {file:'06-review.png', label:'Review', title:'Calculated reservation summary', caption:'A three-night deluxe stay with two nightly extras calculates $717.00 for the room, $117.00 in add-ons and $108.42 in illustrative tax, for a $942.42 total.'},
      {file:'07-confirmation.png', label:'Confirmation', title:'Booking saved in SQLite', caption:'The confirmation reference is generated after the validated reservation and associated records are committed to the database.'},
      {file:'08-staff-login.png', label:'Staff login', title:'Staff authentication', caption:'Staff sign in through the same desktop window. The demo validates the credentials against a salted password hash.'},
      {file:'09-dashboard.png', label:'Dashboard', title:'Hotel operations overview', caption:'Database queries populate active bookings, arrivals, bookable inventory, stored guest profiles and payment balances.'},
      {file:'10-reservations.png', label:'Reservations', title:'Search and manage reservations', caption:'Staff search by reference, guest or room, filter statuses, and use rule-checked arrival, departure and cancellation actions.'},
      {file:'11-guests.png', label:'Guests', title:'Guest directory', caption:'Search fictional saved profiles and view their booking counts and associated totals; profiles can be edited by staff.'},
      {file:'12-rooms.png', label:'Housekeeping', title:'Room inventory and service status', caption:'Review room types, capacity and nightly rates, see tonight’s availability, and update housekeeping or maintenance status.'},
      {file:'13-payment-form.png', label:'Record payment', title:'Local payment record', caption:'A staff form records a sample amount against an outstanding reservation. It is a bookkeeping feature, not a connected payment processor.'},
      {file:'14-payment-history.png', label:'Payment history', title:'Persisted payment history', caption:'The fictional $100.00 payment appears in the transaction history and decreases the reservation’s outstanding balance.'},
      {file:'15-feedback.png', label:'Feedback', title:'Guest feedback review', caption:'The staff view displays locally saved guest ratings and comments from the kiosk feedback form.'}
    ],
    workflows: [
      {title:'Guest reservation workflow', steps:['Enter travel dates and the number of adults and children.','Choose available rooms with enough capacity, enter contact details and select extras.','Review calculated charges and confirm to persist the reservation and receive a reference.']},
      {title:'Staff operations workflow', steps:['Authenticate and use the operations dashboard to monitor bookings and availability.','Search and manage reservations, guest profiles and housekeeping service status.','Log received payments against outstanding bookings and review guest feedback.']}
    ]
  },
  emora: {
    category: 'FULL-STACK WEB APP · TEAM PROJECT / PORTFOLIO EXTENSION', title: 'Emora — Emotional Growth Companion',
    description: 'Emora began as a PRJ566 team prototype and Software Design Specification for a personal reflection workspace between counselling sessions. This functional portfolio extension implements the practical non-AI workflows using React, Express and embedded PostgreSQL, with genuine persistence, account-specific data access and a responsive interface. The public interactive demo uses the same frontend with a browser-only sample-data adapter, without account authentication, a database, or AI.',
    highlights: [
      'Account registration and sign-in with salted scrypt passwords, cookie sessions, owner-scoped record access and AES-256-GCM encrypted record content',
      'Searchable journal entries with emotion, numeric intensity, triggers, thoughts and physical sensations; server-side date and required-field validation',
      'Counselling session schedules, preparation topics, questions, goals, linked journal entries, post-session reflections and downloadable calendar reminders',
      'Structured thought records, optional breathing and grounding exercises, saved practice history, manual takeaways, personal goals and date-range progress charts',
      'JSON data export, account deletion, always-available support resources and a limited keyword-based prompt; no AI, clinical claims or real wellness data',
      'Twelve passing API integration tests, a database-restart persistence test included in that total, and an actual desktop and mobile browser walkthrough'
    ],
    tags: ['React','Vite','Node.js','Express','PostgreSQL','PGlite','AES-256-GCM'], repo: '', demo: 'demos/emora/',
    galleryDir: 'emora',
    galleryIntro: 'Genuine screenshots from the upgraded Emora application running against its embedded PostgreSQL demo database. All records are fictional. The original project was collaborative; this extension is a portfolio demonstration, not a medical or crisis service. AI processing is excluded. Calendar reminders require import into a calendar application.',
    gallery: [
      {file:'01-welcome.png', label:'Sign in', title:'Sign in or explore the fictional demo', caption:'Register or authenticate, or create an isolated seeded demo workspace without providing personal information.'},
      {file:'02-dashboard.png', label:'Dashboard', title:'Personal reflection dashboard', caption:'See journal counts, upcoming sessions, saved exercises, active goals and recent journal entries. Quick emotion buttons open the editor.'},
      {file:'03-journal.png', label:'Journal', title:'Searchable journal history', caption:'Review saved entries and their emotion and intensity values; filter by text, emotion or date.'},
      {file:'04-new-entry.png', label:'New entry', title:'Record an emotional check-in', caption:'Create a dated entry with emotion, intensity, notes and optional trigger, situation, thoughts and physical sensations.'},
      {file:'05-journal-search.png', label:'Saved entry', title:'Search a newly persisted journal entry', caption:'The browser walkthrough saved a fictional entry and then verified that a specific search returned it from the database-backed workspace.'},
      {file:'06-sessions.png', label:'Sessions', title:'Counselling session overview', caption:'Review planned, completed or cancelled sessions, see linked records, export calendar alarms and manage session-associated goals.'},
      {file:'07-session-prep.png', label:'Preparation', title:'Prepare topics, questions and goals', caption:'Organize what to discuss and what to ask before a planned counselling session.'},
      {file:'08-linked-journal.png', label:'Linked entries', title:'Attach relevant journal entries', caption:'Choose journal entries belonging to the current account. The server verifies ownership of all selected records.'},
      {file:'09-post-session.png', label:'Reflection', title:'Post-session insights and next steps', caption:'Record takeaways and next steps after a session; this is user-authored reflection, not generated analysis.'},
      {file:'10-coping.png', label:'Coping tools', title:'Self-guided reflection and coping activities', caption:'Access a structured thought record, a simple breathing timer and a sensory grounding checklist; review saved practice history.'},
      {file:'11-thought-record.png', label:'Thought record', title:'Structured thought record', caption:'Record a situation, a thought, evidence for and against it, and a balanced alternative perspective. Optionally link an existing journal entry.'},
      {file:'12-breathing.png', label:'Breathing', title:'Optional gentle breathing timer', caption:'Start, pause or finish a quiet timer at any time and save observations; it is not clinical guidance.'},
      {file:'13-grounding.png', label:'Grounding', title:'Sensory grounding checklist', caption:'Complete or skip sensory prompts and optionally save a personal reflection.'},
      {file:'14-progress.png', label:'Trends', title:'Date-range progress charts', caption:'Visualize recorded intensity, selected emotion frequency, user-entered trigger labels and exercise counts. Trends appear only with at least three entries.'},
      {file:'19-takeaways.png', label:'Takeaways', title:'User-authored takeaways and goals', caption:'Review recent session and exercise reflections together with personal goals. No AI-created insight or diagnostic interpretation is shown.'},
      {file:'15-goal.png', label:'Goals', title:'Create a trackable personal goal', caption:'Capture a small next step, link it to an optional counselling session, and update its completion status.'},
      {file:'16-settings.png', label:'Privacy', title:'User data settings', caption:'Download an account-specific JSON file or confirm permanent deletion of live account records and sessions. The export was verified in Chromium.'},
      {file:'18-support.png', label:'Support', title:'Support resources and boundaries', caption:'Support resources are available independently of any journal word-check result. Emora is a non-clinical demo, not an emergency service.'},
      {file:'17-mobile.png', label:'Mobile', title:'Responsive mobile workspace', caption:'The dashboard adapts to a 390-pixel viewport with a responsive menu and readable activity tiles.'}
    ],
    workflows: [
      {title:'Journal and counselling preparation',steps:['Create a private fictional journal entry with an emotion, intensity and notes.','Search the journal; open an upcoming session and attach the relevant entries.','Capture questions and goals; optionally export a calendar reminder, then record post-session takeaways.']},
      {title:'Coping and progress',steps:['Complete a thought record or optional breathing/grounding activity and save a reflection.','Review exercise history, journal-based charts and user-authored takeaways.','Create or update a personal goal, or use settings to export or delete live account data.']}
    ]
  }
};

function configureLink(id, value, prefix = '') {
  const link = document.getElementById(id);
  if (!value) { link.hidden = true; return; }
  link.href = prefix + value;
}
configureLink('email-link', PROFILE.email, 'mailto:');
const emailCard = document.getElementById('contact-email-card');
const emailAddress = document.getElementById('email-link');
const copyEmailButton = document.getElementById('copy-email');
const emailNote = document.getElementById('contact-email-note');

function copyEmailLegacy(email) {
  const input = document.createElement('textarea');
  input.value = email;
  input.setAttribute('readonly', '');
  input.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  document.body.append(input);
  input.select();
  input.setSelectionRange(0, input.value.length);
  try { return document.execCommand('copy'); }
  catch { return false; }
  finally { input.remove(); copyEmailButton.focus({preventScroll:true}); }
}
if (PROFILE.email) {
  emailAddress.textContent = PROFILE.email;
  copyEmailButton.hidden = false;
  copyEmailButton.addEventListener('click', async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
        copied = true;
      }
    } catch { /* Permission can be denied; try the fallback below. */ }
    if (!copied) copied = copyEmailLegacy(PROFILE.email);
    if (copied) {
      emailNote.textContent = 'Email address copied. Paste it into your preferred email service.';
    } else {
      // If the browser blocks both clipboard APIs, select the visible address.
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(emailAddress);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      emailNote.textContent = 'Copying was blocked by your browser. You can select and copy the address manually.';
    }
  });
} else {
  emailCard.hidden = true;
  emailNote.hidden = true;
}
configureLink('github-link', PROFILE.github);
configureLink('linkedin-link', PROFILE.linkedin);
if (PROFILE.email && PROFILE.github && PROFILE.linkedin) document.querySelector('.contact-hint')?.remove();
document.getElementById('year').textContent = new Date().getFullYear();

const menuToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('nav-links');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
  button.classList.add('active');
  button.setAttribute('aria-pressed', 'true');
  const activeFilter = button.dataset.filter;
  document.querySelectorAll('.project-card').forEach(card => {
    card.hidden = activeFilter !== 'all' && card.dataset.category !== activeFilter;
  });
}));

const dialog = document.getElementById('project-dialog');
const closeButton = dialog.querySelector('.dialog-close');
const gallery = document.getElementById('dialog-gallery');
const galleryTabs = document.getElementById('gallery-tabs');
const trailerSection = document.getElementById('dialog-trailer');
const trailerVideo = document.getElementById('trailer-video');
function resetTrailer() {
  if (trailerVideo.hasAttribute('src')) {
    trailerVideo.pause();
    trailerVideo.removeAttribute('src');
    trailerVideo.removeAttribute('poster');
    trailerVideo.load();
  }
  trailerSection.hidden = true;
}
function renderTrailer(project) {
  resetTrailer();
  if (!project.trailer) return;
  const trailer = project.trailer;
  trailerSection.hidden = false;
  const heading = trailer.heading || 'Cinematic trailer';
  document.getElementById('trailer-heading').textContent = heading;
  trailerVideo.setAttribute('aria-label', project.title + ' — ' + heading);
  document.getElementById('trailer-full-link').textContent = trailer.heading ? 'Open gameplay ↗' : 'Open trailer ↗';
  trailerVideo.poster = trailer.poster;
  trailerVideo.src = trailer.src;
  document.getElementById('trailer-specs').textContent = trailer.specs;
  document.getElementById('trailer-caption').textContent = trailer.caption;
  document.getElementById('trailer-full-link').href = trailer.src;
}
function renderCaseStudy(project) {
  const section = document.getElementById('dialog-case-study');
  section.hidden = !project.systems?.length;
  if (section.hidden) return;
  document.getElementById('case-study-systems').replaceChildren(...project.systems.map(system => {
    const card = document.createElement('article');
    const heading = document.createElement('h4'); heading.textContent = system.title;
    const detail = document.createElement('p'); detail.textContent = system.detail;
    const assets = document.createElement('ul'); assets.className = 'system-assets';
    system.assets.forEach(asset => { const item = document.createElement('li'); item.textContent = asset; assets.append(item); });
    card.append(heading,detail,assets);
    return card;
  }));
  document.getElementById('case-study-experience').replaceChildren(...project.experience.map(step => {
    const li = document.createElement('li'); li.textContent = step; return li;
  }));
}
function renderGallery(project) {
  gallery.hidden = !project.gallery?.length;
  dialog.classList.toggle('has-gallery', !gallery.hidden || !!project.systems?.length || !!project.trailer);
  galleryTabs.replaceChildren();
  if (gallery.hidden) return;
  document.getElementById('gallery-heading').textContent = project.galleryHeading || 'Application walkthrough';
  document.getElementById('gallery-note').textContent = project.galleryIntro || 'Original application screenshots.';
  const workflows = document.getElementById('gallery-workflows');
  workflows.replaceChildren(...(project.workflows || []).map(workflow => {
    const card = document.createElement('div');
    const title = document.createElement('h4'); title.textContent = workflow.title;
    const list = document.createElement('ol');
    workflow.steps.forEach(step => {const li = document.createElement('li'); li.textContent = step; list.append(li);});
    card.append(title,list);
    return card;
  }));
  const entries = project.gallery;
  function select(index) {
    const entry = entries[index];
    const src = 'assets/' + project.galleryDir + '/' + entry.file;
    const image = document.getElementById('gallery-image');
    image.src = src;
    image.alt = entry.title + ' — ' + project.title + ' screenshot';
    document.getElementById('gallery-image-link').href = src;
    document.getElementById('gallery-full-link').href = src;
    document.getElementById('gallery-title').textContent = entry.title;
    document.getElementById('gallery-caption').textContent = entry.caption;
    [...galleryTabs.children].forEach((tab,i) => tab.setAttribute('aria-pressed', String(i === index)));
  }
  entries.forEach((entry,index) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.textContent = entry.label;
    tab.setAttribute('aria-pressed', 'false');
    tab.addEventListener('click', () => select(index));
    galleryTabs.append(tab);
  });
  select(0);
}
document.querySelectorAll('.project-detail').forEach(button => button.addEventListener('click', () => {
  const p = PROJECTS[button.dataset.project];
  if (!p) return;
  document.getElementById('dialog-category').textContent = p.category;
  document.getElementById('dialog-title').textContent = p.title;
  document.getElementById('dialog-description').textContent = p.description;
  document.getElementById('dialog-highlights-heading').textContent = p.highlightsHeading || 'Highlights';
  document.getElementById('dialog-highlights').replaceChildren(...p.highlights.map(h => { const li=document.createElement('li'); li.textContent=h; return li; }));
  document.getElementById('dialog-tags').replaceChildren(...p.tags.map(t => { const span=document.createElement('span'); span.textContent=t; return span; }));
  const links = document.getElementById('dialog-links');
  links.replaceChildren();
  [['View source code ↗',p.repo],['Try interactive demo ↗',p.demo],[p.developmentReel?.label,p.developmentReel?.src]].forEach(([label,url]) => {
    if (!url) return;
    const a=document.createElement('a'); a.href=url; a.textContent=label; a.target='_blank'; a.rel='noopener noreferrer'; links.append(a);
  });
  renderCaseStudy(p);
  renderTrailer(p);
  renderGallery(p);
  dialog.showModal();
  dialog.scrollTop = 0;
  closeButton.focus();
}));
function closeProject() { resetTrailer(); dialog.close(); }
closeButton.addEventListener('click', closeProject);
dialog.addEventListener('close', () => { if (!dialog.open) resetTrailer(); });
dialog.addEventListener('click', e => { if(e.target===dialog) closeProject(); });
