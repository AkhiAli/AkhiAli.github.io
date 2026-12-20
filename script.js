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
    category: 'WEB APPLICATION · IN DEVELOPMENT', title: 'Caregiving Coordination Platform',
    description: 'An accessible, family-focused care management experience designed to reduce information silos between caregivers. The application concept includes scheduling, appointment history, contacts, care rotations, healthcare concerns, and expense records.',
    highlights: ['Care calendar for upcoming and past appointments', 'Shared schedules and important contacts', 'Medical receipt tracking and recurring caregiver payments', 'Mobile-friendly progressive web app approach'],
    tags: ['PWA','Full-stack','Care Technology'], repo: '', demo: ''
  },
  elaria: {
    category: 'GAME DEVELOPMENT', title: 'Shadows of Elaria',
    description: 'A fantasy RPG project built with Unreal Engine 5, with interactive NPCs, modular gameplay components, and quest-driven exploration.',
    highlights: ['DataTable-driven branching dialogue', 'Reusable dialogue and quest-giver Blueprint components', 'Inventory interactions, item checks, and key-based gate logic', 'NPC health bars, combat interactions, and packaging workflows'],
    tags: ['Unreal Engine 5','Blueprints','Game Design'], repo: '', demo: ''
  },
  daily: {
    category: 'FULL-STACK WEB APPLICATION', title: 'DailyDish Meal Kit Platform',
    description: 'A web storefront built with Node.js, Express, EJS, and MongoDB with functionality for shoppers and administrative staff.',
    highlights: ['Customer and clerk role-based routes', 'Product catalog with categories and featured meals', 'Meal-kit CRUD and image uploading', 'Shopping cart and checkout email integration'],
    tags: ['Node.js','Express','MongoDB','EJS'], repo: '', demo: ''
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
  dialog.showModal();
  closeButton.focus();
}));
closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if(e.target===dialog) dialog.close(); });
