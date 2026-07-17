// FPSLab — Footer Component

import { icon } from '../utils/helpers.js';

export function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="#/" class="navbar-logo">
              <svg width="28" height="28" viewBox="0 0 32 32">
                <defs>
                  <linearGradient id="footer-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#3DF4A4"/>
                    <stop offset="100%" stop-color="#10B981"/>
                  </linearGradient>
                </defs>
                <rect width="32" height="32" rx="8" fill="#111113" stroke="rgba(255,255,255,0.06)" stroke-width="1.5"/>
                <path d="M8 21a9 9 0 1 1 16 0" fill="none" stroke="url(#footer-logo-grad)" stroke-width="3" stroke-linecap="round" stroke-dasharray="24 8"/>
                <circle cx="16" cy="16" r="2.5" fill="#fafafa"/>
                <path d="M16 16l6-6" stroke="#3DF4A4" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M5 25h4M23 25h4" stroke="rgba(255,255,255,0.2)" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
              <span>FPSLab</span>
            </a>
            <p>Узнайте реальную производительность вашего ПК в играх. Получите готовые пресеты графических настроек.</p>
          </div>
          
          <div class="footer-column">
            <h4>Навигация</h4>
            <a href="#/">Главная</a>
            <a href="#/calculator">Калькулятор</a>
            <a href="#/library">Библиотека игр</a>
            <a href="#/profile">Профиль</a>
          </div>
          
          <div class="footer-column">
            <h4>Технологии</h4>
            <a href="#">NVIDIA DLSS</a>
            <a href="#">AMD FSR</a>
            <a href="#">Intel XeSS</a>
            <a href="#">Ray Tracing</a>
            <a href="#">Frame Generation</a>
          </div>
          
          <div class="footer-column">
            <h4>Поддержка</h4>
            <a href="#">FAQ</a>
            <a href="#">Обратная связь</a>
            <a href="#">Политика конфиденциальности</a>
            <a href="#">Условия использования</a>
          </div>
        </div>
        
        <div class="footer-bottom">
          <span>© 2024 FPSLab. Все права защищены.</span>
          <div class="footer-social">
            <a href="#" aria-label="Telegram">${icon('telegram')}</a>
            <a href="#" aria-label="Discord">${icon('discord')}</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
