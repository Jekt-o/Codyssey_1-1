const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const systemDarkMode = window.matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const themeStorageKey = 'portfolio-theme';

const readTheme = () => {
  try {
    const theme = localStorage.getItem(themeStorageKey);
    return theme === 'dark' || theme === 'light' ? theme : null;
  } catch {
    return null;
  }
};

let selectedTheme = readTheme();

const renderTheme = () => {
  const theme = selectedTheme ?? (systemDarkMode.matches ? 'dark' : 'light');
  const isDark = theme === 'dark';

  root.dataset.theme = theme;
  themeToggle.setAttribute('aria-label', '다크 모드');
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.title = isDark ? '라이트 모드로 전환' : '다크 모드로 전환';
};

themeToggle.addEventListener('click', () => {
  selectedTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  renderTheme();

  try {
    localStorage.setItem(themeStorageKey, selectedTheme);
  } catch {
    // The selected theme still works in this tab if storage is unavailable.
  }
});

systemDarkMode.addEventListener('change', renderTheme);
renderTheme();

const header = document.querySelector('.site-header');
const siteNav = document.querySelector('#site-nav');
const menuToggle = document.querySelector('#menu-toggle');
const desktopNav = window.matchMedia('(min-width: 768px)');
const scrollTopButton = document.querySelector('#scroll-top');
const pageTop = document.querySelector('#top[tabindex]') ?? document.querySelector('.brand');
const headerScrollThreshold = 60;
const topButtonScrollThreshold = 300;

const renderMenu = (isOpen) => {
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};

const closeMenu = () => {
  siteNav.classList.remove('active');
  renderMenu(false);
};

menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('active');
  renderMenu(isOpen);
});

siteNav.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    if (siteNav.classList.contains('active')) {
      menuToggle.focus({ preventScroll: true });
      closeMenu();
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNav.classList.contains('active')) {
    menuToggle.focus({ preventScroll: true });
    closeMenu();
  }
});

desktopNav.addEventListener('change', (event) => {
  if (event.matches && document.activeElement === menuToggle) {
    siteNav.querySelector('a').focus({ preventScroll: true });
  }
  if (!event.matches && siteNav.contains(document.activeElement)) {
    menuToggle.focus({ preventScroll: true });
  }
  closeMenu();
});

const renderScrollState = () => {
  const { scrollY } = window;
  header.classList.toggle('is-scrolled', scrollY >= headerScrollThreshold);
  scrollTopButton.classList.toggle('is-visible', scrollY >= topButtonScrollThreshold);
};

scrollTopButton.addEventListener('click', () => {
  pageTop.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
});

window.addEventListener('scroll', renderScrollState, { passive: true });
renderScrollState();

const revealThreshold = 0.2;

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.intersectionRatio >= revealThreshold) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: revealThreshold });

  document.querySelectorAll('.reveal').forEach((element) => {
    element.classList.add('reveal-pending');
    revealObserver.observe(element);
  });
}

const contactForm = document.querySelector('#contact-form');
const formFields = [...contactForm.querySelectorAll('[required]')];
const formStatus = document.querySelector('#form-status');
const requiredMessages = {
  name: '이름을 입력해 주세요.',
  email: '이메일을 입력해 주세요.',
  message: '메시지를 입력해 주세요.',
};

const validateField = (field) => {
  const value = field.value.trim();

  if (!value) {
    return requiredMessages[field.id];
  }
  if (field.type === 'email' && (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
    return '이메일을 example@domain.com 형식으로 입력해 주세요.';
  }
  return '';
};

const renderFieldError = (field, error) => {
  document.querySelector(`#${field.id}-error`).textContent = error;

  if (error) {
    field.setAttribute('aria-invalid', 'true');
  } else {
    field.removeAttribute('aria-invalid');
  }
};

formFields.forEach((field) => {
  field.addEventListener('input', () => {
    renderFieldError(field, validateField(field));
    formStatus.textContent = '';
  });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = '';

  const validation = formFields.map((field) => ({ field, error: validateField(field) }));
  validation.forEach(({ field, error }) => renderFieldError(field, error));

  const firstInvalid = validation.find(({ error }) => error);
  if (firstInvalid) {
    firstInvalid.field.focus();
    return;
  }

  contactForm.reset();
  formStatus.textContent = '입력 내용을 확인했습니다. 이 폼은 유효성 검사 연습용입니다.';
});

const githubUsername = 'Jekt-o';
const projectsApi = `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`;
const projectsOutput = document.querySelector('#projects-output');
const projectsAnnouncement = document.querySelector('#projects-announcement');
const formatStars = new Intl.NumberFormat('ko-KR');
const htmlEntities = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => htmlEntities[character]);

const renderProjectCard = ({ name, description, language, stargazers_count: stars }) => {
  const url = `https://github.com/${githubUsername}/${encodeURIComponent(name)}`;

  return `
    <article class="project-card">
      <h3>${escapeHtml(name)}</h3>
      <p>${escapeHtml(description || '저장소 설명이 없습니다.')}</p>
      <div class="project-meta">
        <span class="project-language">${escapeHtml(language || '언어 미표시')}</span>
        <span class="project-stars">별 ${formatStars.format(stars ?? 0)}</span>
      </div>
      <a class="project-link" href="${url}" aria-label="GitHub에서 ${escapeHtml(name)} 보기">
        저장소 보기 <span aria-hidden="true">↗</span>
      </a>
    </article>`;
};

let projectState = { status: 'idle', repositories: [] };

const renderProjects = () => {
  const { status, repositories } = projectState;
  let announcement;

  if (status === 'success') {
    projectsOutput.innerHTML = `<div class="project-grid">${repositories.map(renderProjectCard).join('')}</div>`;
    announcement = `프로젝트 ${repositories.length}개를 불러왔습니다.`;
  } else if (status === 'error') {
    announcement = '프로젝트를 불러올 수 없습니다.';
    projectsOutput.innerHTML = `
      <div class="projects-status">
        <p>${announcement}</p>
        <button class="button button-secondary projects-retry" type="button">다시 시도</button>
      </div>`;
  } else {
    announcement = status === 'loading' ? '프로젝트를 불러오는 중…' : '표시할 프로젝트가 없습니다.';
    projectsOutput.innerHTML = `<p class="projects-status">${announcement}</p>`;
  }

  projectsOutput.setAttribute('aria-busy', String(status === 'loading'));
  if (projectsAnnouncement) {
    projectsAnnouncement.textContent = announcement;
  }
};

const loadProjects = async () => {
  if (projectState.status === 'loading') {
    return;
  }

  projectState = { status: 'loading', repositories: [] };
  renderProjects();

  try {
    const response = await fetch(projectsApi, { signal: AbortSignal.timeout(12000) });
    if (!response.ok) {
      throw new Error(`GitHub API: ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error('Unexpected GitHub API response');
    }
    const repositories = data.filter(({ archived }) => !archived);
    projectState = { status: repositories.length ? 'success' : 'empty', repositories };
  } catch {
    projectState = { status: 'error', repositories: [] };
  }

  renderProjects();
};

projectsOutput.addEventListener('click', (event) => {
  if (event.target.closest('.projects-retry')) {
    projectsOutput.tabIndex = -1;
    projectsOutput.focus({ preventScroll: true });
    loadProjects();
  }
});

loadProjects();
