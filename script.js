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
    category: 'GAME DEVELOPMENT', title: 'Shadows of Elaria',
    description: 'A fantasy RPG project built with Unreal Engine 5, with interactive NPCs, modular gameplay components, and quest-driven exploration.',
    highlights: ['DataTable-driven branching dialogue', 'Reusable dialogue and quest-giver Blueprint components', 'Inventory interactions, item checks, and key-based gate logic', 'NPC health bars, combat interactions, and packaging workflows'],
    tags: ['Unreal Engine 5','Blueprints','Game Design'], repo: '', demo: ''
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
    category: 'DESKTOP APPLICATION', title: 'Hotel Reservation System',
    description: 'A Java desktop booking and administration project using SQLite for persistent data storage.',
    highlights: ['Guest and reservation management', 'Integrated login and kiosk navigation', 'Single-window administrative dashboard', 'JDBC database access with SQLite'],
    tags: ['Java','JavaFX','SQLite','JDBC'], repo: '', demo: ''
  },
  emora: {
    category: 'WEB APP · TEAM PROTOTYPE', title: 'Emora — Emotional Growth Companion',
    description: 'A wellness-focused prototype designed around user personas and guided reflection between counseling sessions.',
    highlights: ['Emotion and experience tracking concept', 'Persona-driven experience design', 'Structured insights and reflection workflows', 'Interactive prototype presentation and walkthroughs'],
    tags: ['Product Design','UI/UX','Prototyping'], repo: '', demo: ''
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
function renderGallery(project) {
  gallery.hidden = !project.gallery?.length;
  dialog.classList.toggle('has-gallery', !gallery.hidden);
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
  document.getElementById('dialog-highlights').replaceChildren(...p.highlights.map(h => { const li=document.createElement('li'); li.textContent=h; return li; }));
  document.getElementById('dialog-tags').replaceChildren(...p.tags.map(t => { const span=document.createElement('span'); span.textContent=t; return span; }));
  const links = document.getElementById('dialog-links');
  links.replaceChildren();
  [['View source code ↗',p.repo],['Live demo ↗',p.demo]].forEach(([label,url]) => {
    if (!url) return;
    const a=document.createElement('a'); a.href=url; a.textContent=label; a.target='_blank'; a.rel='noopener noreferrer'; links.append(a);
  });
  renderGallery(p);
  dialog.showModal();
  dialog.scrollTop = 0;
  closeButton.focus();
}));
closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if(e.target===dialog) dialog.close(); });
