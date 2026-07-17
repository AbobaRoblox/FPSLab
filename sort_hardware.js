const fs = require('fs');
const hardwarePath = 'c:/Users/afoni/Downloads/FPSLab/js/data/hardware.js';
let content = fs.readFileSync(hardwarePath, 'utf8');

let rawArrays = content.substring(0, content.indexOf('export const ramOptions'));
let tempCode = rawArrays.replace(/export const cpus/g, 'var cpus').replace(/export const gpus/g, 'var gpus');
eval(tempCode);

// Sort GPUs and CPUs by score descending
gpus.sort((a, b) => b.score - a.score);
cpus.sort((a, b) => b.score - a.score);

let otherContent = content.substring(content.indexOf('export const ramOptions'));
const newContent = `export const cpus = ${JSON.stringify(cpus, null, 2).replace(/\"/g, "'")};

export const gpus = ${JSON.stringify(gpus, null, 2).replace(/\"/g, "'")};

${otherContent}`;

fs.writeFileSync(hardwarePath, newContent);
console.log('Successfully sorted CPUs and GPUs by score (most powerful first)!');
