/*===== MENU SHOW =====*/
const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle','nav-menu')

/*===== ACTIVE AND REMOVE MENU =====*/
const navLink = document.querySelectorAll('.nav__link');

function linkAction(){
  /*Active link*/
  navLink.forEach(n => n.classList.remove('active'));
  this.classList.add('active');

  /*Remove menu mobile*/
  const navMenu = document.getElementById('nav-menu')
  navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction));

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 2000,
    reset: true
});

/*SCROLL HOME*/
sr.reveal('.home__title',{});
sr.reveal('.button',{delay: 200});
sr.reveal('.home__img',{delay: 400});
sr.reveal('.home__social-icon',{ interval: 200});

/*SCROLL ABOUT*/
sr.reveal('.about__img',{});
sr.reveal('.about__subtitle',{delay: 400});
sr.reveal('.about__text',{delay: 400});

/*SCROLL SKILLS*/
sr.reveal('.skills__subtitle',{});
sr.reveal('.skills__text',{});
sr.reveal('.skills__data',{interval: 200});
sr.reveal('.skills__img',{delay: 600});

/*SCROLL WORK*/
/* Cards come from assets/data/projects.json, so the reveal runs after they render. */

/*SCROLL CONTACT*/
sr.reveal('.contact__input',{interval: 200});

/*===== MODERN DARK/LIGHT THEME =====*/
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const html = document.documentElement;

// Check for saved theme preference or system preference
const savedTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Set initial theme
if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
  html.setAttribute('data-theme', 'dark');
  themeIcon.classList.replace('bx-moon', 'bx-sun');
} else {
  html.setAttribute('data-theme', 'light');
  themeIcon.classList.replace('bx-sun', 'bx-moon');
}

// Toggle theme function
function toggleTheme() {
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

  html.setAttribute('data-theme', newTheme);

  if (newTheme === 'dark') {
    themeIcon.classList.replace('bx-moon', 'bx-sun');
    localStorage.setItem('theme', 'dark');
  } else {
    themeIcon.classList.replace('bx-sun', 'bx-moon');
    localStorage.setItem('theme', 'light');
  }
}

// Add event listener to theme toggle button
themeToggle.addEventListener('click', toggleTheme);

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) {
    if (e.matches) {
      html.setAttribute('data-theme', 'dark');
      themeIcon.classList.replace('bx-moon', 'bx-sun');
    } else {
      html.setAttribute('data-theme', 'light');
      themeIcon.classList.replace('bx-sun', 'bx-moon');
    }
  }
});

/*===== HEADER SCROLL EFFECT =====*/
const header = document.querySelector('.l-header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

/*===== DYNAMIC YEAR DISPLAY =====*/
const currentYear = new Date().getFullYear();
const startYear = 2020;

/*=== CURRENT YEAR  ===*/
document.getElementById('year').textContent = currentYear;

/*=== EXPERIENCE YEARS ===*/
const experienceYears = currentYear - startYear;
document.getElementById('experience-years').textContent = experienceYears;
/* === End of Years Display ===*/

/*===== PORTFOLIO PROJECTS =====*/
function createProjectAction(href, className, iconClass, label) {
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.className = className;

    const icon = document.createElement('i');
    icon.className = iconClass;
    link.append(icon, document.createTextNode(label));
    return link;
}

function createTechList(project) {
    const tech = document.createElement('div');
    tech.className = 'work__tech';
    (project.tech || []).forEach((tag) => {
        const badge = document.createElement('span');
        badge.className = tag.class ? `tech-tag ${tag.class}` : 'tech-tag';
        badge.textContent = tag.label;
        tech.appendChild(badge);
    });
    return tech;
}

function createProjectActions(project) {
    const actions = document.createElement('div');
    actions.className = 'work__actions';
    if (project.code) {
        actions.appendChild(createProjectAction(
            project.code,
            'work__btn work__btn--code',
            'bx bxl-github',
            'View Code'
        ));
    }
    if (project.demo) {
        actions.appendChild(createProjectAction(
            project.demo,
            'work__btn',
            'bx bx-link-external',
            'Live Demo'
        ));
    }
    return actions;
}

function createProjectCard(project) {
    const card = document.createElement('article');
    card.className = 'work__card';

    const opener = document.createElement('button');
    opener.type = 'button';
    opener.className = 'work__open';
    opener.setAttribute('aria-haspopup', 'dialog');
    opener.setAttribute('aria-label', `Open ${project.title}`);

    const imageWrap = document.createElement('div');
    imageWrap.className = 'work__img';

    const image = document.createElement('img');
    image.src = project.image;
    image.alt = '';

    const overlay = document.createElement('div');
    overlay.className = 'work__overlay';
    overlay.setAttribute('aria-hidden', 'true');

    const overlayMark = document.createElement('span');
    overlayMark.className = 'work__link';
    const overlayIcon = document.createElement('i');
    overlayIcon.className = 'bx bx-expand-alt';
    overlayMark.appendChild(overlayIcon);
    overlay.appendChild(overlayMark);
    imageWrap.append(image, overlay);

    const content = document.createElement('div');
    content.className = 'work__content';

    const title = document.createElement('h3');
    title.className = 'work__title';
    title.textContent = project.title;

    const text = document.createElement('p');
    text.className = 'work__text';
    text.textContent = project.description;

    content.append(title, text);
    opener.append(imageWrap, content);
    opener.addEventListener('click', () => openProjectModal(project, opener));

    const actions = createProjectActions(project);
    card.append(opener);
    if (actions.childElementCount) {
        card.append(actions);
    }
    return card;
}

let projectModal = null;
let projectModalTrigger = null;
let previousBodyOverflow = '';

function ensureProjectModal() {
    if (projectModal) return projectModal;

    projectModal = document.createElement('div');
    projectModal.className = 'project-modal';
    projectModal.hidden = true;

    const backdrop = document.createElement('div');
    backdrop.className = 'project-modal__backdrop';
    backdrop.addEventListener('click', closeProjectModal);

    const dialog = document.createElement('div');
    dialog.className = 'project-modal__dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'project-modal-title');

    const closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.className = 'project-modal__close';
    closeButton.setAttribute('aria-label', 'Close project details');
    const closeIcon = document.createElement('i');
    closeIcon.className = 'bx bx-x';
    closeButton.appendChild(closeIcon);
    closeButton.addEventListener('click', closeProjectModal);

    const image = document.createElement('img');
    image.className = 'project-modal__img';

    const body = document.createElement('div');
    body.className = 'project-modal__body';

    const title = document.createElement('h3');
    title.id = 'project-modal-title';
    title.className = 'work__title';

    const text = document.createElement('p');
    text.className = 'work__text';

    const tech = document.createElement('div');
    tech.className = 'work__tech';

    const actions = document.createElement('div');
    actions.className = 'work__actions';

    body.append(title, text, tech, actions);
    dialog.append(closeButton, image, body);
    projectModal.append(backdrop, dialog);
    document.body.appendChild(projectModal);

    document.addEventListener('keydown', (event) => {
        if (projectModal.hidden) return;

        if (event.key === 'Escape') {
            closeProjectModal();
            return;
        }

        if (event.key !== 'Tab') return;

        const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled])')];
        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });

    return projectModal;
}

function openProjectModal(project, trigger) {
    const modal = ensureProjectModal();
    const dialog = modal.querySelector('.project-modal__dialog');
    const image = dialog.querySelector('.project-modal__img');
    const title = dialog.querySelector('#project-modal-title');
    const text = dialog.querySelector('.work__text');
    const tech = dialog.querySelector('.work__tech');
    const actions = dialog.querySelector('.work__actions');

    image.src = project.image;
    image.alt = project.alt || project.title;
    title.textContent = project.title;
    text.textContent = project.description;
    tech.replaceWith(createTechList(project));
    actions.replaceWith(createProjectActions(project));

    projectModalTrigger = trigger;
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modal.hidden = false;
    dialog.querySelector('.project-modal__close').focus();
}

function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;

    projectModal.hidden = true;
    document.body.style.overflow = previousBodyOverflow;
    if (projectModalTrigger) {
        projectModalTrigger.focus();
    }
}

function loadProjects() {
    const container = document.getElementById('work-container');
    if (!container) return;

    fetch('assets/data/projects.json')
        .then((response) => {
            if (!response.ok) {
                throw new Error('Could not load projects');
            }
            return response.json();
        })
        .then((projects) => {
            container.replaceChildren(...projects.map(createProjectCard));
            sr.reveal('.work__img', { interval: 200 });
        })
        .catch(() => {
            container.textContent = 'Projects could not be loaded. Serve this site over HTTP so the project file can be read.';
        });
}

loadProjects();

/*===== PROFESSIONAL DEVELOPMENT =====*/
function createDevelopmentItem(course) {
    const item = document.createElement('article');
    item.className = 'development__item';

    if (course.image) {
        const imageWrap = document.createElement('div');
        imageWrap.className = 'development__img';
        const image = document.createElement('img');
        image.src = course.image;
        image.alt = course.title;
        imageWrap.appendChild(image);
        item.appendChild(imageWrap);
    }

    const title = document.createElement('h3');
    title.className = 'development__title';
    title.textContent = course.title;

    const meta = document.createElement('p');
    meta.className = 'development__meta';
    meta.textContent = `${course.provider} · ${course.dates}`;

    const skills = document.createElement('div');
    skills.className = 'work__tech development__skills';
    (course.skills || []).forEach((skill) => {
        const badge = document.createElement('span');
        badge.className = 'tech-tag';
        badge.textContent = skill;
        skills.appendChild(badge);
    });

    const actions = document.createElement('div');
    actions.className = 'work__actions';
    if (course.course) {
        actions.appendChild(createProjectAction(
            course.course,
            'work__btn',
            'bx bxl-udemy',
            'Course'
        ));
    }
    if (course.repository) {
        actions.appendChild(createProjectAction(
            course.repository,
            'work__btn work__btn--code',
            'bx bxl-github',
            'Repository'
        ));
    }
    if (course.certificate) {
        actions.appendChild(createProjectAction(
            course.certificate,
            'work__btn',
            'bx bx-certification',
            'Certificate'
        ));
    }

    item.append(title, meta, skills, actions);
    return item;
}

function loadDevelopment() {
    const container = document.getElementById('development-container');
    if (!container) return;

    fetch('assets/data/development.json')
        .then((response) => {
            if (!response.ok) {
                throw new Error('Could not load development');
            }
            return response.json();
        })
        .then((courses) => {
            container.replaceChildren(...courses.map(createDevelopmentItem));
        })
        .catch(() => {
            container.textContent = 'Courses could not be loaded. Serve this site over HTTP so the course file can be read.';
        });
}

loadDevelopment();

/*===== CONTACT FORM TO WHATSAPP =====*/
const contactForm = document.getElementById('contact-form');
const contactNotice = document.getElementById('contact-notice');
const WHATSAPP_NUMBER = '254719712242';
const CONTACT_COOLDOWN_MS = 20000;
let lastContactSubmit = 0;

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const now = Date.now();
        if (now - lastContactSubmit < CONTACT_COOLDOWN_MS) {
            const secondsLeft = Math.ceil((CONTACT_COOLDOWN_MS - (now - lastContactSubmit)) / 1000);
            contactNotice.hidden = false;
            contactNotice.textContent = `Please wait ${secondsLeft} seconds before sending another message.`;
            return;
        }

        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const message = document.getElementById('contact-message').value.trim();
        const text = `Hello Alvin, I am ${name} (${email}).\n\n${message}`;
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

        lastContactSubmit = now;
        contactNotice.hidden = true;
        contactNotice.textContent = '';
        window.open(url, '_blank', 'noopener,noreferrer');
    });
}