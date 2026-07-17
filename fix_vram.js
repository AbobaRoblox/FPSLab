const fs = require('fs');

const hardwarePath = 'c:/Users/afoni/Downloads/FPSLab/js/data/hardware.js';
let content = fs.readFileSync(hardwarePath, 'utf8');

// The VRAM is hardcoded as vram: 8. We need to parse gpus and fix it.
let rawArrays = content.substring(0, content.indexOf('export const ramOptions'));
let tempCode = rawArrays.replace(/export const cpus/g, 'var cpus').replace(/export const gpus/g, 'var gpus');
eval(tempCode);

gpus = gpus.map(g => {
  let vram = 8;
  const name = g.id.toLowerCase();
  
  if (name.includes('4090') || name.includes('3090') || name.includes('7900xtx')) vram = 24;
  else if (name.includes('7900xt') || name.includes('7900gre') || name.includes('6950xt') || name.includes('4080')) vram = 16;
  else if (name.includes('6900xt') || name.includes('6800') || name.includes('4070ti') || name.includes('7800xt') || name.includes('a770')) vram = 16;
  else if (name.includes('4070') || name.includes('6700') || name.includes('7700xt') || name.includes('3080ti') || name.includes('3060')) vram = 12; // 3080ti is 12, 3060 is 12
  else if (name.includes('3080')) vram = 10;
  else if (name.includes('1080ti')) vram = 11;
  else if (name.includes('1060')) vram = 6;
  else if (name.includes('1650') || name.includes('6400') || name.includes('6500xt') || name.includes('1050ti')) vram = 4;
  else if (name.includes('1050')) vram = 2;
  
  return { ...g, vram: vram };
});

let otherContent = content.substring(content.indexOf('export const ramOptions'));
const newContent = `export const cpus = ${JSON.stringify(cpus, null, 2).replace(/\"/g, "'")};

export const gpus = ${JSON.stringify(gpus, null, 2).replace(/\"/g, "'")};

${otherContent}`;

fs.writeFileSync(hardwarePath, newContent);
console.log('VRAM fixed successfully!');
