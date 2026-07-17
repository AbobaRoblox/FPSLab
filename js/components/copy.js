// FPSLab — Copy-to-clipboard

import { showToast } from './toast.js';

export function copyPresetToClipboard(presetName, settings) {
  let text = `FPSLab — Пресет "${presetName}"\n`;
  text += '─'.repeat(40) + '\n\n';
  
  Object.entries(settings).forEach(([name, value]) => {
    const padding = ' '.repeat(Math.max(0, 35 - name.length));
    text += `${name}${padding}${value}\n`;
  });
  
  text += '\n' + '─'.repeat(40);
  text += '\nСгенерировано на FPSLab.com';
  
  navigator.clipboard.writeText(text).then(() => {
    showToast('Настройки скопированы в буфер обмена!', 'success');
  }).catch(() => {
    // Fallback
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    textarea.remove();
    showToast('Настройки скопированы!', 'success');
  });
}
