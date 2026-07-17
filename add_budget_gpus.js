const fs = require('fs');
const hardwarePath = 'c:/Users/afoni/Downloads/FPSLab/js/data/hardware.js';
let content = fs.readFileSync(hardwarePath, 'utf8');

let rawArrays = content.substring(0, content.indexOf('export const ramOptions'));
let tempCode = rawArrays.replace(/export const cpus/g, 'var cpus').replace(/export const gpus/g, 'var gpus');
eval(tempCode);

const newGpus = [
  { id: 'gtx1650s', name: 'NVIDIA GTX 1650 SUPER', brand: 'NVIDIA', vram: 4, score: 7, tier: 2 },
  { id: 'rx480', name: 'AMD RX 480', brand: 'AMD', vram: 8, score: 8, tier: 2 },
  { id: 'rx470', name: 'AMD RX 470', brand: 'AMD', vram: 4, score: 7, tier: 2 },
  { id: 'rx560', name: 'AMD RX 560', brand: 'AMD', vram: 4, score: 5, tier: 1 },
  { id: 'rx550', name: 'AMD RX 550', brand: 'AMD', vram: 2, score: 3, tier: 1 }
];

for (const g of newGpus) {
  if (!gpus.find(existing => existing.id === g.id)) {
    gpus.push(g);
  }
}

let otherContent = content.substring(content.indexOf('export const ramOptions'));
const newContent = `export const cpus = ${JSON.stringify(cpus, null, 2).replace(/\"/g, "'")};

export const gpus = ${JSON.stringify(gpus, null, 2).replace(/\"/g, "'")};

${otherContent}`;

fs.writeFileSync(hardwarePath, newContent);
console.log('Successfully added missing GPUs!');
