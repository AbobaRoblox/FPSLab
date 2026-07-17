// FPSLab — Toast Notifications

import { icon } from '../utils/helpers.js';

let container = null;

function ensureContainer() {
  if (!container || !document.body.contains(container)) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  return container;
}

export function showToast(message, type = 'success', duration = 3000) {
  const c = ensureContainer();
  
  const iconName = {
    success: 'check-circle',
    error: 'warning',
    warning: 'warning',
    info: 'info'
  }[type] || 'info';
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    ${icon(iconName)}
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">
      ${icon('close')}
    </button>
  `;
  
  c.appendChild(toast);
  
  // Auto-remove
  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 200);
  }, duration);
  
  return toast;
}
