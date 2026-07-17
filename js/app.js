// FPSLab — App Entry Point

import { Router } from './router.js';
import { renderNavbar, updateActiveLink, initNavbar } from './components/navbar.js';
import { initScrollAnimations } from './utils/animations.js';

import { renderHome, initHome } from './pages/home.js';
import { renderCalculator, initCalculator } from './pages/calculator.js';
import { renderResults, initResults } from './pages/results.js';
import { renderLibrary, initLibrary } from './pages/library.js';
import { renderGameDetail, initGameDetail } from './pages/gameDetail.js';
import { renderLogin, initLogin } from './pages/login.js';
import { renderRegister, initRegister } from './pages/register.js';
import { renderProfile, initProfile } from './pages/profile.js';

const app = document.getElementById('app');
const router = new Router();

function renderPage(html, initFn) {
  const pageContent = document.getElementById('page-content');
  if (pageContent) {
    pageContent.innerHTML = html;
  }
  // Init page-specific logic
  if (initFn) {
    requestAnimationFrame(() => {
      initFn();
      initScrollAnimations();
    });
  }
}

// Setup routes
router
  .addRoute('/', () => {
    renderPage(renderHome(), initHome);
  })
  .addRoute('/calculator', () => {
    renderPage(renderCalculator(), initCalculator);
  })
  .addRoute('/results', () => {
    renderPage(renderResults(), initResults);
  })
  .addRoute('/library', () => {
    renderPage(renderLibrary(), initLibrary);
  })
  .addRoute('/library/:slug', (params) => {
    renderPage(renderGameDetail(params), initGameDetail);
  })
  .addRoute('/login', () => {
    renderPage(renderLogin(), initLogin);
  })
  .addRoute('/register', () => {
    renderPage(renderRegister(), initRegister);
  })
  .addRoute('/profile', () => {
    renderPage(renderProfile(), initProfile);
  });

// On navigation, update active link and navbar state
router.onNavigate = (route) => {
  updateActiveLink(route);
  window.updateNavbar?.();
  // Close mobile nav on navigation
  window.closeMobileNav?.();
};

// Initial render: navbar shell
app.innerHTML = `
  ${renderNavbar()}
  <div id="page-content"></div>
`;

// Initialize navbar
initNavbar();

// Start router
router.start();
