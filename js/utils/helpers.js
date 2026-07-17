// FPSLab — Utility helpers

export function icon(name, className = '') {
  return `<svg class="${className}"><use href="assets/icons.svg#icon-${name}"></use></svg>`;
}

export function formatNumber(n) {
  return new Intl.NumberFormat().format(n);
}

export function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

export function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

export function animateValue(el, start, end, duration = 800) {
  const startTime = performance.now();
  const diff = end - start;
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.round(start + diff * eased);
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(update);
  }
  
  requestAnimationFrame(update);
}
