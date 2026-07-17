// FPSLab — Results Page

import { icon, animateValue } from '../utils/helpers.js';
import { renderFooter } from '../components/footer.js';
import { initTabs } from '../components/tabs.js';
import { animateDonut, getUtilColor } from '../components/charts.js';
import { copyPresetToClipboard } from '../components/copy.js';
import { generateResults, getFpsRating } from '../data/results.js';
import { getGameBySlug } from '../data/games.js';
import { settingsTemplate, getPresetSettings } from '../data/presets.js';
import { refreshScrollAnimations } from '../utils/animations.js';

function renderSettingsTable(presetKey, game) {
  const settings = getPresetSettings(presetKey, game);
  
  let rows = '';
  settingsTemplate.forEach(s => {
    const value = settings[s.name];
    let valueClass = '';
    if (value === 'Off' || value === 'N/A') valueClass = 'off';
    else if (value === 'On' || value === 'Ultra' || value === 'High') valueClass = 'accent';
    
    rows += `
      <div class="preset-setting-row">
        <span class="setting-name">${s.name}</span>
        <span class="setting-value ${valueClass}">${value}</span>
      </div>
    `;
  });
  
  return { html: rows, settings };
}

export function renderResults() {
  const configStr = sessionStorage.getItem('fpslab-config');
  if (!configStr) {
    return `
      <div class="results-page page-enter">
        <div class="container">
          <div style="text-align:center; padding: var(--space-20) 0;">
            <h2>Нет данных для отображения</h2>
            <p style="margin: var(--space-4) 0 var(--space-8)">Сначала выполните расчёт в калькуляторе</p>
            <a href="#/calculator" class="btn btn-primary btn-lg">${icon('performance')} Перейти в калькулятор</a>
          </div>
        </div>
        ${renderFooter()}
      </div>
    `;
  }
  
  const config = JSON.parse(configStr);
  const game = getGameBySlug(config.gameId);
  if (!game) {
    window.location.hash = '/calculator';
    return '';
  }
  
  config.game = game;
  const result = generateResults(config);
  
  // Store for later use
  window.__fpsResult = result;
  
  const fpsEntries = [
    { key: 'ultra', label: 'Ultra', fps: result.fps.ultra },
    { key: 'high', label: 'High', fps: result.fps.high },
    { key: 'medium', label: 'Medium', fps: result.fps.medium },
    { key: 'low', label: 'Low', fps: result.fps.low },
  ];
  
  const perfSettings = renderSettingsTable('performance', game);
  const balSettings = renderSettingsTable('balanced', game);
  const qualSettings = renderSettingsTable('quality', game);
  
  return `
    <div class="results-page page-enter">
      <div class="container">
        <!-- Header -->
        <div class="results-header animate-on-scroll">
          <h1>Результаты <span class="text-accent">анализа</span></h1>
          <div class="results-game-info">
            ${icon('game')}
            <span>${game.title}</span>
            <span>•</span>
            <span>${result.resolution}</span>
          </div>
        </div>

        <!-- FPS Overview -->
        <div class="fps-overview animate-on-scroll">
          <h2 style="margin-bottom: var(--space-6)">Прогноз FPS</h2>
          <div class="fps-grid">
            ${fpsEntries.map(e => {
              const rating = getFpsRating(e.fps);
              return `
                <div class="fps-card ${e.key}">
                  <div class="fps-preset-name">${e.label}</div>
                  <div class="fps-value" data-fps="${e.fps}">0</div>
                  <div class="fps-unit">FPS</div>
                  <div class="fps-rating ${rating.class}">${rating.label}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Hardware Utilization -->
        <div class="hardware-section animate-on-scroll">
          <h2 style="margin-bottom: var(--space-6)">Загрузка оборудования</h2>
          <div class="hardware-grid">
            <div class="hardware-card">
              <div class="hardware-label">${icon('gpu')} GPU</div>
              <div class="hardware-chart">
                <canvas id="chart-gpu"></canvas>
                <div class="hardware-chart-value">${result.hardware.gpuUtil}%</div>
              </div>
              <div class="hardware-detail">${result.gpuName}</div>
            </div>
            <div class="hardware-card">
              <div class="hardware-label">${icon('cpu')} CPU</div>
              <div class="hardware-chart">
                <canvas id="chart-cpu"></canvas>
                <div class="hardware-chart-value">${result.hardware.cpuUtil}%</div>
              </div>
              <div class="hardware-detail">${result.cpuName}</div>
            </div>
            <div class="hardware-card">
              <div class="hardware-label">${icon('ram')} RAM</div>
              <div class="hardware-chart">
                <canvas id="chart-ram"></canvas>
                <div class="hardware-chart-value">${result.hardware.ramUsed} GB</div>
              </div>
              <div class="hardware-detail">${result.hardware.ramUsed} / ${result.hardware.ramTotal} GB</div>
            </div>
            <div class="hardware-card">
              <div class="hardware-label">${icon('gpu')} VRAM</div>
              <div class="hardware-chart">
                <canvas id="chart-vram"></canvas>
                <div class="hardware-chart-value">${result.hardware.vramUsed} GB</div>
              </div>
              <div class="hardware-detail">${result.hardware.vramUsed} / ${result.hardware.vramTotal} GB</div>
            </div>
          </div>
        </div>

        <!-- Presets Section -->
        <div class="presets-section animate-on-scroll" id="presets-container">
          <h2 style="margin-bottom: var(--space-6)">Пресеты настроек графики</h2>
          
          <div class="presets-tabs">
            <div class="tabs">
              <button class="tab active" data-tab="performance">
                ${icon('performance')} Производительность
              </button>
              <button class="tab" data-tab="balanced">
                ${icon('balance')} Баланс
              </button>
              <button class="tab" data-tab="quality">
                ${icon('quality')} Качество
              </button>
            </div>
          </div>

          <!-- Performance -->
          <div class="tab-content active" data-tab-content="performance">
            <div class="preset-content">
              <div class="preset-header">
                <div class="preset-header-left">
                  <div class="icon-box icon-box-lg">${icon('performance')}</div>
                  <div>
                    <div class="preset-title">Производительность</div>
                    <div class="preset-subtitle">Максимально возможный FPS</div>
                  </div>
                </div>
                <div class="preset-fps">
                  <div class="preset-fps-value">${result.presetFps.performance} FPS</div>
                  <div class="preset-fps-label">ожидаемый результат</div>
                </div>
              </div>
              <div class="preset-settings-header">
                <span>Параметр</span>
                <span>Значение</span>
              </div>
              ${perfSettings.html}
              <div class="preset-footer">
                <span class="setting-count">${settingsTemplate.length} параметров</span>
                <button class="btn btn-secondary btn-sm" onclick="window.copyPreset('performance')">
                  ${icon('copy')} Копировать
                </button>
              </div>
            </div>
          </div>

          <!-- Balanced -->
          <div class="tab-content" data-tab-content="balanced">
            <div class="preset-content">
              <div class="preset-header">
                <div class="preset-header-left">
                  <div class="icon-box icon-box-lg" style="background: rgba(59,130,246,0.12); color: #3B82F6;">${icon('balance')}</div>
                  <div>
                    <div class="preset-title">Баланс</div>
                    <div class="preset-subtitle">Лучшее соотношение качества и FPS</div>
                  </div>
                </div>
                <div class="preset-fps">
                  <div class="preset-fps-value" style="color: #3B82F6;">${result.presetFps.balanced} FPS</div>
                  <div class="preset-fps-label">ожидаемый результат</div>
                </div>
              </div>
              <div class="preset-settings-header">
                <span>Параметр</span>
                <span>Значение</span>
              </div>
              ${balSettings.html}
              <div class="preset-footer">
                <span class="setting-count">${settingsTemplate.length} параметров</span>
                <button class="btn btn-secondary btn-sm" onclick="window.copyPreset('balanced')">
                  ${icon('copy')} Копировать
                </button>
              </div>
            </div>
          </div>

          <!-- Quality -->
          <div class="tab-content" data-tab-content="quality">
            <div class="preset-content">
              <div class="preset-header">
                <div class="preset-header-left">
                  <div class="icon-box icon-box-lg" style="background: rgba(245,158,11,0.12); color: #F59E0B;">${icon('quality')}</div>
                  <div>
                    <div class="preset-title">Качество</div>
                    <div class="preset-subtitle">Максимальная детализация картинки</div>
                  </div>
                </div>
                <div class="preset-fps">
                  <div class="preset-fps-value" style="color: #F59E0B;">${result.presetFps.quality} FPS</div>
                  <div class="preset-fps-label">ожидаемый результат</div>
                </div>
              </div>
              <div class="preset-settings-header">
                <span>Параметр</span>
                <span>Значение</span>
              </div>
              ${qualSettings.html}
              <div class="preset-footer">
                <span class="setting-count">${settingsTemplate.length} параметров</span>
                <button class="btn btn-secondary btn-sm" onclick="window.copyPreset('quality')">
                  ${icon('copy')} Копировать
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="results-actions animate-on-scroll">
          <a href="#/calculator" class="btn btn-secondary btn-lg">
            ${icon('arrow-left')} Новый расчёт
          </a>
          <a href="#/library/${game.id}" class="btn btn-ghost btn-lg">
            ${icon('game')} О игре
          </a>
        </div>
      </div>
      ${renderFooter()}
    </div>
  `;
}

export function initResults() {
  const result = window.__fpsResult;
  if (!result) return;
  
  // Init tabs
  initTabs('#presets-container');
  
  // Animate FPS counters
  document.querySelectorAll('.fps-value[data-fps]').forEach(el => {
    const target = parseInt(el.dataset.fps);
    setTimeout(() => animateValue(el, 0, target, 1000), 300);
  });
  
  // Draw donut charts
  setTimeout(() => {
    const hw = result.hardware;
    
    const gpuCanvas = document.getElementById('chart-gpu');
    const cpuCanvas = document.getElementById('chart-cpu');
    const ramCanvas = document.getElementById('chart-ram');
    const vramCanvas = document.getElementById('chart-vram');
    
    const ramPercent = Math.round((hw.ramUsed / hw.ramTotal) * 100);
    const vramPercent = Math.round((hw.vramUsed / hw.vramTotal) * 100);
    
    if (gpuCanvas) animateDonut(gpuCanvas, hw.gpuUtil, getUtilColor(hw.gpuUtil));
    if (cpuCanvas) animateDonut(cpuCanvas, hw.cpuUtil, getUtilColor(hw.cpuUtil));
    if (ramCanvas) animateDonut(ramCanvas, ramPercent, getUtilColor(ramPercent));
    if (vramCanvas) animateDonut(vramCanvas, vramPercent, getUtilColor(vramPercent));
  }, 400);
  
  // Copy preset handler
  window.copyPreset = (presetKey) => {
    const game = result.game;
    const settings = getPresetSettings(presetKey, game);
    const names = { performance: 'Производительность', balanced: 'Баланс', quality: 'Качество' };
    copyPresetToClipboard(`${names[presetKey]} — ${game.title}`, settings);
  };
  
  refreshScrollAnimations();
}
