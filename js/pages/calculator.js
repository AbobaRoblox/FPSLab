// FPSLab — Calculator Page

import { icon } from '../utils/helpers.js';
import { renderFooter } from '../components/footer.js';
import { createDropdown, initDropdowns, getSelectedValue } from '../components/dropdown.js';
import { showToast } from '../components/toast.js';
import { cpus, gpus, ramOptions, ramTypes, storageOptions, resolutions, refreshRates, operatingSystems, directXVersions } from '../data/hardware.js';
import { games } from '../data/games.js';
import { generateResults } from '../data/results.js';
import { refreshScrollAnimations } from '../utils/animations.js';

export function renderCalculator() {
  const cpuGroups = [
    { label: 'Intel', items: cpus.filter(c => c.brand === 'Intel').map(c => ({ value: c.id, label: c.name })) },
    { label: 'AMD', items: cpus.filter(c => c.brand === 'AMD').map(c => ({ value: c.id, label: c.name })) },
  ];

  const gpuGroups = [
    { label: 'NVIDIA', items: gpus.filter(g => g.brand === 'NVIDIA').map(g => ({ value: g.id, label: g.name })) },
    { label: 'AMD', items: gpus.filter(g => g.brand === 'AMD').map(g => ({ value: g.id, label: g.name })) },
    { label: 'Intel', items: gpus.filter(g => g.brand === 'Intel').map(g => ({ value: g.id, label: g.name })) },
  ];

  const gameOptions = games.map(g => ({ value: g.id, label: g.title }));

  return `
    <div class="calculator-page page-enter">
      <div class="container">
        <div class="calculator-header animate-on-scroll">
          <h1>Калькулятор <span class="text-accent">FPS</span></h1>
          <p>Выберите компоненты вашего ПК и игру, чтобы узнать примерную производительность</p>
        </div>

        <div class="calculator-form">
          <!-- Main Form Section -->
          <div class="form-section animate-on-scroll">
            <div class="form-section-title">
              ${icon('sliders')}
              Характеристики вашей системы
            </div>
            <div class="form-grid">
              ${createDropdown({ id: 'cpu', label: 'Процессор', labelIcon: 'cpu', placeholder: 'Выберите процессор...', searchable: true, groups: cpuGroups })}
              ${createDropdown({ id: 'gpu', label: 'Видеокарта', labelIcon: 'gpu', placeholder: 'Выберите видеокарту...', searchable: true, groups: gpuGroups })}
              ${createDropdown({ id: 'ram', label: 'Оперативная память', labelIcon: 'ram', placeholder: 'Объём RAM...', options: ramOptions })}
              ${createDropdown({ id: 'resolution', label: 'Разрешение экрана', labelIcon: 'monitor', placeholder: 'Выберите разрешение...', options: resolutions.map(r => ({ value: r.id, label: r.name })) })}
              
              <div class="full-width">
                ${createDropdown({ id: 'game', label: 'Выберите игру', labelIcon: 'game', placeholder: 'Начните вводить название...', searchable: true, options: gameOptions })}
              </div>
            </div>
          </div>

          <!-- Submit -->
          <div class="calculator-submit animate-on-scroll">
            <button class="btn btn-primary btn-lg" id="calculate-btn" onclick="window.handleCalculate()">
              ${icon('performance')}
              Получить результат
            </button>
            <p>Расчёт займёт несколько секунд</p>
          </div>
        </div>
      </div>
      ${renderFooter()}
    </div>
  `;
}

export function initCalculator() {
  initDropdowns();
  refreshScrollAnimations();
  
  window.handleCalculate = () => {
    const cpu = getSelectedValue('cpu');
    const gpu = getSelectedValue('gpu');
    const ram = getSelectedValue('ram');
    const resolution = getSelectedValue('resolution');
    const gameId = getSelectedValue('game');
    
    if (!cpu || !gpu || !gameId) {
      showToast('Пожалуйста, выберите процессор, видеокарту и игру', 'warning');
      return;
    }
    
    // Store config in sessionStorage with sensible defaults for hidden options
    const config = {
      cpu, gpu,
      ram: ram || '16 GB',
      ramType: 'DDR4',
      storage: 'NVMe SSD',
      resolution: resolution || '1080p',
      refreshRate: '144 Hz',
      os: 'Windows 11',
      directx: 'DirectX 12',
      gameId
    };
    
    sessionStorage.setItem('fpslab-config', JSON.stringify(config));

    // Resolve game object and generate results
    const game = games.find(g => g.id === gameId);
    if (game) {
      config.game = game;
      const results = generateResults(config);
      
      // Save to profile history in localStorage if user is authenticated
      const isAuth = sessionStorage.getItem('fpslab-auth') === 'true';
      if (isAuth && results) {
        const historyStr = localStorage.getItem('fpslab-history');
        let history = historyStr ? JSON.parse(historyStr) : [];
        const newEntry = {
          id: Date.now(),
          gameId: gameId,
          date: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }),
          fps: results.presetFps.balanced,
          preset: 'Баланс'
        };
        history.unshift(newEntry);
        localStorage.setItem('fpslab-history', JSON.stringify(history));
      }
    }
    
    // Show loading state
    const btn = document.getElementById('calculate-btn');
    btn.classList.add('btn-loading');
    btn.disabled = true;
    
    // Simulate processing
    setTimeout(() => {
      window.location.hash = '/results';
    }, 1200);
  };
}
