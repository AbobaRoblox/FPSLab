// FPSLab — Modal Component

import { icon } from '../utils/helpers.js';

export function showModal(title, bodyHtml, footerHtml = '') {
  // Remove existing
  document.querySelector('.modal-overlay')?.remove();
  
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <h3 class="modal-title">${title}</h3>
        <button class="modal-close" onclick="this.closest('.modal-overlay').classList.remove('open'); setTimeout(() => this.closest('.modal-overlay').remove(), 200)">
          ${icon('close')}
        </button>
      </div>
      <div class="modal-body">${bodyHtml}</div>
      ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
    </div>
  `;
  
  document.body.appendChild(overlay);
  
  // Animate in
  requestAnimationFrame(() => overlay.classList.add('open'));
  
  // Close on overlay click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('open');
      setTimeout(() => overlay.remove(), 200);
    }
  });
  
  // Close on Escape
  const onEscape = (e) => {
    if (e.key === 'Escape') {
      overlay.classList.remove('open');
      setTimeout(() => overlay.remove(), 200);
      document.removeEventListener('keydown', onEscape);
    }
  };
  document.addEventListener('keydown', onEscape);
  
  return overlay;
}

export function closeModal() {
  const overlay = document.querySelector('.modal-overlay.open');
  if (overlay) {
    overlay.classList.remove('open');
    setTimeout(() => overlay.remove(), 200);
  }
}

// Simulated premium in-page OAuth Modal dialog to bypass popup blockers and provide a uniform design
export function showOAuthModal(provider, callback) {
  const isGoogle = provider.toLowerCase() === 'google';
  
  const googleLogo = `<svg viewBox="0 0 24 24" width="32" height="32" style="margin: 0 auto 16px;"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>`;
  const discordLogo = `<svg viewBox="0 0 24 24" width="32" height="32" fill="#5865F2" style="margin: 0 auto 16px;"><path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.947 2.418-2.157 2.418z"/></svg>`;

  const bgStyle = isGoogle ? 'background: #ffffff; color: #1f1f1f;' : 'background: #111113; color: #fafafa;';
  const permissionBg = isGoogle ? 'background: #f8f9fa; border: 1px solid #dadce0;' : 'background: #18181b; border: 1px solid rgba(255,255,255,0.06);';
  const permissionTitleStyle = isGoogle ? 'color: #202124;' : 'color: #fafafa;';
  const permissionItemStyle = isGoogle ? 'color: #3c4043;' : 'color: #a1a1aa;';
  const btnStyle = isGoogle ? 'background: #1a73e8; color: white;' : 'background: #3DF4A4; color: #000;';
  const descColor = isGoogle ? 'color: #5f6368;' : 'color: #71717a;';

  const bodyHtml = `
    <div style="text-align: center; padding: 8px; ${bgStyle} border-radius: var(--radius-lg);">
      <div id="oauth-content-box">
        <div style="width: 32px; height: 32px; border: 3px solid rgba(127,127,127,0.1); border-top-color: ${isGoogle ? '#1a73e8' : '#3DF4A4'}; border-radius: 50%; display: inline-block; animation: spin 0.8s linear infinite; margin-bottom: 16px;"></div>
        <h4 style="margin-bottom: 8px;">Подключение к сервису...</h4>
      </div>
    </div>
  `;

  const modalOverlay = showModal(`${isGoogle ? 'Вход с помощью Google' : 'Вход с помощью Discord'}`, bodyHtml);
  
  // Custom modal content styling for Google (override theme)
  const modalContainer = modalOverlay.querySelector('.modal');
  if (modalContainer) {
    modalContainer.setAttribute('style', `${bgStyle} border: 1px solid ${isGoogle ? '#dadce0' : 'var(--border)'};`);
    const modalTitle = modalContainer.querySelector('.modal-title');
    if (modalTitle) modalTitle.setAttribute('style', `color: ${isGoogle ? '#1f1f1f' : '#fafafa'};`);
    const modalClose = modalContainer.querySelector('.modal-close');
    if (modalClose) modalClose.setAttribute('style', `color: ${isGoogle ? '#5f6368' : '#71717a'};`);
  }

  // Load screen delay
  setTimeout(() => {
    const box = document.getElementById('oauth-content-box');
    if (!box) return;

    const email = isGoogle ? 'google.gamer@gmail.com' : 'discord.player@discord.gg';
    const name = isGoogle ? 'Google Gamer' : 'Discord Player';

    box.innerHTML = `
      <div style="text-align: center;">
        ${isGoogle ? googleLogo : discordLogo}
        <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 8px; color: ${isGoogle ? '#1f1f1f' : '#fafafa'};">
          Разрешить доступ для FPSLab?
        </h2>
        <p style="font-size: 13px; ${descColor} margin-bottom: 24px;">
          Сервис запрашивает базовые данные о вашем профиле для создания учетной записи.
        </p>

        <div style="text-align: left; padding: 16px; border-radius: var(--radius-md); ${permissionBg} margin-bottom: 24px;">
          <div style="font-size: 13px; font-weight: 600; margin-bottom: 8px; ${permissionTitleStyle}">
            Приложение получит доступ к:
          </div>
          <div style="font-size: 12px; margin: 4px 0; ${permissionItemStyle}">
            ✓ Имя профиля: <strong style="color: ${isGoogle ? '#111' : '#fff'};">${name}</strong>
          </div>
          <div style="font-size: 12px; margin: 4px 0; ${permissionItemStyle}">
            ✓ Адрес эл. почты: <strong style="color: ${isGoogle ? '#111' : '#fff'};">${email}</strong>
          </div>
        </div>

        <button class="btn btn-primary" id="oauth-authorize-btn" style="width: 100%; margin-bottom: 8px; ${btnStyle}">
          Разрешить и войти
        </button>
        <button class="btn btn-secondary" id="oauth-cancel-btn" style="width: 100%; background: transparent; border: 1px solid ${isGoogle ? '#dadce0' : 'rgba(255,255,255,0.1)'}; color: ${isGoogle ? '#1a73e8' : '#71717a'};">
          Отмена
        </button>
      </div>
    `;

    document.getElementById('oauth-authorize-btn').addEventListener('click', () => {
      box.innerHTML = `
        <div style="width: 32px; height: 32px; border: 3px solid rgba(127,127,127,0.1); border-top-color: ${isGoogle ? '#1a73e8' : '#3DF4A4'}; border-radius: 50%; display: inline-block; animation: spin 0.8s linear infinite; margin-bottom: 16px;"></div>
        <h4 style="margin-bottom: 8px;">Авторизация...</h4>
      `;
      setTimeout(() => {
        closeModal();
        callback({
          name: name,
          email: email,
          provider: provider.toLowerCase()
        });
      }, 1000);
    });

    document.getElementById('oauth-cancel-btn').addEventListener('click', () => {
      closeModal();
    });
  }, 800);
}
