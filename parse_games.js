const fs = require('fs');

const moreGames = [
  { id: 'minecraft', title: 'Minecraft', genre: 'Sandbox', year: 2011, engine: 'LWJGL', coverImage: 'https://cdn2.unrealengine.com/mc-logo-1920x1080-60b540f2b2e8.jpg', description: 'Explore your own unique world, survive the night, and create anything you can imagine!', dlss: false, fsr: false, xess: false, rt: true, fg: false, minReqs: { cpu: 'Intel Core i3-3210', gpu: 'Intel HD Graphics 4000', ram: '4 GB', storage: '1 GB', os: 'Windows 10' }, recReqs: { cpu: 'Intel Core i5-4690', gpu: 'NVIDIA GeForce 700 Series', ram: '8 GB', storage: '4 GB SSD', os: 'Windows 10' }, baseFps: 250, weight: 0.2 },
  { id: 'valorant', title: 'VALORANT', genre: 'Shooter', year: 2020, engine: 'Unreal Engine 4', coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg', description: 'Blend your style and experience on a global, competitive stage.', dlss: false, fsr: false, xess: false, rt: false, fg: false, minReqs: { cpu: 'Intel Core 2 Duo E8400', gpu: 'Intel HD 4000', ram: '4 GB', storage: '20 GB', os: 'Windows 10' }, recReqs: { cpu: 'Intel Core i5-9400F', gpu: 'NVIDIA GTX 1050 Ti', ram: '8 GB', storage: '20 GB SSD', os: 'Windows 10' }, baseFps: 240, weight: 0.25 },
  { id: 'fortnite', title: 'Fortnite', genre: 'Battle Royale', year: 2017, engine: 'Unreal Engine 5', coverImage: 'https://cdn2.unrealengine.com/fortnite-key-art-1920x1080-163f538ee591.jpg', description: 'Build and battle in this ever-evolving world.', dlss: true, fsr: true, xess: false, rt: true, fg: true, minReqs: { cpu: 'Intel Core i3-3225', gpu: 'Intel HD 4000', ram: '8 GB', storage: '30 GB', os: 'Windows 10' }, recReqs: { cpu: 'Intel Core i5-7300U', gpu: 'NVIDIA GTX 960', ram: '16 GB', storage: '30 GB SSD', os: 'Windows 10/11' }, baseFps: 160, weight: 0.4 },
  { id: 'league-of-legends', title: 'League of Legends', genre: 'MOBA', year: 2009, engine: 'Custom', coverImage: 'https://cdn2.unrealengine.com/lol-banner-1920x1080-1e5b8d697843.jpg', description: 'League of Legends is a team-based strategy game where two teams of five powerful champions face off to destroy the other’s base.', dlss: false, fsr: false, xess: false, rt: false, fg: false, minReqs: { cpu: 'Intel Core i3-530', gpu: 'Intel HD 4600', ram: '4 GB', storage: '16 GB', os: 'Windows 10' }, recReqs: { cpu: 'Intel Core i5-3300', gpu: 'NVIDIA GeForce 560', ram: '8 GB', storage: '16 GB SSD', os: 'Windows 10' }, baseFps: 300, weight: 0.15 },
  { id: 'call-of-duty-warzone', title: 'Call of Duty: Warzone', genre: 'Shooter', year: 2020, engine: 'IW Engine', coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1962660/header.jpg', description: 'Welcome to Warzone, the massive free-to-play combat arena.', dlss: true, fsr: true, xess: false, rt: false, fg: true, minReqs: { cpu: 'Intel Core i3-4340', gpu: 'NVIDIA GTX 1650', ram: '8 GB', storage: '175 GB', os: 'Windows 10' }, recReqs: { cpu: 'Intel Core i5-2500K', gpu: 'NVIDIA GTX 1060', ram: '12 GB', storage: '175 GB SSD', os: 'Windows 10' }, baseFps: 100, weight: 0.8 },
  { id: 'horizon-forbidden-west', title: 'Horizon Forbidden West', genre: 'Action-Adventure', year: 2024, engine: 'Decima', coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2420110/header.jpg', description: 'Brave an expansive open world – discover distant lands, new enemies, rich cultures and striking characters.', dlss: true, fsr: true, xess: true, rt: false, fg: true, minReqs: { cpu: 'Intel Core i3-8100', gpu: 'NVIDIA GTX 1650', ram: '16 GB', storage: '150 GB SSD', os: 'Windows 10' }, recReqs: { cpu: 'Intel Core i5-8600', gpu: 'NVIDIA RTX 3060', ram: '16 GB', storage: '150 GB SSD', os: 'Windows 10' }, baseFps: 60, weight: 1.2 },
  { id: 'baldurs-gate-3', title: 'Baldur\'s Gate 3', genre: 'RPG', year: 2023, engine: 'Divinity Engine 4.0', coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg', description: 'Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal.', dlss: true, fsr: true, xess: false, rt: false, fg: false, minReqs: { cpu: 'Intel Core i5-4690', gpu: 'NVIDIA GTX 970', ram: '8 GB', storage: '150 GB SSD', os: 'Windows 10' }, recReqs: { cpu: 'Intel Core i7-8700K', gpu: 'NVIDIA RTX 2060 Super', ram: '16 GB', storage: '150 GB SSD', os: 'Windows 10' }, baseFps: 60, weight: 1.15 },
  { id: 'rust', title: 'Rust', genre: 'Survival', year: 2018, engine: 'Unity', coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/252490/header.jpg', description: 'The only aim in Rust is to survive.', dlss: true, fsr: true, xess: false, rt: false, fg: false, minReqs: { cpu: 'Intel Core i7-3770', gpu: 'NVIDIA GTX 670', ram: '10 GB', storage: '25 GB SSD', os: 'Windows 10' }, recReqs: { cpu: 'Intel Core i7-4790K', gpu: 'NVIDIA GTX 980', ram: '16 GB', storage: '25 GB SSD', os: 'Windows 10' }, baseFps: 70, weight: 0.9 }
];

const gamesPath = 'c:/Users/afoni/Downloads/FPSLab/js/data/games.js';
let content = fs.readFileSync(gamesPath, 'utf8');

// The file ends with an array "];" followed by some functions.
// We will insert our games right before the "];".
const arrayEndIndex = content.lastIndexOf('];');

let newGamesString = '';
for (const game of moreGames) {
  // Only add if not already present
  if (!content.includes(game.id)) {
    newGamesString += '  ,\n  ' + JSON.stringify(game, null, 2).replace(/\n/g, '\n  ').replace(/\"/g, "'").replace(/'([a-zA-Z0-9_]+)':/g, '$1:') + '\n';
  }
}

if (newGamesString) {
  content = content.substring(0, arrayEndIndex) + newGamesString + content.substring(arrayEndIndex);
  fs.writeFileSync(gamesPath, content);
  console.log('Successfully added more games to games.js');
} else {
  console.log('No new games to add.');
}
