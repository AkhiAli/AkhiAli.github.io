/**
 * PERSONALIZE BEFORE GOING LIVE.
 * Use your real contact links below. Empty strings hide external buttons.
 */
const PROFILE = {
  email: '',
  github: '',
  linkedin: ''
};

/**
 * Optional: Add a real source/repository URL, and demo URL, to each project.
 * Leave blank to omit unavailable links. Verify your own project details before publishing.
 */
const PROJECTS = {
  care: {
    category: 'WEB APPLICATION · IN DEVELOPMENT', title: 'Healthy Mama — Caregiving Coordination',
    description: 'A full-stack progressive web app built to help family members coordinate care from a shared workspace. Healthy Mama brings appointments, daily caregiver coverage, contacts, medication schedules, concerns, notes and financial tracking into a single responsive interface, with Supabase-backed family circles and an isolated fictional demo mode.',
    highlights: [
      'Dashboard with upcoming appointments, uncovered caregiver days, priority concerns and payment reminders',
      'Searchable past and upcoming appointments, a shared calendar, and weekly shift planning',
      'Medication records with multiple scheduled times and amounts; contacts and appointment-linked concerns',
      'Medical expense logs, receipt-attachment support in connected private circles, and CSV exports',
      'Recurring caregiver payment plans with flat or hourly rates, due dates, payment history, and downloadable calendar reminders',
      'Responsive installable PWA interface; Supabase authentication, family invitations and database row-level access rules'
    ],
    tags: ['Next.js','React','TypeScript','Tailwind CSS','Supabase','PostgreSQL','PWA'], repo: '', demo: '',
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
    category: 'GAME DEVELOPMENT · TEAM PROJECT', title: 'Echoes of Elaria',
    description: 'A third-person fantasy role-playing game developed as a team project in Unreal Engine 5.8. The player explores the Verdant Flats, interacts with NPCs, completes quests, collects and uses items, unlocks routes and encounters enemies. My GitHub contributions span core gameplay systems, the player interaction experience and a boss encounter.',
    highlightsHeading: 'My contributions',
    highlights: [
      'Implemented the dialogue and quest systems using Blueprint actor components, DataTables, structured dialogue options and quest data.',
      'Developed inventory item-use functionality, including consumable handling and a separate quest-item inventory.',
      'Implemented key-based gates and refined the interaction range and on-screen prompt.',
      'Added attacking and health-bar feedback, plus the boss fight and its AI behavior assets.'
    ],
    tags: ['Unreal Engine 5.8','Blueprints','UMG','DataTables','Behavior Trees'], repo: '', demo: '',
    systems: [
      {title:'NPC dialogue & quests', detail:'Reusable actor components separate dialogue, quest-giving and quest-log responsibilities. DataTables and UI widgets support conversation options, quest objectives, progress and rewards.', assets:['BPAC_DialogueComponent','BPAC_QuestGiverComponent','BPAC_QuestLogComponent','DT_Dialogue · DT_QuestData']},
      {title:'Inventory & progression', detail:'Inventory and quest-item components, a consumable handler and key-gated progression provide a reusable foundation for pickups, item use and unlocking routes.', assets:['BPAC_InventoryComponent','BPAC_QuestInventory','BPFL_ConsumableHandler','BP_KeyGate']},
      {title:'Interaction & HUD', detail:'Contextual interaction prompts, quest indicators, inventory UI and health bars help connect the gameplay systems to the player.', assets:['BP_PlayerCharacter','WBP_InteractPrompt','WBP_InventoryUI','WBP_HealthBar']},
      {title:'Boss encounter', detail:'A dedicated boss map, AI controller, behavior tree and attack, chase and patrol task assets establish the encounter’s gameplay structure.', assets:['Bossfight map','BP_AI_Boss','BT_Boss','BT_Task_BossAttack']}
    ],
    experience: ['Explore the Verdant Flats and approach NPCs to interact, converse and accept quests.','Track objectives through the quest interface; collect items, use consumables and unlock key-controlled routes.','Encounter hostile characters and the boss, with health and combat feedback to guide play.']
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
  nexus: {
    category: 'DESKTOP APPLICATION', title: 'Nexus Cloud Provisioning System',
    description: 'A JavaFX desktop interface that models infrastructure provisioning and resource allocation, with a modular services-and-repositories architecture.',
    highlights: ['Authentication and secure access workflows', 'Server resource capacity validation', 'Deployment constraints and security rules', 'Dashboard views for allocations and deployments'],
    tags: ['Java','JavaFX','Maven','MVC'], repo: '', demo: ''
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
    description: 'Emora began as a PRJ566 team prototype and Software Design Specification for a personal reflection workspace between counselling sessions. This functional portfolio extension implements the practical non-AI workflows using React, Express and embedded PostgreSQL, with genuine persistence, account-specific data access and a responsive interface.',
    highlights: [
      'Account registration and sign-in with salted scrypt passwords, cookie sessions, owner-scoped record access and AES-256-GCM encrypted record content',
      'Searchable journal entries with emotion, numeric intensity, triggers, thoughts and physical sensations; server-side date and required-field validation',
      'Counselling session schedules, preparation topics, questions, goals, linked journal entries, post-session reflections and downloadable calendar reminders',
      'Structured thought records, optional breathing and grounding exercises, saved practice history, manual takeaways, personal goals and date-range progress charts',
      'JSON data export, account deletion, always-available support resources and a limited keyword-based prompt; no AI, clinical claims or real wellness data',
      'Twelve passing API integration tests, a database-restart persistence test included in that total, and an actual desktop and mobile browser walkthrough'
    ],
    tags: ['React','Vite','Node.js','Express','PostgreSQL','PGlite','AES-256-GCM'], repo: '', demo: '',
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
  dialog.classList.toggle('has-gallery', !gallery.hidden || !!project.systems?.length);
  galleryTabs.replaceChildren();
  if (gallery.hidden) return;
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
  [['View source code ↗',p.repo],['Live demo ↗',p.demo]].forEach(([label,url]) => {
    if (!url) return;
    const a=document.createElement('a'); a.href=url; a.textContent=label; a.target='_blank'; a.rel='noopener noreferrer'; links.append(a);
  });
  renderCaseStudy(p);
  renderGallery(p);
  dialog.showModal();
  dialog.scrollTop = 0;
  closeButton.focus();
}));
closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if(e.target===dialog) dialog.close(); });
