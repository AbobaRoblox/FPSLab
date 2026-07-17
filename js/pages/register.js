// FPSLab — Register Page

import { icon } from '../utils/helpers.js';
import { showToast } from '../components/toast.js';
import { showOAuthModal, showModal } from '../components/modal.js';

export function renderRegister() {
  return `
    <div class="auth-page page-enter">
      <div class="auth-container">
        <div class="auth-card">
          <div class="auth-header">
            <div class="auth-logo">
              <svg width="36" height="36" viewBox="0 0 32 32">
                <defs>
                  <linearGradient id="reg-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#3DF4A4"/>
                    <stop offset="100%" stop-color="#10B981"/>
                  </linearGradient>
                </defs>
                <rect width="32" height="32" rx="8" fill="#0A0A0B" stroke="rgba(255,255,255,0.08)" stroke-width="1.5"/>
                <path d="M8 21a9 9 0 1 1 16 0" fill="none" stroke="url(#reg-logo-grad)" stroke-width="3" stroke-linecap="round" stroke-dasharray="24 8"/>
                <circle cx="16" cy="16" r="2.5" fill="#fafafa"/>
                <path d="M16 16l6-6" stroke="#3DF4A4" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M5 25h4M23 25h4" stroke="rgba(255,255,255,0.2)" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
              <span>FPSLab</span>
            </div>
            <h1>Создать аккаунт</h1>
            <p>Зарегистрируйтесь для доступа ко всем функциям</p>
          </div>
          
          <form class="auth-form" onsubmit="window.handleRegister(event)">
            <div class="form-group">
              <label class="form-label">${icon('user')} Имя</label>
              <input type="text" class="form-input" placeholder="Ваше имя" required />
            </div>
            
            <div class="form-group">
              <label class="form-label">${icon('mail')} Email</label>
              <input type="email" class="form-input" placeholder="user@example.com" required />
            </div>
            
            <div class="form-group">
              <label class="form-label">${icon('lock')} Пароль</label>
              <input type="password" class="form-input" placeholder="Минимум 8 символов" required minlength="8" />
            </div>
            
            <div class="form-group">
              <label class="form-label">${icon('lock')} Подтвердите пароль</label>
              <input type="password" class="form-input" placeholder="Повторите пароль" required />
            </div>
            
            <label class="form-checkbox">
              <input type="checkbox" required /> Я согласен с условиями использования
            </label>
            
            <button type="submit" class="btn btn-primary btn-lg" style="width:100%">
              Создать аккаунт
            </button>
          </form>
          
          <div class="auth-divider">
            <span>или</span>
          </div>
          
          <div class="social-buttons">
            <button class="social-btn" onclick="window.handleSocialRegister('google')">
              <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Google
            </button>
            <button class="social-btn" onclick="window.handleSocialRegister('discord')">
              ${icon('discord')}
              Discord
            </button>
          </div>
          
          <div class="auth-footer">
            Уже есть аккаунт? <a href="#/login">Войти</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initRegister() {
  window.handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const password = form.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = form.querySelectorAll('input[type="password"]')[1].value;

    if (password !== confirmPassword) {
      showToast('Пароли не совпадают!', 'error');
      return;
    }

    // Transform form card to verification card
    const authCard = document.querySelector('.auth-card');
    if (authCard) {
      authCard.innerHTML = `
        <div class="auth-header">
          <div class="auth-logo">
              <svg width="36" height="36" viewBox="0 0 32 32">
                <defs>
                  <linearGradient id="confirm-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#3DF4A4"/>
                    <stop offset="100%" stop-color="#10B981"/>
                  </linearGradient>
                </defs>
                <rect width="32" height="32" rx="8" fill="#0A0A0B" stroke="rgba(255,255,255,0.08)" stroke-width="1.5"/>
                <path d="M8 21a9 9 0 1 1 16 0" fill="none" stroke="url(#confirm-logo-grad)" stroke-width="3" stroke-linecap="round" stroke-dasharray="24 8"/>
                <circle cx="16" cy="16" r="2.5" fill="#fafafa"/>
                <path d="M16 16l6-6" stroke="#3DF4A4" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M5 25h4M23 25h4" stroke="rgba(255,255,255,0.2)" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            <span>FPSLab</span>
          </div>
          <h1>Подтверждение почты</h1>
          <p>Мы отправили 6-значный код на почту <strong class="text-accent">${email}</strong></p>
        </div>
        
        <form class="auth-form" onsubmit="window.handleVerifyCode(event, '${name}', '${email}')">
          <div class="form-group">
            <label class="form-label">${icon('lock')} Код подтверждения</label>
            <input type="text" class="form-input" id="verify-code-input" placeholder="Введите 6 цифр" required pattern="[0-9]{6}" maxlength="6" style="text-align: center; font-size: 20px; letter-spacing: 4px;" />
          </div>
          
          <button type="submit" class="btn btn-primary btn-lg" style="width:100%" id="confirm-btn">
            Подтвердить регистрацию
          </button>
        </form>
        
        <div class="auth-footer">
          Не получили код? <a href="javascript:void(0)" onclick="window.resendVerifyCode('${email}', '${name}')" class="text-accent" style="font-weight: 500;">Отправить еще раз</a>
        </div>
      `;

      showToast('Отправка кода на почту...', 'info');
      
      // Spawn the Virtual Mailbox
      setTimeout(() => {
        window.spawnVirtualMailbox(name, email);
      }, 1500);
    }
  };

  window.spawnVirtualMailbox = (name, email) => {
    let mailbox = document.getElementById('fpslab-virtual-mailbox');
    if (mailbox) mailbox.remove();

    mailbox = document.createElement('div');
    mailbox.id = 'fpslab-virtual-mailbox';
    mailbox.setAttribute('style', `
      position: fixed;
      bottom: 24px;
      left: 24px;
      background: #121214;
      border: 1px solid var(--accent);
      border-radius: var(--radius-md);
      padding: var(--space-4);
      box-shadow: 0 8px 30px rgba(0,0,0,0.6);
      z-index: 9999;
      width: 300px;
      cursor: pointer;
      animation: slideInLeft 0.4s var(--ease-out);
      display: flex;
      flex-direction: column;
      gap: var(--space-1);
    `);
    
    mailbox.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom: 1px solid rgba(255,255,255,0.06); padding-bottom:6px; margin-bottom:4px;">
        <span style="font-weight:600; color:var(--accent); display:flex; align-items:center; gap:6px; font-size:12px;">📬 Входящее письмо</span>
        <span style="font-size:10px; color:var(--text-tertiary);">Только что</span>
      </div>
      <div style="font-size:13px; font-weight:600; color:var(--text-primary);">FPSLab | Код подтверждения</div>
      <div style="font-size:11px; color:var(--text-secondary); margin-bottom:4px;">От: noreply@fpslab.com</div>
      <div style="font-size:11px; color:var(--accent); text-align:right; font-weight:500;">Нажмите, чтобы прочитать письмо</div>
    `;

    document.body.appendChild(mailbox);

    mailbox.addEventListener('click', () => {
      showModal('Письмо от noreply@fpslab.com', `
        <div style="background:#f4f4f5; color:#18181b; padding:24px; border-radius:8px; font-family:sans-serif; text-align:left; border:1px solid #e4e4e7; box-sizing:border-box; width:100%;">
          <div style="border-bottom:2px solid #3df4a4; padding-bottom:12px; margin-bottom:16px; display:flex; justify-content:space-between; align-items:center;">
            <h2 style="margin:0; color:#18181b; font-size:22px; font-weight:bold;">FPSLab</h2>
            <span style="font-size:12px; color:#71717a;">Регистрация</span>
          </div>
          <p style="font-size:14px; margin-bottom:12px; color:#1f2937;">Здравствуйте, <strong>${name}</strong>!</p>
          <p style="font-size:13px; line-height:1.5; margin-bottom:20px; color:#374151;">
            Вы начали регистрацию на портале FPSLab. Для подтверждения адреса электронной почты <strong>${email}</strong> введите секретный код в поле ввода на сайте:
          </p>
          <div style="background:#e4e4e7; border-radius:6px; padding:12px; text-align:center; font-size:28px; font-weight:bold; letter-spacing:6px; color:#18181b; margin-bottom:20px; font-family:monospace; border:1px solid #d4d4d8;">
            582914
          </div>
          <p style="font-size:11px; color:#71717a; line-height:1.4; margin:0;">
            Это автоматическое сообщение. Пожалуйста, не отвечайте на него. Если вы не отправляли запрос, проигнорируйте это письмо.
          </p>
        </div>
      `);
      mailbox.remove();
    });
  };

  window.handleVerifyCode = (e, name, email) => {
    e.preventDefault();
    const input = document.getElementById('verify-code-input');
    const btn = document.getElementById('confirm-btn');
    
    if (input.value !== '582914') {
      showToast('Неверный код подтверждения!', 'error');
      return;
    }

    btn.classList.add('btn-loading');
    btn.disabled = true;

    setTimeout(() => {
      sessionStorage.setItem('fpslab-auth', 'true');
      sessionStorage.setItem('fpslab-user', JSON.stringify({ name: name, email: email }));
      showToast('Почта успешно подтверждена! Аккаунт создан.', 'success');
      window.updateNavbar?.();
      setTimeout(() => window.location.hash = '/profile', 500);
    }, 1200);
  };

  window.resendVerifyCode = (email, name) => {
    showToast('Новый код подтверждения отправлен на почту!', 'success');
    setTimeout(() => {
      window.spawnVirtualMailbox(name, email);
    }, 1000);
  };
  
  window.handleSocialRegister = (provider) => {
    showOAuthModal(provider, (user) => {
      sessionStorage.setItem('fpslab-auth', 'true');
      sessionStorage.setItem('fpslab-user', JSON.stringify(user));
      showToast(`Вы успешно зарегистрировались через ${user.provider === 'google' ? 'Google' : 'Discord'}!`, 'success');
      window.updateNavbar?.();
      setTimeout(() => window.location.hash = '/profile', 500);
    });
  };
}
