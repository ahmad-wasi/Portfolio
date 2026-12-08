const projects = {
  noema: {
    name: 'Noema',
    kicker: '01 / ARCHITECTURE',
    bg: '#e8eef3',
    description: 'The project explores the relationship between built form and transitional spaces through interconnected building blocks. A central glazed façade creates visual connectivity, while a sunken central space and stepped seating encourage interaction.',
    pages: [4, 5, 6]
  },
  lafz: {
    name: 'Lafz-e-Kalaam',
    kicker: '02 / ARCHITECTURE',
    bg: '#e9eef3',
    description: 'Rifa-e-Aam Club is located in the dense urban fabric of Golaganj, Lucknow, between the historic Old City and modern transit infrastructure. The pavilion and park proposal brings together cultural, public and learning spaces around a landscaped central open space.',
    pages: [7, 8, 9]
  },
  working: {
    name: 'Working Drawing',
    kicker: '03 / TECHNICAL',
    bg: '#eaEFF3',
    description: 'A collection of architectural working drawings, plans, sections and construction details developed as part of the technical coursework.',
    pages: [10, 11, 12]
  },
  services: {
    name: 'Building Services',
    kicker: '04 / TECHNICAL',
    bg: '#e5ecf2',
    description: 'Technical documentation exploring the coordination and representation of building services through plans, layouts and system drawings.',
    pages: [13, 14]
  },
  urban: {
    name: 'Urban Utopia',
    kicker: '05 / URBAN STUDY',
    bg: '#e8edf3',
    description: 'An urban and landscape study focused on site reading, user analysis, landscape structure and spatial continuity. The proposal explores how public spaces and movement can shape a connected urban environment.',
    pages: [15, 16]
  },
  sheher: {
    name: 'Sheher-e-Lucknow',
    kicker: '06 / DOCUMENTATION',
    bg: '#e5eef1',
    description: 'A documentation study of the historic urban fabric of Lucknow, mapping the relationship between heritage, streets, landmarks and the evolving city.',
    pages: [17, 18]
  },
  printing: {
    name: '3D Printing Electives',
    kicker: '07 / EXPLORATION',
    bg: '#eaeff2',
    description: 'Learning by layering: an exploration of modular form through Rhino modelling and 3D printing. Four uniquely shaped blocks can be rearranged around a central pillar to create multiple spatial compositions. The project is titled PolyShift.',
    pages: [19]
  },
  photography: {
    name: 'Art & Photography',
    kicker: '08 / VISUAL STUDIES',
    bg: '#e9eef2',
    description: 'A collection of visual observations, photographs and art studies documenting places, details, colour and moments of everyday life.',
    pages: [20]
  }
};

const pageFile = n => `assets/page${String(n).padStart(2, '0')}-${String(n).padStart(2, '0')}.jpg`;
const viewer = document.getElementById('projectViewer');
const panel = document.getElementById('viewerPanel');
let activeProject = 'noema';

function openProject(key) {
  const p = projects[key];
  if (!p) return;
  activeProject = key;
  panel.style.setProperty('--viewer-bg', p.bg);
  document.getElementById('viewerKicker').textContent = p.kicker;
  document.getElementById('viewerName').textContent = p.name;
  document.getElementById('viewerDescription').textContent = p.description;
  const pages = document.getElementById('viewerPages');
  pages.innerHTML = '';
  p.pages.forEach((n, i) => {
    const img = document.createElement('img');
    img.src = pageFile(n);
    img.alt = `${p.name} — portfolio sheet ${i + 1}`;
    img.loading = 'lazy';
    pages.appendChild(img);
  });
  viewer.classList.add('open');
  viewer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProject() {
  viewer.classList.remove('open');
  viewer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.project-card').forEach(card =>
  card.addEventListener('click', () => openProject(card.dataset.project))
);
document.getElementById('closeViewer').addEventListener('click', closeProject);
document.getElementById('viewerBackdrop').addEventListener('click', closeProject);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeProject();
});

document.getElementById('nextProject').addEventListener('click', () => {
  const keys = Object.keys(projects);
  const i = keys.indexOf(activeProject);
  openProject(keys[(i + 1) % keys.length]);
  panel.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelectorAll('.filter').forEach(btn =>
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      card.style.display = (f === 'all' || card.dataset.category === f) ? '' : 'none';
    });
  })
);

const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');
let menuPinned = false;
let edgeTimer;

function setMenu(open, pinned = false) {
  sidebar.classList.toggle('edge-open', open);
  document.body.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuPinned = open && pinned;
}

menuToggle.addEventListener('click', () =>
  setMenu(!sidebar.classList.contains('edge-open'), true)
);

document.addEventListener('mousemove', e => {
  if (window.innerWidth > 600) {
    if (e.clientX <= 5) {
      clearTimeout(edgeTimer);
      edgeTimer = setTimeout(() => setMenu(true, false), 100);
    } else if (e.clientX > 310 && !sidebar.matches(':hover') && !menuPinned) {
      clearTimeout(edgeTimer);
      setMenu(false);
    }
  }
});

sidebar.addEventListener('mouseenter', () => clearTimeout(edgeTimer));
sidebar.addEventListener('mouseleave', () => {
  if (window.innerWidth > 600 && !menuPinned) setMenu(false);
});
document.getElementById('menuScrim').addEventListener('click', () => setMenu(false));
document.querySelectorAll('.nav-link').forEach(link =>
  link.addEventListener('click', () => {
    setMenu(false);
    document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
    link.classList.add('active');
  })
);

const aboutSection = document.querySelector('.about');
const typingLine = document.querySelector('.type-copy');

const aboutObserver = new IntersectionObserver(
  entries =>
    entries.forEach(entry => {
      if (entry.isIntersecting && !aboutSection.classList.contains('is-visible')) {
        aboutSection.classList.add('is-visible');
        document.querySelectorAll('.software-item').forEach(item => {
          const level = Number(getComputedStyle(item).getPropertyValue('--level')) || 0;
          item.querySelectorAll('.skill-dots i').forEach((dot, index) => {
            if (index < level) dot.classList.add('is-filled');
          });
        });
        const phrase = typingLine.dataset.typing || '';
        typingLine.classList.add('typing');
        let i = 0;
        const typeNext = () => {
          typingLine.textContent = phrase.slice(0, i++);
          if (i <= phrase.length) setTimeout(typeNext, 24);
          else typingLine.classList.remove('typing');
        };
        typeNext();
        aboutObserver.unobserve(aboutSection);
      }
    }),
  { threshold: 0.15 }
);
aboutObserver.observe(aboutSection);

const sections = [...document.querySelectorAll('main section[id]')];
const observer = new IntersectionObserver(
  entries =>
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-link').forEach(a =>
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id)
        );
      }
    }),
  { rootMargin: '-35% 0px -55% 0px' }
);
sections.forEach(s => observer.observe(s));
