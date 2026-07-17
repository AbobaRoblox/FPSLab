const fs = require('fs');

const data = `
### RTX 50 (Blackwell)
* RTX 5050
* RTX 5060
* RTX 5060 Ti
* RTX 5070
* RTX 5070 Ti
* RTX 5080
* RTX 5090

### RTX 40 (Ada Lovelace)
* RTX 4050
* RTX 4060
* RTX 4060 Ti
* RTX 4070
* RTX 4070 SUPER
* RTX 4070 Ti
* RTX 4070 Ti SUPER
* RTX 4080
* RTX 4080 SUPER
* RTX 4090

### RTX 30 (Ampere)
* RTX 3050
* RTX 3060
* RTX 3060 Ti
* RTX 3070
* RTX 3070 Ti
* RTX 3080
* RTX 3080 Ti
* RTX 3090
* RTX 3090 Ti

### RTX 20 (Turing)
* RTX 2060
* RTX 2060 SUPER
* RTX 2070
* RTX 2070 SUPER
* RTX 2080
* RTX 2080 SUPER
* RTX 2080 Ti

### GTX
* GTX 1650
* GTX 1660
* GTX 1660 SUPER
* GTX 1660 Ti
* GTX 1050
* GTX 1050 Ti
* GTX 1060
* GTX 1070
* GTX 1070 Ti
* GTX 1080
* GTX 1080 Ti

### Radeon RX 9000
* RX 9060
* RX 9060 XT
* RX 9070
* RX 9070 XT

### Radeon RX 7000
* RX 7600
* RX 7600 XT
* RX 7700 XT
* RX 7800 XT
* RX 7900 GRE
* RX 7900 XT
* RX 7900 XTX

### Radeon RX 6000
* RX 6400
* RX 6500 XT
* RX 6600
* RX 6600 XT
* RX 6650 XT
* RX 6700
* RX 6700 XT
* RX 6750 XT
* RX 6800
* RX 6800 XT
* RX 6900 XT
* RX 6950 XT

### Radeon RX 5000
* RX 5500 XT
* RX 5600 XT
* RX 5700
* RX 5700 XT

### Arc B (Battlemage)
* Arc B570
* Arc B580

### Arc A (Alchemist)
* Arc A310
* Arc A380
* Arc A580
* Arc A750
* Arc A770

### Core Ultra
* Core Ultra 5
* Core Ultra 7
* Core Ultra 9

### Core i3
* i3-10100
* i3-12100
* i3-13100
* i3-14100

### Core i5
* i5-10400
* i5-11400
* i5-12400
* i5-12600K
* i5-13400
* i5-13600K
* i5-14400
* i5-14600K

### Core i7
* i7-10700K
* i7-11700K
* i7-12700K
* i7-13700K
* i7-14700K

### Core i9
* i9-10900K
* i9-11900K
* i9-12900K
* i9-13900K
* i9-14900K

### Ryzen 3
* Ryzen 3 3100
* Ryzen 3 3300X
* Ryzen 3 4100
* Ryzen 3 5300G

### Ryzen 5
* Ryzen 5 3600
* Ryzen 5 5500
* Ryzen 5 5600
* Ryzen 5 5600X
* Ryzen 5 7500F
* Ryzen 5 7600
* Ryzen 5 7600X
* Ryzen 5 9600X

### Ryzen 7
* Ryzen 7 3700X
* Ryzen 7 5800X
* Ryzen 7 5700X3D
* Ryzen 7 5800X3D
* Ryzen 7 7700
* Ryzen 7 7700X
* Ryzen 7 7800X3D
* Ryzen 7 9700X
* Ryzen 7 9800X3D

### Ryzen 9
* Ryzen 9 3900X
* Ryzen 9 3950X
* Ryzen 9 5900X
* Ryzen 9 5950X
* Ryzen 9 7900X
* Ryzen 9 7950X
* Ryzen 9 7900X3D
* Ryzen 9 7950X3D
* Ryzen 9 9900X
* Ryzen 9 9950X
* Ryzen 9 9950X3D

### Threadripper
* Threadripper 3960X
* Threadripper 3970X
* Threadripper 3990X
* Threadripper 7960X
* Threadripper 7970X
* Threadripper 7980X
`;

let gpus = [];
let cpus = [];

const lines = data.split('\n');
let mode = ''; 
let brand = '';

for (let line of lines) {
  if (line.includes('### RTX') || line.includes('### GTX')) {
    mode = 'gpu'; brand = 'NVIDIA';
  } else if (line.includes('### Radeon')) {
    mode = 'gpu'; brand = 'AMD';
  } else if (line.includes('### Arc')) {
    mode = 'gpu'; brand = 'Intel';
  } else if (line.includes('### Core')) {
    mode = 'cpu'; brand = 'Intel';
  } else if (line.includes('### Ryzen') || line.includes('### Threadripper')) {
    mode = 'cpu'; brand = 'AMD';
  } else if (line.startsWith('* ')) {
    const rawName = line.replace('* ', '').trim();
    let id = rawName.replace(/ /g, '-').replace('SUPER', 'S').toLowerCase();
    
    if (brand === 'NVIDIA') {
      id = rawName.replace(/ /g, '').replace('SUPER', 'S').toLowerCase();
      let tier = 5;
      if (rawName.includes('50') || rawName.includes('60')) tier = 3;
      if (rawName.includes('70')) tier = 6;
      if (rawName.includes('80')) tier = 8;
      if (rawName.includes('90')) tier = 10;
      gpus.push({ id, name: `${brand} ${rawName}`, brand, vram: 8, tier });
    } else if (brand === 'AMD' && mode === 'gpu') {
      id = rawName.replace(/ /g, '').toLowerCase();
      let tier = 5;
      if (rawName.includes('600')) tier = 4;
      if (rawName.includes('700')) tier = 6;
      if (rawName.includes('800')) tier = 8;
      if (rawName.includes('900')) tier = 9;
      gpus.push({ id, name: `${brand} ${rawName}`, brand, vram: 8, tier });
    } else if (brand === 'Intel' && mode === 'gpu') {
      id = rawName.replace('Arc ', '').replace(/ /g, '').toLowerCase();
      gpus.push({ id, name: `${brand} ${rawName}`, brand, vram: 8, tier: 4 });
    } else if (brand === 'Intel' && mode === 'cpu') {
      if (rawName.includes('Ultra')) {
        id = rawName.replace(/ /g, '-').toLowerCase();
      } else {
        id = rawName;
      }
      let tier = 5;
      if (rawName.includes('i3')) tier = 2;
      if (rawName.includes('i5')) tier = 4;
      if (rawName.includes('i7')) tier = 7;
      if (rawName.includes('i9')) tier = 9;
      cpus.push({ id, name: `${brand} ${rawName}`, brand, tier });
    } else if (brand === 'AMD' && mode === 'cpu') {
      id = rawName.replace('Ryzen 3 ', 'r3-').replace('Ryzen 5 ', 'r5-').replace('Ryzen 7 ', 'r7-').replace('Ryzen 9 ', 'r9-').replace('Threadripper ', 'tr-');
      let tier = 5;
      if (rawName.includes('Ryzen 3')) tier = 2;
      if (rawName.includes('Ryzen 5')) tier = 4;
      if (rawName.includes('Ryzen 7')) tier = 7;
      if (rawName.includes('Ryzen 9')) tier = 9;
      if (rawName.includes('Threadripper')) tier = 10;
      cpus.push({ id, name: `${brand} ${rawName}`, brand, tier });
    }
  }
}

// read hardware.js
const hardwarePath = 'c:/Users/afoni/Downloads/FPSLab/js/data/hardware.js';
let currentHardware = fs.readFileSync(hardwarePath, 'utf8');
let otherContent = currentHardware.substring(currentHardware.indexOf('export const ramOptions'));

const newContent = `export const cpus = ${JSON.stringify(cpus, null, 2).replace(/\"/g, "'")};

export const gpus = ${JSON.stringify(gpus, null, 2).replace(/\"/g, "'")};

${otherContent}`;

fs.writeFileSync(hardwarePath, newContent);
console.log('Successfully updated hardware.js');
