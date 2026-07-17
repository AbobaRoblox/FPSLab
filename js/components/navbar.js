// FPSLab — Navbar Component

import { icon } from '../utils/helpers.js';

export function renderNavbar() {
  const isAuth = sessionStorage.getItem('fpslab-auth') === 'true';
  const user = JSON.parse(sessionStorage.getItem('fpslab-user') || '{}');
  const initials = (user.name || 'U').charAt(0).toUpperCase();

  // Speedometer Logo SVG Markup
  const logoSvg = `
    <svg width="32" height="32" viewBox="0 0 32 32">
      <defs>
        <linearGradient id="logo-grad-nav" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#3DF4A4"/>
          <stop offset="100%" stop-color="#10B981"/>
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="#111113" stroke="rgba(255,255,255,0.06)" stroke-width="1.5"/>
      <path d="M8 21a9 9 0 1 1 16 0" fill="none" stroke="url(#logo-grad-nav)" stroke-width="3" stroke-linecap="round" stroke-dasharray="24 8"/>
      <circle cx="16" cy="16" r="2.5" fill="#fafafa"/>
      <path d="M16 16l6-6" stroke="#3DF4A4" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M5 25h4M23 25h4" stroke="rgba(255,255,255,0.2)" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `;

  const authSection = isAuth 
    ? `
      <div class="user-profile-dropdown">
        <button class="navbar-user-bar" id="user-bar-trigger" type="button">
          <div class="user-avatar-mini">${initials}</div>
          <span class="user-name-mini">${user.name || 'Профиль'}</span>
          <svg class="select-chevron" style="width:14px; height:14px; color:var(--text-tertiary);"><use href="assets/icons.svg#icon-chevron-down"></use></svg>
        </button>
        <div class="user-dropdown-menu" id="user-dropdown-menu">
          <a href="#/profile" onclick="window.switchProfileSection('pcs')">${icon('pc')} Мои ПК</a>
          <a href="#/profile" onclick="window.switchProfileSection('history')">${icon('history')} История</a>
          <a href="#/profile" onclick="window.switchProfileSection('favorites')">${icon('heart')} Избранное</a>
          <a href="#/profile" onclick="window.switchProfileSection('settings')">${icon('settings')} Настройки</a>
          <div class="divider" style="height:1px; background:var(--border); margin:4px 0;"></div>
          <a href="javascript:void(0)" onclick="window.handleLogout()" style="color: var(--danger);">${icon('logout')} Выйти</a>
        </div>
      </div>
    `
    : `
      <a href="#/login" class="btn btn-ghost btn-sm" data-route="/login">
        ${icon('user')}
        <span class="nav-auth-text">Войти</span>
      </a>
    `;

  const mobileAuthLink = isAuth
    ? `<a href="#/profile" class="navbar-link" onclick="window.closeMobileNav()">Профиль</a>`
    : `<a href="#/login" class="navbar-link" onclick="window.closeMobileNav()">Войти</a>`;

  return `
    <nav class="navbar" id="navbar">
      <div class="navbar-inner">
        <a href="#/" class="navbar-logo">
          ${logoSvg}
          <span>FPSLab</span>
        </a>
        
        <div class="navbar-nav" id="navbar-nav">
          <a href="#/" class="navbar-link" data-route="/">Главная</a>
          <a href="#/calculator" class="navbar-link" data-route="/calculator">Калькулятор</a>
          <a href="#/library" class="navbar-link" data-route="/library">Библиотека</a>
        </div>
        
        <div class="navbar-actions">
          ${authSection}
          <div class="navbar-hamburger" id="hamburger" onclick="window.toggleMobileNav()">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </nav>
    
    <div class="mobile-nav" id="mobile-nav">
      <a href="#/" class="navbar-link" onclick="window.closeMobileNav()">Главная</a>
      <a href="#/calculator" class="navbar-link" onclick="window.closeMobileNav()">Калькулятор</a>
      <a href="#/library" class="navbar-link" onclick="window.closeMobileNav()">Библиотека</a>
      ${mobileAuthLink}
    </div>
  `;
}

export function updateActiveLink(route) {
  document.querySelectorAll('.navbar-link').forEach(link => {
    const linkRoute = link.getAttribute('data-route');
    if (linkRoute === route || (linkRoute === '/library' && route.startsWith('/library'))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

export function updateNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileNav = document.getElementById('mobile-nav');
  if (navbar) {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = renderNavbar();
    
    const newNavbar = tempDiv.querySelector('.navbar');
    const newMobileNav = tempDiv.querySelector('.mobile-nav');
    
    navbar.replaceWith(newNavbar);
    mobileNav.replaceWith(newMobileNav);
    
    initNavbar();
  }
}

export function initNavbar() {
  // Mobile nav toggles
  window.toggleMobileNav = () => {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    if (hamburger && mobileNav) {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    }
  };
  
  window.closeMobileNav = () => {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    if (hamburger) hamburger.classList.remove('open');
    if (mobileNav) mobileNav.classList.remove('open');
  };

  // Profile bar dropdown toggles
  const userBarTrigger = document.getElementById('user-bar-trigger');
  const userDropdownMenu = document.getElementById('user-dropdown-menu');
  if (userBarTrigger && userDropdownMenu) {
    userBarTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      userDropdownMenu.classList.toggle('open');
    });
    document.addEventListener('click', () => {
      userDropdownMenu.classList.remove('open');
    });
  }

  // Define switchProfileSection global routing helper
  window.switchProfileSection = (section) => {
    if (window.location.hash !== '#/profile') {
      window.location.hash = '#/profile';
      setTimeout(() => {
        const btn = document.querySelector(`.profile-nav-item[data-section="${section}"]`);
        if (btn) btn.click();
      }, 150);
    } else {
      const btn = document.querySelector(`.profile-nav-item[data-section="${section}"]`);
      if (btn) btn.click();
    }
    // Close mobile nav drawer
    window.closeMobileNav?.();
  };
}

// Bind to window for global access
window.updateNavbar = updateNavbar;
