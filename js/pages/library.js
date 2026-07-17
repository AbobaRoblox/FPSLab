// FPSLab — Library Page

import { icon } from '../utils/helpers.js';
import { renderFooter } from '../components/footer.js';
import { games, getGenres } from '../data/games.js';
import { debounce } from '../utils/helpers.js';
import { refreshScrollAnimations } from '../utils/animations.js';

function renderGameCard(game) {
  const techs = [];
  if (game.dlss) techs.push('<span class="tech-badge">DLSS</span>');
  if (game.fsr) techs.push('<span class="tech-badge">FSR</span>');
  if (game.xess) techs.push('<span class="tech-badge">XeSS</span>');
  if (game.rt) techs.push('<span class="tech-badge rt">RT</span>');
  if (game.fg) techs.push('<span class="tech-badge fg">FG</span>');
  
  const coverStyle = game.coverImage 
    ? `background-image: url('${game.coverImage}'); background-size: cover; background-position: center;`
    : `background: ${game.coverGradient || 'linear-gradient(135deg, #111 0%, #333 100%)'};`;

  return `
    <div class="game-card" onclick="window.location.hash='/library/${game.id}'">
      <div class="game-card-cover">
        <div class="game-card-cover-bg" style="${coverStyle}">
          ${game.coverImage ? '' : game.title.substring(0, 2).toUpperCase()}
        </div>
        <span class="game-card-year">${game.year}</span>
      </div>
      <div class="game-card-body">
        <div class="game-card-title">${game.title}</div>
        <div class="game-card-meta">
          <span>${game.genre}</span>
          <span>•</span>
          <span>${game.engine}</span>
        </div>
        <div class="game-card-techs">
          ${techs.join('')}
        </div>
      </div>
    </div>
  `;
}

export function renderLibrary() {
  const genres = getGenres();
  
  return `
    <div class="library-page page-enter">
      <div class="container">
        <div class="library-header animate-on-scroll">
          <h1>Библиотека <span class="text-accent">игр</span></h1>
          <p class="text-secondary text-lg">Каталог поддерживаемых игр с информацией о системных требованиях и технологиях</p>
        </div>
        
        <div class="library-toolbar animate-on-scroll">
          <div class="library-search">
            ${icon('search')}
            <input type="text" id="game-search" placeholder="Поиск по названию..." />
          </div>
          <div class="library-filters" id="genre-filters">
            <button class="filter-btn active" data-genre="all">Все</button>
            ${genres.map(g => `<button class="filter-btn" data-genre="${g}">${g}</button>`).join('')}
          </div>
        </div>
        
        <div class="library-count" id="game-count">${games.length} игр</div>
        
        <div class="games-grid" id="games-grid">
          ${games.map(renderGameCard).join('')}
        </div>
      </div>
      ${renderFooter()}
    </div>
  `;
}

export function initLibrary() {
  const searchInput = document.getElementById('game-search');
  const grid = document.getElementById('games-grid');
  const countEl = document.getElementById('game-count');
  
  let currentGenre = 'all';
  let searchQuery = '';
  
  function filterGames() {
    const filtered = games.filter(g => {
      const matchGenre = currentGenre === 'all' || g.genre === currentGenre;
      const matchSearch = !searchQuery || g.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchGenre && matchSearch;
    });
    
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="no-results" style="grid-column: 1 / -1;">
          ${icon('search')}
          <h3>Ничего не найдено</h3>
          <p>Попробуйте изменить фильтры или поисковый запрос</p>
        </div>
      `;
    } else {
      grid.innerHTML = filtered.map(renderGameCard).join('');
    }
    
    countEl.textContent = `${filtered.length} ${getGamesWord(filtered.length)}`;
  }
  
  function getGamesWord(n) {
    if (n % 10 === 1 && n % 100 !== 11) return 'игра';
    if ([2,3,4].includes(n % 10) && ![12,13,14].includes(n % 100)) return 'игры';
    return 'игр';
  }
  
  // Search
  if (searchInput) {
    searchInput.addEventListener('input', debounce((e) => {
      searchQuery = e.target.value;
      filterGames();
    }, 200));
  }
  
  // Genre filters
  document.querySelectorAll('.filter-btn[data-genre]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentGenre = btn.dataset.genre;
      filterGames();
    });
  });
  
  refreshScrollAnimations();
}
