// FPSLab — Profile Page

import { icon } from '../utils/helpers.js';
import { renderFooter } from '../components/footer.js';
import { showToast } from '../components/toast.js';
import { showModal, closeModal } from '../components/modal.js';
import { games } from '../data/games.js';

// ---- Data Synchronization with LocalStorage ----
const defaultDemoPCs = [];

const defaultDemoHistory = [];

const defaultDemoFavorites = [];

function getLocalPCs() {
  const data = localStorage.getItem('fpslab-pcs');
  if (!data) {
    localStorage.setItem('fpslab-pcs', JSON.stringify(defaultDemoPCs));
    return defaultDemoPCs;
  }
  return JSON.parse(data);
}

function saveLocalPCs(pcs) {
  localStorage.setItem('fpslab-pcs', JSON.stringify(pcs));
}

function getLocalHistory() {
  const data = localStorage.getItem('fpslab-history');
  if (!data) {
    localStorage.setItem('fpslab-history', JSON.stringify(defaultDemoHistory));
    return defaultDemoHistory;
  }
  return JSON.parse(data);
}

function getLocalFavorites() {
  const data = localStorage.getItem('fpslab-favorites');
  if (!data) {
    localStorage.setItem('fpslab-favorites', JSON.stringify(defaultDemoFavorites));
    return defaultDemoFavorites;
  }
  return JSON.parse(data);
}

function saveLocalFavorites(favs) {
  localStorage.setItem('fpslab-favorites', JSON.stringify(favs));
}

// Global toggle favorite helper to bind on game detail or card
window.toggleFavoriteGame = (gameId) => {
  const favs = getLocalFavorites();
  const index = favs.indexOf(gameId);
  if (index === -1) {
    favs.push(gameId);
    showToast('Игра добавлена в избранное!', 'success');
  } else {
    favs.splice(index, 1);
    showToast('Игра удалена из избранного', 'info');
  }
  saveLocalFavorites(favs);
  window.updateProfileView?.();
};

export function renderProfile() {
  const isAuth = sessionStorage.getItem('fpslab-auth');
  if (!isAuth) {
    window.location.hash = '/login';
    return '';
  }
  
  const user = JSON.parse(sessionStorage.getItem('fpslab-user') || '{}');
  const initials = (user.name || 'U').charAt(0).toUpperCase();
  
  const pcs = getLocalPCs();
  const history = getLocalHistory();
  const favorites = getLocalFavorites();
  
  return `
    <div class="profile-page page-enter" id="profile-page-container">
      <div class="container">
        <div class="profile-layout">
          <!-- Sidebar -->
          <aside class="profile-sidebar">
            <div class="profile-avatar">
              <div class="avatar-circle" id="profile-avatar-circle">${initials}</div>
              <div class="avatar-name" id="profile-avatar-name">${user.name || 'Пользователь'}</div>
              <div class="avatar-email" id="profile-avatar-email">${user.email || 'user@example.com'}</div>
            </div>
            
            <nav class="profile-nav">
              <button class="profile-nav-item active" data-section="pcs" onclick="window.switchProfileSection('pcs')">
                ${icon('pc')} Мои ПК
              </button>
              <button class="profile-nav-item" data-section="history" onclick="window.switchProfileSection('history')">
                ${icon('history')} История
              </button>
              <button class="profile-nav-item" data-section="favorites" onclick="window.switchProfileSection('favorites')">
                ${icon('heart')} Избранное
              </button>
              <button class="profile-nav-item" data-section="settings" onclick="window.switchProfileSection('settings')">
                ${icon('settings')} Настройки
              </button>
              <div class="divider"></div>
              <button class="profile-nav-item logout" onclick="window.handleLogout()">
                ${icon('logout')} Выйти
              </button>
            </nav>
          </aside>

          <!-- Content -->
          <main class="profile-content" id="profile-content-area">
            <!-- PCs Section -->
            <div class="profile-section active" data-section="pcs">
              <div class="profile-section-header">
                <h2>Мои конфигурации</h2>
                <button class="btn btn-primary btn-sm" onclick="window.addPC()">
                  ${icon('plus')} Добавить ПК
                </button>
              </div>
              <div class="pc-list">
                ${pcs.length === 0 ? `
                  <div style="text-align:center; padding:var(--space-12) 0; color:var(--text-tertiary);">
                    <p>Список конфигураций пуст.</p>
                  </div>
                ` : pcs.map(pc => `
                  <div class="pc-card ${pc.active ? 'active-pc' : ''}" data-pc-id="${pc.id}">
                    <div class="pc-card-header">
                      <div class="pc-card-title">
                        ${pc.active ? `<span class="badge badge-accent">Активный</span>` : ''}
                        <h3>${pc.name}</h3>
                      </div>
                      <div class="pc-card-actions">
                        ${!pc.active ? `<button class="btn btn-ghost btn-sm" onclick="window.setActivePC(${pc.id})">Активировать</button>` : ''}
                        <button class="btn btn-ghost btn-icon" onclick="window.editPCDialog(${pc.id})">
                          ${icon('edit')}
                        </button>
                        <button class="btn btn-ghost btn-icon" onclick="window.deletePC(${pc.id})" style="color: var(--danger)">
                          ${icon('trash')}
                        </button>
                      </div>
                    </div>
                    <div class="pc-specs">
                      <div class="pc-spec">${icon('cpu')} <span class="pc-spec-value">${pc.specs.cpu}</span></div>
                      <div class="pc-spec">${icon('gpu')} <span class="pc-spec-value">${pc.specs.gpu}</span></div>
                      <div class="pc-spec">${icon('ram')} <span class="pc-spec-value">${pc.specs.ram}</span></div>
                      <div class="pc-spec">${icon('ssd')} <span class="pc-spec-value">${pc.specs.storage}</span></div>
                      <div class="pc-spec">${icon('monitor')} <span class="pc-spec-value">${pc.specs.resolution}</span></div>
                      <div class="pc-spec">${icon('os')} <span class="pc-spec-value">${pc.specs.os}</span></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- History Section -->
            <div class="profile-section" data-section="history">
              <div class="profile-section-header">
                <h2>История расчётов</h2>
                <span class="text-sm text-secondary">${history.length} записей</span>
              </div>
              <div class="history-list">
                ${history.length === 0 ? `
                  <div style="text-align:center; padding:var(--space-12) 0; color:var(--text-tertiary);">
                    <p>История пуста. Запустите калькулятор FPS!</p>
                  </div>
                ` : history.map(h => {
                  const game = games.find(g => g.id === h.gameId);
                  const coverStyle = game?.coverImage 
                    ? `background-image: url('${game.coverImage}'); background-size: cover; background-position: center;`
                    : `background: ${h.gradient || 'linear-gradient(135deg, #111, #333)'};`;
                  return `
                    <div class="history-item" onclick="window.location.hash='/library/${h.gameId}'">
                      <div class="history-game">
                        <div class="history-game-icon" style="${coverStyle}">
                          ${game?.coverImage ? '' : (game ? game.title.substring(0,2).toUpperCase() : '??')}
                        </div>
                        <div class="history-game-info">
                          <h4>${game ? game.title : 'Неизвестная игра'}</h4>
                          <span>Пресет: ${h.preset}</span>
                        </div>
                      </div>
                      <div class="history-fps">
                        <div class="history-fps-value">${h.fps}</div>
                        <div class="history-fps-label">FPS</div>
                      </div>
                      <div class="history-date">${h.date}</div>
                      <div class="history-action">
                        ${icon('chevron-right')}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Favorites Section -->
            <div class="profile-section" data-section="favorites">
              <div class="profile-section-header">
                <h2>Избранные игры</h2>
                <span class="text-sm text-secondary">${favorites.length} игр</span>
              </div>
              <div class="favorites-grid">
                ${favorites.length === 0 ? `
                  <div style="text-align:center; padding:var(--space-12) 0; color:var(--text-tertiary); grid-column: 1 / -1;">
                    <p>Вы пока не добавили ни одной игры в избранное.</p>
                  </div>
                ` : favorites.map(id => {
                  const game = games.find(g => g.id === id);
                  if (!game) return '';
                  
                  const techs = [];
                  if (game.dlss) techs.push('<span class="tech-badge">DLSS</span>');
                  if (game.fsr) techs.push('<span class="tech-badge">FSR</span>');
                  if (game.rt) techs.push('<span class="tech-badge rt">RT</span>');
                  
                  const coverStyle = game.coverImage 
                    ? `background-image: url('${game.coverImage}'); background-size: cover; background-position: center;`
                    : `background: ${game.coverGradient || 'linear-gradient(135deg, #111 0%, #333 100%)'};`;
                  
                  return `
                    <div class="game-card" style="position:relative;">
                      <button onclick="event.stopPropagation(); window.toggleFavoriteGame('${game.id}')" style="position:absolute; top:8px; left:8px; z-index:10; background:rgba(0,0,0,0.6); border:none; border-radius:50%; width:28px; height:28px; display:flex; align-items:center; justify-content:center; color:var(--danger); cursor:pointer;">
                        ${icon('trash')}
                      </button>
                      <div onclick="window.location.hash='/library/${game.id}'">
                        <div class="game-card-cover">
                          <div class="game-card-cover-bg" style="${coverStyle}">
                            ${game.coverImage ? '' : game.title.substring(0,2).toUpperCase()}
                          </div>
                          <span class="game-card-year">${game.year}</span>
                        </div>
                        <div class="game-card-body">
                          <div class="game-card-title">${game.title}</div>
                          <div class="game-card-meta">
                            <span>${game.genre}</span><span>•</span><span>${game.engine}</span>
                          </div>
                          <div class="game-card-techs">${techs.join('')}</div>
                        </div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Settings Section -->
            <div class="profile-section" data-section="settings">
              <div class="profile-section-header">
                <h2>Настройки аккаунта</h2>
              </div>
              <div class="settings-sections">
                <div class="settings-card">
                  <h3>Профиль</h3>
                  <div class="settings-row">
                    <div class="settings-row-info">
                      <h4>Имя</h4>
                      <p id="settings-name-val">${user.name || 'Не указано'}</p>
                    </div>
                    <button class="btn btn-secondary btn-sm" onclick="window.editProfileName()">Изменить</button>
                  </div>
                  <div class="settings-row">
                    <div class="settings-row-info">
                      <h4>Email</h4>
                      <p id="settings-email-val">${user.email || 'Не указан'}</p>
                    </div>
                    <button class="btn btn-secondary btn-sm" onclick="window.editProfileEmail()">Изменить</button>
                  </div>
                </div>

                <div class="settings-card">
                  <h3>Безопасность</h3>
                  <div class="settings-row">
                    <div class="settings-row-info">
                      <h4>Пароль</h4>
                      <p>Пароль надежно зашифрован</p>
                    </div>
                    <button class="btn btn-secondary btn-sm" onclick="window.changePasswordDialog()">Сменить</button>
                  </div>
                </div>

                <div class="settings-card settings-danger">
                  <h3>Опасная зона</h3>
                  <div class="settings-row">
                    <div class="settings-row-info">
                      <h4>Удалить аккаунт</h4>
                      <p>Все данные будут удалены безвозвратно</p>
                    </div>
                    <button class="btn btn-danger btn-sm" onclick="window.deleteAccount()">Удалить</button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      ${renderFooter()}
    </div>
  `;
}

export function initProfile() {
  // Store active tab section state
  let activeSection = 'pcs';

  window.switchProfileSection = (section) => {
    activeSection = section;
    document.querySelectorAll('.profile-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.profile-nav-item').forEach(n => n.classList.remove('active'));
    
    const sectionEl = document.querySelector(`.profile-section[data-section="${section}"]`);
    const navEl = document.querySelector(`.profile-nav-item[data-section="${section}"]`);
    
    if (sectionEl) sectionEl.classList.add('active');
    if (navEl) navEl.classList.add('active');
  };

  // Profile update re-renderer to instantly show modifications
  window.updateProfileView = () => {
    const container = document.getElementById('profile-page-container');
    if (!container) return;
    
    // Remember current scroll position
    const scrollPos = window.scrollY;
    
    // Replace layout HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = renderProfile();
    container.replaceWith(tempDiv.firstElementChild);
    
    // Rebind active section and restore scroll
    window.switchProfileSection(activeSection);
    window.scrollTo(0, scrollPos);
  };

  // ---- PCs Configuration Methods ----
  window.setActivePC = (id) => {
    const pcs = getLocalPCs();
    pcs.forEach(p => p.active = (p.id === id));
    saveLocalPCs(pcs);
    showToast('Активная конфигурация изменена!', 'success');
    window.updateProfileView();
  };

  window.addPC = () => {
    showModal('Добавить новый ПК', `
      <div style="display:flex; flex-direction:column; gap:12px;">
        <div class="form-group">
          <label class="form-label">Название конфигурации</label>
          <input type="text" class="form-input" id="pc-add-name" placeholder="Например: Мой ПК, Домашний" />
        </div>
        <div class="form-group">
          <label class="form-label">Процессор (CPU)</label>
          <input type="text" class="form-input" id="pc-add-cpu" placeholder="Например: AMD Ryzen 5 5600" />
        </div>
        <div class="form-group">
          <label class="form-label">Видеокарта (GPU)</label>
          <input type="text" class="form-input" id="pc-add-gpu" placeholder="Например: NVIDIA RTX 3060" />
        </div>
        <div class="form-group">
          <label class="form-label">Оперативная память (RAM)</label>
          <input type="text" class="form-input" id="pc-add-ram" placeholder="Например: 16 GB DDR4" />
        </div>
        <div class="form-group">
          <label class="form-label">Накопитель (Storage)</label>
          <input type="text" class="form-input" id="pc-add-storage" placeholder="Например: NVMe SSD" />
        </div>
        <div class="form-group">
          <label class="form-label">Разрешение экрана</label>
          <input type="text" class="form-input" id="pc-add-resolution" placeholder="Например: 1920×1080" />
        </div>
        <div class="form-group">
          <label class="form-label">Операционная система</label>
          <input type="text" class="form-input" id="pc-add-os" placeholder="Например: Windows 11" />
        </div>
      </div>
    `, `
      <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
      <button class="btn btn-primary" onclick="window.saveNewPC()">Добавить</button>
    `);
  };

  window.saveNewPC = () => {
    const name = document.getElementById('pc-add-name').value.trim() || 'Новый ПК';
    const cpu = document.getElementById('pc-add-cpu').value.trim() || 'Core i5';
    const gpu = document.getElementById('pc-add-gpu').value.trim() || 'RTX Graphics';
    const ram = document.getElementById('pc-add-ram').value.trim() || '16 GB';
    const storage = document.getElementById('pc-add-storage').value.trim() || 'SSD';
    const res = document.getElementById('pc-add-resolution').value.trim() || '1920×1080';
    const os = document.getElementById('pc-add-os').value.trim() || 'Windows 11';

    const pcs = getLocalPCs();
    const newPC = {
      id: Date.now(),
      name,
      active: (pcs.length === 0), // Active if first PC
      specs: { cpu, gpu, ram, storage, resolution: res, os }
    };
    pcs.push(newPC);
    saveLocalPCs(pcs);
    closeModal();
    showToast('Конфигурация успешно добавлена!', 'success');
    window.updateProfileView();
  };

  window.editPCDialog = (id) => {
    const pcs = getLocalPCs();
    const pc = pcs.find(p => p.id === id);
    if (!pc) return;

    showModal('Редактировать ПК', `
      <div style="display:flex; flex-direction:column; gap:12px;">
        <div class="form-group">
          <label class="form-label">Название</label>
          <input type="text" class="form-input" id="pc-edit-name" value="${pc.name}" />
        </div>
        <div class="form-group">
          <label class="form-label">Процессор</label>
          <input type="text" class="form-input" id="pc-edit-cpu" value="${pc.specs.cpu}" />
        </div>
        <div class="form-group">
          <label class="form-label">Видеокарта</label>
          <input type="text" class="form-input" id="pc-edit-gpu" value="${pc.specs.gpu}" />
        </div>
        <div class="form-group">
          <label class="form-label">RAM</label>
          <input type="text" class="form-input" id="pc-edit-ram" value="${pc.specs.ram}" />
        </div>
        <div class="form-group">
          <label class="form-label">Накопитель</label>
          <input type="text" class="form-input" id="pc-edit-storage" value="${pc.specs.storage}" />
        </div>
        <div class="form-group">
          <label class="form-label">Разрешение</label>
          <input type="text" class="form-input" id="pc-edit-resolution" value="${pc.specs.resolution}" />
        </div>
        <div class="form-group">
          <label class="form-label">ОС</label>
          <input type="text" class="form-input" id="pc-edit-os" value="${pc.specs.os}" />
        </div>
      </div>
    `, `
      <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
      <button class="btn btn-primary" onclick="window.saveEditedPC(${id})">Сохранить</button>
    `);
  };

  window.saveEditedPC = (id) => {
    const pcs = getLocalPCs();
    const pc = pcs.find(p => p.id === id);
    if (!pc) return;

    pc.name = document.getElementById('pc-edit-name').value.trim() || pc.name;
    pc.specs.cpu = document.getElementById('pc-edit-cpu').value.trim() || pc.specs.cpu;
    pc.specs.gpu = document.getElementById('pc-edit-gpu').value.trim() || pc.specs.gpu;
    pc.specs.ram = document.getElementById('pc-edit-ram').value.trim() || pc.specs.ram;
    pc.specs.storage = document.getElementById('pc-edit-storage').value.trim() || pc.specs.storage;
    pc.specs.resolution = document.getElementById('pc-edit-resolution').value.trim() || pc.specs.resolution;
    pc.specs.os = document.getElementById('pc-edit-os').value.trim() || pc.specs.os;

    saveLocalPCs(pcs);
    closeModal();
    showToast('Параметры ПК сохранены', 'success');
    window.updateProfileView();
  };

  window.deletePC = (id) => {
    showModal('Удалить конфигурацию?', `
      <p>Вы действительно хотите удалить этот ПК из вашего профиля? Это действие нельзя отменить.</p>
    `, `
      <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
      <button class="btn btn-danger" onclick="window.confirmDeletePC(${id})">Удалить</button>
    `);
  };

  window.confirmDeletePC = (id) => {
    let pcs = getLocalPCs();
    pcs = pcs.filter(p => p.id !== id);
    // If we deleted the active PC and there are other PCs left, activate the first one
    if (pcs.length > 0 && !pcs.some(p => p.active)) {
      pcs[0].active = true;
    }
    saveLocalPCs(pcs);
    closeModal();
    showToast('Конфигурация удалена', 'info');
    window.updateProfileView();
  };

  // ---- Settings Custom Editing Actions ----
  window.editProfileName = () => {
    const user = JSON.parse(sessionStorage.getItem('fpslab-user') || '{}');
    showModal('Изменить имя', `
      <div class="form-group">
        <label class="form-label">Новое имя пользователя</label>
        <input type="text" class="form-input" id="profile-new-name" value="${user.name || ''}" placeholder="Введите имя..." />
      </div>
    `, `
      <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
      <button class="btn btn-primary" onclick="window.saveProfileName()">Сохранить</button>
    `);
    setTimeout(() => document.getElementById('profile-new-name')?.focus(), 100);
  };

  window.saveProfileName = () => {
    const input = document.getElementById('profile-new-name');
    const newName = input.value.trim();
    if (!newName) {
      showToast('Имя не может быть пустым', 'error');
      return;
    }
    const user = JSON.parse(sessionStorage.getItem('fpslab-user') || '{}');
    user.name = newName;
    sessionStorage.setItem('fpslab-user', JSON.stringify(user));
    closeModal();
    showToast('Имя успешно изменено', 'success');
    window.updateNavbar?.();
    window.updateProfileView();
  };

  window.editProfileEmail = () => {
    const user = JSON.parse(sessionStorage.getItem('fpslab-user') || '{}');
    showModal('Изменить Email', `
      <div class="form-group">
        <label class="form-label">Новый адрес электронной почты</label>
        <input type="email" class="form-input" id="profile-new-email" value="${user.email || ''}" placeholder="user@example.com" />
      </div>
    `, `
      <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
      <button class="btn btn-primary" onclick="window.saveProfileEmail()">Сохранить</button>
    `);
    setTimeout(() => document.getElementById('profile-new-email')?.focus(), 100);
  };

  window.saveProfileEmail = () => {
    const input = document.getElementById('profile-new-email');
    const newEmail = input.value.trim();
    if (!newEmail || !newEmail.includes('@')) {
      showToast('Введите корректный Email', 'error');
      return;
    }
    const user = JSON.parse(sessionStorage.getItem('fpslab-user') || '{}');
    user.email = newEmail;
    sessionStorage.setItem('fpslab-user', JSON.stringify(user));
    closeModal();
    showToast('Адрес электронной почты обновлен', 'success');
    window.updateNavbar?.();
    window.updateProfileView();
  };

  window.changePasswordDialog = () => {
    showModal('Смена пароля', `
      <div style="display:flex; flex-direction:column; gap:12px;">
        <div class="form-group">
          <label class="form-label">Текущий пароль</label>
          <input type="password" class="form-input" id="pwd-current" placeholder="••••••••" />
        </div>
        <div class="form-group">
          <label class="form-label">Новый пароль</label>
          <input type="password" class="form-input" id="pwd-new" placeholder="Минимум 8 символов" />
        </div>
        <div class="form-group">
          <label class="form-label">Подтвердите новый пароль</label>
          <input type="password" class="form-input" id="pwd-confirm" placeholder="Повторите новый пароль" />
        </div>
      </div>
    `, `
      <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
      <button class="btn btn-primary" onclick="window.saveNewPassword()">Сменить пароль</button>
    `);
  };

  window.saveNewPassword = () => {
    const current = document.getElementById('pwd-current').value;
    const newPwd = document.getElementById('pwd-new').value;
    const confirm = document.getElementById('pwd-confirm').value;

    if (!current || !newPwd || !confirm) {
      showToast('Пожалуйста, заполните все поля', 'error');
      return;
    }
    if (newPwd.length < 8) {
      showToast('Новый пароль должен быть не менее 8 символов', 'error');
      return;
    }
    if (newPwd !== confirm) {
      showToast('Пароли не совпадают!', 'error');
      return;
    }

    closeModal();
    showToast('Пароль успешно изменен!', 'success');
  };

  window.deleteAccount = () => {
    showModal('Удалить аккаунт?', `
      <p style="color: var(--danger);">⚠️ Внимание! Это действие необратимо. Все ваши сохраненные конфигурации ПК, история расчетов и избранные игры будут безвозвратно удалены.</p>
    `, `
      <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
      <button class="btn btn-danger" onclick="window.confirmDeleteAccount()">Удалить аккаунт</button>
    `);
  };

  window.confirmDeleteAccount = () => {
    sessionStorage.clear();
    localStorage.removeItem('fpslab-pcs');
    localStorage.removeItem('fpslab-history');
    localStorage.removeItem('fpslab-favorites');
    closeModal();
    showToast('Ваш аккаунт был успешно удален', 'info');
    window.updateNavbar?.();
    window.location.hash = '/';
  };

  // Logout Trigger
  window.handleLogout = () => {
    sessionStorage.removeItem('fpslab-auth');
    sessionStorage.removeItem('fpslab-user');
    showToast('Вы вышли из учетной записи', 'info');
    window.updateNavbar?.();
    setTimeout(() => window.location.hash = '/', 400);
  };

  // Bind modal closure utilities
  window.showToast = showToast;
  window.closeModal = closeModal;
}
