const fs = require('fs');
const path = 'c:/Users/afoni/Downloads/FPSLab/js/data/games.js';
const txt = fs.readFileSync(path, 'utf8');

const marker = "  ,\r\n  {\r\n    id: 'game-generated-1',";
const unixMarker = "  ,\n  {\n    id: 'game-generated-1',";

let index = txt.indexOf(marker);
if (index === -1) {
    index = txt.indexOf(unixMarker);
}

if (index !== -1) {
    const newTxt = txt.substring(0, index) + '\n];\n\nexport function getGameBySlug(slug) {\n  return games.find(g => g.id === slug);\n}\n\nexport function getGenres() {\n  return [...new Set(games.map(g => g.genre))].sort();\n}\n';
    fs.writeFileSync(path, newTxt);
    console.log("Successfully removed dummy games.");
} else {
    console.log("Marker not found.");
}
