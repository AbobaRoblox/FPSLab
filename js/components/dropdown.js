// FPSLab — Custom Dropdown Component

import { icon } from '../utils/helpers.js';

export function createDropdown(config) {
  const { id, label, labelIcon, options, placeholder, searchable = false, groups = null } = config;
  
  let optionsHtml = '';
  
  if (groups) {
    groups.forEach(group => {
      optionsHtml += `<div class="select-option-group-label">${group.label}</div>`;
      group.items.forEach(opt => {
        optionsHtml += `<div class="select-option" data-value="${opt.value}">${opt.label}</div>`;
      });
    });
  } else {
    options.forEach(opt => {
      const value = typeof opt === 'string' ? opt : opt.value;
      const label = typeof opt === 'string' ? opt : opt.label;
      optionsHtml += `<div class="select-option" data-value="${value}">${label}</div>`;
    });
  }

  return `
    <div class="form-group">
      <label class="form-label">
        ${labelIcon ? icon(labelIcon) : ''}
        ${label}
      </label>
      <div class="custom-select" id="select-${id}" data-field="${id}">
        <button class="select-trigger" type="button">
          ${labelIcon ? `<svg class="select-icon"><use href="assets/icons.svg#icon-${labelIcon}"></use></svg>` : ''}
          <span class="select-placeholder">${placeholder || 'Выберите...'}</span>
          <span class="select-value" style="display:none"></span>
          <svg class="select-chevron"><use href="assets/icons.svg#icon-chevron-down"></use></svg>
        </button>
        <div class="select-dropdown">
          ${searchable ? `
            <div class="select-search">
              <input type="text" placeholder="Поиск..." />
            </div>
          ` : ''}
          <div class="select-options">
            ${optionsHtml}
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initDropdowns() {
  // Close all dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select')) {
      document.querySelectorAll('.custom-select').forEach(el => {
        el.querySelector('.select-trigger')?.classList.remove('open');
        el.querySelector('.select-dropdown')?.classList.remove('open');
        el.classList.remove('open');
      });
    }
  });

  document.querySelectorAll('.custom-select').forEach(select => {
    const trigger = select.querySelector('.select-trigger');
    const dropdown = select.querySelector('.select-dropdown');
    const placeholder = select.querySelector('.select-placeholder');
    const valueEl = select.querySelector('.select-value');
    const searchInput = select.querySelector('.select-search input');
    
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      
      // Close other dropdowns
      document.querySelectorAll('.custom-select').forEach(other => {
        if (other !== select) {
          other.querySelector('.select-trigger')?.classList.remove('open');
          other.querySelector('.select-dropdown')?.classList.remove('open');
          other.classList.remove('open');
        }
      });
      
      trigger.classList.toggle('open');
      dropdown.classList.toggle('open');
      select.classList.toggle('open');
      
      if (searchInput && dropdown.classList.contains('open')) {
        setTimeout(() => searchInput.focus(), 50);
      }
    });
    
    // Option selection
    select.querySelectorAll('.select-option').forEach(option => {
      option.addEventListener('click', () => {
        const value = option.dataset.value;
        const label = option.textContent.trim();
        
        // Update UI
        placeholder.style.display = 'none';
        valueEl.style.display = 'block';
        valueEl.textContent = label;
        
        // Mark selected
        select.querySelectorAll('.select-option').forEach(o => o.classList.remove('selected'));
        option.classList.add('selected');
        
        // Store value
        select.dataset.selectedValue = value;
        
        // Close
        trigger.classList.remove('open');
        dropdown.classList.remove('open');
        select.classList.remove('open');
        
        // Dispatch change event
        select.dispatchEvent(new CustomEvent('change', { detail: { value, label } }));
      });
    });
    
    // Search filter
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        select.querySelectorAll('.select-option').forEach(option => {
          const text = option.textContent.toLowerCase();
          option.style.display = text.includes(query) ? '' : 'none';
        });
        // Hide group labels with no visible items
        select.querySelectorAll('.select-option-group-label').forEach(groupLabel => {
          let nextEl = groupLabel.nextElementSibling;
          let hasVisible = false;
          while (nextEl && !nextEl.classList.contains('select-option-group-label')) {
            if (nextEl.style.display !== 'none' && nextEl.classList.contains('select-option')) {
              hasVisible = true;
              break;
            }
            nextEl = nextEl.nextElementSibling;
          }
          groupLabel.style.display = hasVisible ? '' : 'none';
        });
      });
      
      searchInput.addEventListener('click', e => e.stopPropagation());
    }
  });
}

export function getSelectedValue(fieldId) {
  const select = document.getElementById(`select-${fieldId}`);
  return select?.dataset?.selectedValue || null;
}

export function resetDropdowns() {
  document.querySelectorAll('.custom-select').forEach(select => {
    const placeholder = select.querySelector('.select-placeholder');
    const valueEl = select.querySelector('.select-value');
    if (placeholder) placeholder.style.display = 'block';
    if (valueEl) {
      valueEl.style.display = 'none';
      valueEl.textContent = '';
    }
    select.dataset.selectedValue = '';
    select.querySelectorAll('.select-option').forEach(o => o.classList.remove('selected'));
  });
}
