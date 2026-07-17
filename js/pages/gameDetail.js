// FPSLab — Game Detail Page

import { icon } from '../utils/helpers.js';
import { renderFooter } from '../components/footer.js';
import { getGameBySlug } from '../data/games.js';
import { refreshScrollAnimations } from '../utils/animations.js';

export function renderGameDetail(params) {
  const game = getGameBySlug(params.slug);
  
  if (!game) {
    return `
      <div class="game-detail-page page-enter">
        <div class="container" style="text-align:center; padding: var(--space-20) 0;">
          <h2>Игра не найдена</h2>
          <p style="margin: var(--space-4) 0 var(--space-8)">Возможно, страница была удалена или ссылка неверна</p>
          <a href="#/library" class="btn btn-primary">${icon('arrow-left')} К библиотеке</a>
        </div>
        ${renderFooter()}
      </div>
    `;
  }
  
  const techs = [
    { name: 'DLSS', supported: game.dlss },
    { name: 'FSR', supported: game.fsr },
    { name: 'XeSS', supported: game.xess },
    { name: 'Ray Tracing', supported: game.rt },
    { name: 'Frame Generation', supported: game.fg },
  ];
  
  return `
    <div class="game-detail-page page-enter">
      <div class="container">
        <!-- Back -->
        <div style="margin-bottom: var(--space-6)">
          <a href="#/library" class="btn btn-ghost btn-sm">${icon('arrow-left')} Библиотека</a>
        </div>
        
        <!-- Hero -->
        <div class="game-hero animate-on-scroll" style="${game.coverImage ? `background-image: url('${game.coverImage}'); background-size: cover; background-position: center;` : `background: ${game.coverGradient}`}">
          <div class="game-hero-overlay"></div>
          <div class="game-hero-content">
            <h1 class="game-detail-title">${game.title}</h1>
            <div class="game-detail-meta">
              <span class="game-meta-chip">${game.genre}</span>
              <span class="game-meta-chip">${game.year}</span>
              <span class="game-meta-chip">${game.engine}</span>
            </div>
          </div>
        </div>

        <!-- Info Grid -->
        <div class="game-info-grid">
          <div>
            <!-- Description -->
            <div class="animate-on-scroll" style="margin-bottom: var(--space-8)">
              <h2 style="margin-bottom: var(--space-4)">Об игре</h2>
              <p class="game-description">${game.description}</p>
            </div>

            <!-- Requirements -->
            <div class="animate-on-scroll">
              <h2 style="margin-bottom: var(--space-6)">Системные требования</h2>
              <div class="requirements-grid">
                <div class="requirements-card">
                  <h3>${icon('info')} Минимальные</h3>
                  <div class="requirement-row">
                    <span class="requirement-label">Процессор</span>
                    <span class="requirement-value">${game.minReqs.cpu}</span>
                  </div>
                  <div class="requirement-row">
                    <span class="requirement-label">Видеокарта</span>
                    <span class="requirement-value">${game.minReqs.gpu}</span>
                  </div>
                  <div class="requirement-row">
                    <span class="requirement-label">Оперативная память</span>
                    <span class="requirement-value">${game.minReqs.ram}</span>
                  </div>
                  <div class="requirement-row">
                    <span class="requirement-label">Место на диске</span>
                    <span class="requirement-value">${game.minReqs.storage}</span>
                  </div>
                  <div class="requirement-row">
                    <span class="requirement-label">ОС</span>
                    <span class="requirement-value">${game.minReqs.os}</span>
                  </div>
                </div>
                
                <div class="requirements-card" style="border-color: rgba(61,244,164,0.15);">
                  <h3>${icon('check-circle')} Рекомендуемые</h3>
                  <div class="requirement-row">
                    <span class="requirement-label">Процессор</span>
                    <span class="requirement-value">${game.recReqs.cpu}</span>
                  </div>
                  <div class="requirement-row">
                    <span class="requirement-label">Видеокарта</span>
                    <span class="requirement-value">${game.recReqs.gpu}</span>
                  </div>
                  <div class="requirement-row">
                    <span class="requirement-label">Оперативная память</span>
                    <span class="requirement-value">${game.recReqs.ram}</span>
                  </div>
                  <div class="requirement-row">
                    <span class="requirement-label">Место на диске</span>
                    <span class="requirement-value">${game.recReqs.storage}</span>
                  </div>
                  <div class="requirement-row">
                    <span class="requirement-label">ОС</span>
                    <span class="requirement-value">${game.recReqs.os}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="game-sidebar animate-on-scroll">
            <h3>Информация</h3>
            <div class="sidebar-row">
              <span class="sidebar-label">Жанр</span>
              <span class="sidebar-value">${game.genre}</span>
            </div>
            <div class="sidebar-row">
              <span class="sidebar-label">Год выхода</span>
              <span class="sidebar-value">${game.year}</span>
            </div>
            <div class="sidebar-row">
              <span class="sidebar-label">Движок</span>
              <span class="sidebar-value">${game.engine}</span>
            </div>
            
            <div style="margin-top: var(--space-6)">
              <h3 style="margin-bottom: var(--space-4)">Технологии</h3>
              ${techs.map(t => `
                <div class="sidebar-row">
                  <span class="sidebar-label">${t.name}</span>
                  <span class="sidebar-value" style="color: ${t.supported ? 'var(--accent)' : 'var(--text-tertiary)'}">
                    ${t.supported ? '✓ Да' : '✗ Нет'}
                  </span>
                </div>
              `).join('')}
            </div>
            
            <div style="margin-top: var(--space-6)">
              <a href="#/calculator" class="btn btn-primary" style="width:100%">
                ${icon('performance')} Рассчитать FPS
              </a>
            </div>
          </div>
        </div>

        <!-- Tech Support -->
        <div class="tech-support animate-on-scroll">
          <h2>Поддержка технологий</h2>
          <div class="tech-support-grid">
            ${techs.map(t => `
              <div class="tech-support-card ${t.supported ? 'supported' : ''}">
                <h4>${t.name}</h4>
                <div class="tech-status ${t.supported ? 'yes' : 'no'}">
                  ${t.supported ? icon('check-circle') : icon('close')}
                  ${t.supported ? 'Поддерживается' : 'Не поддерживается'}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- CTA -->
        <div class="game-cta animate-on-scroll">
          <h2>Хотите узнать FPS в ${game.title}?</h2>
          <p>Введите характеристики вашего ПК и получите детальный прогноз производительности с готовыми пресетами настроек</p>
          <a href="#/calculator" class="btn btn-primary btn-lg">
            ${icon('performance')} Рассчитать FPS
          </a>
        </div>
      </div>
      ${renderFooter()}
    </div>
  `;
}

export function initGameDetail() {
  refreshScrollAnimations();
}
