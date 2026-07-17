// FPSLab — Home Page

import { icon } from '../utils/helpers.js';
import { renderFooter } from '../components/footer.js';
import { initAccordions } from '../components/accordion.js';
import { refreshScrollAnimations } from '../utils/animations.js';

export function renderHome() {
  return `
    <div class="home-page page-enter">
      <!-- Hero -->
      <section class="hero">
        <div class="hero-badge">
          <span class="dot"></span>
          Бесплатный сервис для геймеров
        </div>
        
        <h1 class="hero-title">
          Узнайте FPS<br>
          <span class="highlight">до покупки игры</span>
        </h1>
        
        <p class="hero-description">
          FPSLab анализирует характеристики вашего ПК и показывает реальную производительность в играх. 
          Получите готовые пресеты графических настроек за секунды.
        </p>
        
        <div class="hero-actions">
          <a href="#/calculator" class="btn btn-primary btn-lg">
            ${icon('performance')}
            Рассчитать FPS
          </a>
          <a href="#/library" class="btn btn-secondary btn-lg">
            ${icon('game')}
            Библиотека игр
          </a>
        </div>
        
        <div class="hero-stats">
          <div class="hero-stat">
            <div class="hero-stat-value">30+</div>
            <div class="hero-stat-label">Игр в каталоге</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-value">34</div>
            <div class="hero-stat-label">Параметра графики</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-value">3</div>
            <div class="hero-stat-label">Готовых пресета</div>
          </div>
        </div>
      </section>

      <!-- Features -->
      <section class="section">
        <div class="container">
          <div class="section-header animate-on-scroll">
            <h2>Почему FPSLab?</h2>
            <p>Не просто прогноз FPS — а полноценный инструмент для оптимизации вашего игрового опыта</p>
          </div>
          
          <div class="features-grid stagger-children">
            <div class="feature-card">
              <div class="feature-icon">
                ${icon('settings')}
              </div>
              <h3>Готовые пресеты</h3>
              <p>Получите три детальных пресета с 34 параметрами графики. Просто откройте настройки игры и выставьте всё один в один.</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">
                ${icon('performance')}
              </div>
              <h3>Точный прогноз FPS</h3>
              <p>Узнайте примерный FPS для каждого пресета графики — Ultra, High, Medium, Low — до запуска игры.</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">
                ${icon('pc')}
              </div>
              <h3>Анализ железа</h3>
              <p>Загрузка CPU, GPU, RAM и видеопамяти. Понимайте, какой компонент является узким местом вашей системы.</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">
                ${icon('game')}
              </div>
              <h3>30+ популярных игр</h3>
              <p>От Cyberpunk 2077 и Alan Wake 2 до Counter-Strike 2 и Elden Ring. Каталог постоянно пополняется.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Technologies -->
      <section class="section-sm" style="background: var(--bg-secondary); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);">
        <div class="container">
          <div class="section-header animate-on-scroll">
            <h2>Поддерживаемые технологии</h2>
            <p>Мы учитываем все современные технологии улучшения графики и производительности</p>
          </div>
          
          <div class="tech-grid stagger-children">
            <div class="tech-card">
              <div class="tech-icon" style="color: #10B981; background: rgba(16,185,129,0.1);">
                DLSS
              </div>
              <h4>NVIDIA DLSS</h4>
              <p>Масштабирование с ИИ от NVIDIA</p>
            </div>
            
            <div class="tech-card">
              <div class="tech-icon" style="color: #EF4444; background: rgba(239,68,68,0.1);">
                FSR
              </div>
              <h4>AMD FSR</h4>
              <p>Пространственное масштабирование AMD</p>
            </div>
            
            <div class="tech-card">
              <div class="tech-icon" style="color: #3B82F6; background: rgba(59,130,246,0.1);">
                XeSS
              </div>
              <h4>Intel XeSS</h4>
              <p>ИИ-масштабирование от Intel</p>
            </div>
            
            <div class="tech-card">
              <div class="tech-icon" style="color: #8B5CF6; background: rgba(139,92,246,0.1);">
                FG
              </div>
              <h4>Frame Generation</h4>
              <p>Генерация промежуточных кадров</p>
            </div>
            
            <div class="tech-card">
              <div class="tech-icon" style="color: #F59E0B; background: rgba(245,158,11,0.1);">
                RT
              </div>
              <h4>Ray Tracing</h4>
              <p>Трассировка лучей в реальном времени</p>
            </div>
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section class="section">
        <div class="container">
          <div class="section-header animate-on-scroll">
            <h2>Частые вопросы</h2>
            <p>Ответы на популярные вопросы о работе сервиса</p>
          </div>
          
          <div class="faq-grid animate-on-scroll">
            <div class="accordion">
              <div class="accordion-item">
                <button class="accordion-trigger">
                  Насколько точны прогнозы FPS?
                  ${icon('chevron-down')}
                </button>
                <div class="accordion-content">
                  <div class="accordion-body">
                    Наши прогнозы основаны на реальных тестах и бенчмарках. Точность составляет примерно 85–90% для большинства конфигураций. Реальный FPS может отличаться в зависимости от конкретной сцены, драйверов и фоновых процессов.
                  </div>
                </div>
              </div>
              
              <div class="accordion-item">
                <button class="accordion-trigger">
                  Как работают пресеты настроек?
                  ${icon('chevron-down')}
                </button>
                <div class="accordion-content">
                  <div class="accordion-body">
                    Мы генерируем три пресета: Производительность, Баланс и Качество. Каждый содержит 34 конкретных параметра графики с точными значениями, которые вы можете скопировать и применить в настройках игры.
                  </div>
                </div>
              </div>
              
              <div class="accordion-item">
                <button class="accordion-trigger">
                  Сервис бесплатный?
                  ${icon('chevron-down')}
                </button>
                <div class="accordion-content">
                  <div class="accordion-body">
                    Да, FPSLab полностью бесплатен. Вы можете рассчитывать FPS, просматривать пресеты и пользоваться библиотекой игр без ограничений. Регистрация нужна только для сохранения конфигураций и истории.
                  </div>
                </div>
              </div>
              
              <div class="accordion-item">
                <button class="accordion-trigger">
                  Какие игры поддерживаются?
                  ${icon('chevron-down')}
                </button>
                <div class="accordion-content">
                  <div class="accordion-body">
                    В каталоге более 30 популярных игр — от AAA-блокбастеров до киберспортивных тайтлов. Мы регулярно добавляем новые игры после их релиза и сбора данных о производительности.
                  </div>
                </div>
              </div>
              
              <div class="accordion-item">
                <button class="accordion-trigger">
                  Нужно ли устанавливать что-то?
                  ${icon('chevron-down')}
                </button>
                <div class="accordion-content">
                  <div class="accordion-body">
                    Нет, FPSLab работает полностью в браузере. Никаких загрузок, установок или регистрации для базового использования. Просто выберите компоненты вашего ПК и игру.
                  </div>
                </div>
              </div>
              
              <div class="accordion-item">
                <button class="accordion-trigger">
                  Учитывается ли разгон?
                  ${icon('chevron-down')}
                </button>
                <div class="accordion-content">
                  <div class="accordion-body">
                    На данный момент расчёт основан на стоковых частотах компонентов. Разгон процессора или видеокарты может дать прибавку 5–15% к реальному FPS по сравнению с нашим прогнозом.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      ${renderFooter()}
    </div>
  `;
}

export function initHome() {
  initAccordions();
  refreshScrollAnimations();
}
