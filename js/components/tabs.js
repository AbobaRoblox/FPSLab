// FPSLab — Tabs Component

export function initTabs(container) {
  const root = typeof container === 'string' ? document.querySelector(container) : container;
  if (!root) return;
  
  const tabBtns = root.querySelectorAll('.tab');
  const tabContents = root.querySelectorAll('.tab-content');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      
      btn.classList.add('active');
      const content = root.querySelector(`[data-tab-content="${target}"]`);
      if (content) content.classList.add('active');
    });
  });
}
