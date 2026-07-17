const fs = require('fs');

const hardwarePath = 'c:/Users/afoni/Downloads/FPSLab/js/data/hardware.js';
let content = fs.readFileSync(hardwarePath, 'utf8');

// Extract arrays using eval (safe here since we control the file)
// First, strip exports
let rawArrays = content.substring(0, content.indexOf('export const ramOptions'));
let tempCode = rawArrays.replace(/export const cpus/g, 'var cpus').replace(/export const gpus/g, 'var gpus');
// We just need to evaluate to get the objects
// Let's manually parse it or just use regex to insert "score: X, " into each object

// GPU Scores (Roughly based on TechPowerUp / Tom's Hardware 1440p ultra relative performance)
// Anchor: 4090 = 100
const gpuScores = {
  'rtx4090': 100, 'rtx4080s': 78, 'rtx4080': 75, 'rtx4070tis': 65, 'rtx4070ti': 58, 'rtx4070s': 52, 'rtx4070': 45, 'rtx4060ti': 33, 'rtx4060': 26, 'rtx4050': 18,
  'rtx3090ti': 63, 'rtx3090': 56, 'rtx3080ti': 53, 'rtx3080': 48, 'rtx3070ti': 38, 'rtx3070': 35, 'rtx3060ti': 29, 'rtx3060': 21, 'rtx3050': 13,
  'rtx2080ti': 35, 'rtx2080s': 28, 'rtx2080': 26, 'rtx2070s': 24, 'rtx2070': 21, 'rtx2060s': 19, 'rtx2060': 16,
  'gtx1080ti': 22, 'gtx1080': 16, 'gtx1070ti': 14, 'gtx1070': 12, 'gtx1660ti': 13, 'gtx1660s': 12, 'gtx1660': 10, 'gtx1060': 8, 'gtx1650': 6, 'gtx1050ti': 4, 'gtx1050': 3,
  'rx7900xtx': 80, 'rx7900xt': 68, 'rx7900gre': 55, 'rx7800xt': 48, 'rx7700xt': 42, 'rx7600xt': 28, 'rx7600': 26,
  'rx6950xt': 63, 'rx6900xt': 56, 'rx6800xt': 52, 'rx6800': 44, 'rx6750xt': 36, 'rx6700xt': 33, 'rx6700': 29, 'rx6650xt': 26, 'rx6600xt': 24, 'rx6600': 20, 'rx6500xt': 9, 'rx6400': 7,
  'rx5700xt': 24, 'rx5700': 21, 'rx5600xt': 18, 'rx5500xt': 11, 'rx580': 9, 'rx570': 7,
  'a770': 22, 'a750': 19, 'a580': 16, 'a380': 7, 'a310': 4,
  'b580': 28, 'b570': 24
};

// CPU Scores (Gaming performance relative to 7800X3D = 100)
const cpuScores = {
  'r7-7800x3d': 100, 'r9-7950x3d': 98, 'r9-7900x3d': 92, 'r7-9800x3d': 105, 'r7-5800x3d': 82, 'r7-5700x3d': 78,
  'i9-14900k': 96, 'i9-14900f': 94, 'i7-14700k': 93, 'i5-14600k': 88, 'i5-14400': 72, 'i5-14400f': 72, 'i3-14100': 60,
  'i9-13900k': 94, 'i7-13700k': 91, 'i5-13600k': 86, 'i5-13400': 70, 'i5-13400f': 70, 'i3-13100': 58,
  'i9-12900k': 85, 'i7-12700k': 80, 'i5-12600k': 75, 'i5-12400': 62, 'i5-12400f': 62, 'i3-12100': 52,
  'i9-11900k': 70, 'i7-11700k': 68, 'i5-11400': 55, 'i9-10900k': 65, 'i7-10700k': 60, 'i5-10400': 48, 'i3-10100': 40, 'i3-10100f': 40,
  'r9-9950x': 92, 'r9-9900x': 89, 'r7-9700x': 85, 'r5-9600x': 82,
  'r9-7950x': 86, 'r9-7900x': 84, 'r7-7700x': 82, 'r7-7700': 80, 'r5-7600x': 78, 'r5-7600': 75, 'r5-7500f': 73,
  'r9-5950x': 75, 'r9-5900x': 74, 'r7-5800x': 70, 'r5-5600x': 65, 'r5-5600': 63, 'r5-5500': 55,
  'r9-3950x': 58, 'r9-3900x': 56, 'r7-3700x': 52, 'r5-3600': 48, 'r3-3300x': 42, 'r3-3100': 38,
  'core-ultra-9': 90, 'core-ultra-7': 85, 'core-ultra-5': 78,
  'tr-7980x': 85, 'tr-7970x': 82, 'tr-7960x': 80, 'tr-3990x': 60, 'tr-3970x': 58, 'tr-3960x': 56
};

// Evaluate arrays
eval(tempCode);

// Add scores
cpus = cpus.map(c => {
  let sc = cpuScores[c.id.toLowerCase()];
  if (!sc) {
    // fallback based on tier
    sc = c.tier * 8 + 10;
  }
  return { ...c, score: sc };
});

gpus = gpus.map(g => {
  let sc = gpuScores[g.id.toLowerCase()];
  if (!sc) {
    sc = g.tier * 8;
  }
  return { ...g, score: sc };
});

let otherContent = content.substring(content.indexOf('export const ramOptions'));

const newContent = `export const cpus = ${JSON.stringify(cpus, null, 2).replace(/\"/g, "'")};

export const gpus = ${JSON.stringify(gpus, null, 2).replace(/\"/g, "'")};

${otherContent}`;

fs.writeFileSync(hardwarePath, newContent);
console.log('Scores added successfully!');
