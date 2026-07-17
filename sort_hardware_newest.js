const fs = require('fs');
const hardwarePath = 'c:/Users/afoni/Downloads/FPSLab/js/data/hardware.js';
let content = fs.readFileSync(hardwarePath, 'utf8');

let rawArrays = content.substring(0, content.indexOf('export const ramOptions'));
let tempCode = rawArrays.replace(/export const cpus/g, 'var cpus').replace(/export const gpus/g, 'var gpus');
eval(tempCode);

function getGpuGenerationScore(name) {
  name = name.toLowerCase();
  // NVIDIA
  if (name.includes('rtx 50')) return 5000;
  if (name.includes('rtx 40')) return 4000;
  if (name.includes('rtx 30')) return 3000;
  if (name.includes('rtx 20')) return 2000;
  if (name.includes('gtx 16')) return 1600;
  if (name.includes('gtx 10')) return 1000;
  
  // AMD
  if (name.includes('rx 9')) return 4500; // Roughly aligns with RTX 50/40 timeline
  if (name.includes('rx 7')) return 4000;
  if (name.includes('rx 6')) return 3000;
  if (name.includes('rx 5') && name.length > 8) return 2000; // e.g. RX 5700
  if (name.includes('rx 5')) return 1600; // e.g. RX 580
  if (name.includes('rx 4')) return 1500;
  
  // Intel
  if (name.includes('arc b')) return 3500;
  if (name.includes('arc a')) return 2500;
  
  return 0;
}

function getCpuGenerationScore(name) {
  name = name.toLowerCase();
  // Intel
  if (name.includes('14900') || name.includes('14700') || name.includes('14600') || name.includes('14400') || name.includes('14100')) return 1400;
  if (name.includes('13900') || name.includes('13700') || name.includes('13600') || name.includes('13400') || name.includes('13100')) return 1300;
  if (name.includes('12900') || name.includes('12700') || name.includes('12600') || name.includes('12400') || name.includes('12100')) return 1200;
  if (name.includes('11900') || name.includes('11700') || name.includes('11600') || name.includes('11400')) return 1100;
  if (name.includes('10900') || name.includes('10700') || name.includes('10600') || name.includes('10400') || name.includes('10100')) return 1000;
  if (name.includes('9900') || name.includes('9700') || name.includes('9600') || name.includes('9400')) return 900;
  if (name.includes('8700') || name.includes('8600') || name.includes('8400') || name.includes('8100')) return 800;
  if (name.includes('7700k') || name.includes('7600k') || name.includes('7400')) return 700;
  
  // AMD Ryzen
  if (name.includes('ryzen') && name.includes(' 9')) return 1400; // e.g. Ryzen 9 9950X
  if (name.includes('ryzen') && name.includes(' 7') && (name.includes('7800') || name.includes('7900') || name.includes('7950'))) return 1300; 
  if (name.includes('ryzen') && name.includes(' 7')) return 1300; // Simplified
  if (name.includes('ryzen') && name.includes(' 5')) return 1100;
  if (name.match(/ryzen [3579] 9\d{3}/)) return 1400; // Ryzen 9000
  if (name.match(/ryzen [3579] 8\d{3}/)) return 1350; // Ryzen 8000
  if (name.match(/ryzen [3579] 7\d{3}/)) return 1300; // Ryzen 7000
  if (name.match(/ryzen [3579] 5\d{3}/)) return 1100; // Ryzen 5000
  if (name.match(/ryzen [3579] 3\d{3}/)) return 900;  // Ryzen 3000
  if (name.match(/ryzen [3579] 2\d{3}/)) return 800;  // Ryzen 2000
  if (name.match(/ryzen [3579] 1\d{3}/)) return 700;  // Ryzen 1000
  
  return 0;
}

// Sort logic: first by generation (newest), then by score (most powerful) within that generation
gpus.sort((a, b) => {
  const genA = getGpuGenerationScore(a.name);
  const genB = getGpuGenerationScore(b.name);
  if (genA !== genB) return genB - genA; // Newest generation first
  return b.score - a.score; // Powerful first within generation
});

cpus.sort((a, b) => {
  // Try regex for explicit generation first if possible
  const genA = getCpuGenerationScore(a.name);
  const genB = getCpuGenerationScore(b.name);
  if (genA !== genB) return genB - genA;
  return b.score - a.score;
});

let otherContent = content.substring(content.indexOf('export const ramOptions'));
const newContent = `export const cpus = ${JSON.stringify(cpus, null, 2).replace(/\"/g, "'")};

export const gpus = ${JSON.stringify(gpus, null, 2).replace(/\"/g, "'")};

${otherContent}`;

fs.writeFileSync(hardwarePath, newContent);
console.log('Successfully sorted hardware by newest generation first!');
