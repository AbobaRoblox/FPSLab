const fs = require('fs');

let content = fs.readFileSync('c:/Users/afoni/Downloads/FPSLab/assets/icons.svg', 'utf8');

// Replace CPU icon with a more detailed processor
content = content.replace(
  /<symbol id="icon-cpu".*?<\/symbol>/s,
  `<symbol id="icon-cpu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
    <rect x="9" y="9" width="6" height="6"></rect>
    <line x1="9" y1="1" x2="9" y2="4"></line>
    <line x1="15" y1="1" x2="15" y2="4"></line>
    <line x1="9" y1="20" x2="9" y2="23"></line>
    <line x1="15" y1="20" x2="15" y2="23"></line>
    <line x1="20" y1="9" x2="23" y2="9"></line>
    <line x1="20" y1="14" x2="23" y2="14"></line>
    <line x1="1" y1="9" x2="4" y2="9"></line>
    <line x1="1" y1="14" x2="4" y2="14"></line>
  </symbol>`
);

// Replace GPU icon with a more normal PC GPU (with fans)
content = content.replace(
  /<symbol id="icon-gpu".*?<\/symbol>/s,
  `<symbol id="icon-gpu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2"></rect>
    <path d="M6 19v2"></path>
    <path d="M10 19v2"></path>
    <path d="M14 19v2"></path>
    <path d="M18 19v2"></path>
    <circle cx="7.5" cy="12" r="3.5"></circle>
    <circle cx="16.5" cy="12" r="3.5"></circle>
    <path d="M7.5 8.5v7"></path>
    <path d="M16.5 8.5v7"></path>
  </symbol>`
);

fs.writeFileSync('c:/Users/afoni/Downloads/FPSLab/assets/icons.svg', content);
