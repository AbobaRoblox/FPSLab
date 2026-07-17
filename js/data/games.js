// FPSLab — Games Database

export const games = [
  {
    id: 'cyberpunk-2077',
    title: 'Cyberpunk 2077',
    genre: 'RPG',
    year: 2020,
    engine: 'REDengine 4',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg',
    description: 'Cyberpunk 2077 is an open-world, action-adventure RPG set in the megalopolis of Night City. You play as V, a mercenary outlaw going after a one-of-a-kind implant that is the key to immortality.',
    dlss: true, fsr: true, xess: false, rt: true, fg: true,
    minReqs: { cpu: 'Intel Core i5-3570K', gpu: 'NVIDIA GTX 970', ram: '8 GB', storage: '70 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-12700', gpu: 'NVIDIA RTX 2060', ram: '16 GB', storage: '70 GB SSD', os: 'Windows 10/11' },
    baseFps: 55, weight: 1.3
  },
  {
    id: 'red-dead-redemption-2',
    title: 'Red Dead Redemption 2',
    genre: 'Action-Adventure',
    year: 2019,
    engine: 'RAGE',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg',
    description: 'Winner of over 175 Game of the Year Awards, Red Dead Redemption 2 is an epic tale of life in America at the dawn of the modern age.',
    dlss: true, fsr: true, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i5-2500K', gpu: 'NVIDIA GTX 770', ram: '8 GB', storage: '150 GB', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-4770K', gpu: 'NVIDIA GTX 1060', ram: '12 GB', storage: '150 GB SSD', os: 'Windows 10' },
    baseFps: 60, weight: 1.2
  },
  {
    id: 'elden-ring',
    title: 'Elden Ring',
    genre: 'Action RPG',
    year: 2022,
    engine: 'Custom FromSoftware',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg',
    description: 'THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.',
    dlss: true, fsr: true, xess: false, rt: true, fg: false,
    minReqs: { cpu: 'Intel Core i5-8400', gpu: 'NVIDIA GTX 1060', ram: '12 GB', storage: '60 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-8700K', gpu: 'NVIDIA RTX 3060 Ti', ram: '16 GB', storage: '60 GB SSD', os: 'Windows 11' },
    baseFps: 58, weight: 1.15
  },
  {
    id: 'hogwarts-legacy',
    title: 'Hogwarts Legacy',
    genre: 'Action RPG',
    year: 2023,
    engine: 'Unreal Engine 4',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/990080/header.jpg',
    description: 'Hogwarts Legacy is an open-world action RPG set in the world first introduced in the Harry Potter books.',
    dlss: true, fsr: true, xess: true, rt: true, fg: true,
    minReqs: { cpu: 'Intel Core i5-8400', gpu: 'NVIDIA GTX 960', ram: '16 GB', storage: '85 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-10700K', gpu: 'NVIDIA RTX 3080', ram: '32 GB', storage: '85 GB SSD', os: 'Windows 10' },
    baseFps: 50, weight: 1.35
  },
  {
    id: 'starfield',
    title: 'Starfield',
    genre: 'RPG',
    year: 2023,
    engine: 'Creation Engine 2',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1716740/header.jpg',
    description: 'Starfield is the first new universe in over 25 years from Bethesda Game Studios. Explore the vastness of space.',
    dlss: true, fsr: true, xess: true, rt: false, fg: false,
    minReqs: { cpu: 'AMD Ryzen 5 2600X', gpu: 'NVIDIA GTX 1070 Ti', ram: '16 GB', storage: '125 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'AMD Ryzen 5 3600X', gpu: 'NVIDIA RTX 2080', ram: '16 GB', storage: '125 GB SSD', os: 'Windows 10' },
    baseFps: 48, weight: 1.4
  },
  {
    id: 'baldurs-gate-3',
    title: "Baldur's Gate 3",
    genre: 'RPG',
    year: 2023,
    engine: 'Divinity 4.0',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg',
    description: 'Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival.',
    dlss: true, fsr: true, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i5-4690', gpu: 'NVIDIA GTX 970', ram: '8 GB', storage: '150 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-8700K', gpu: 'NVIDIA RTX 3060 Ti', ram: '16 GB', storage: '150 GB SSD', os: 'Windows 10' },
    baseFps: 65, weight: 1.1
  },
  {
    id: 'alan-wake-2',
    title: 'Alan Wake 2',
    genre: 'Survival Horror',
    year: 2023,
    engine: 'Northlight Engine',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/108710/header.jpg',
    description: 'Alan Wake 2 is the long-awaited sequel that pushes the boundaries of storytelling in games.',
    dlss: true, fsr: true, xess: true, rt: true, fg: true,
    minReqs: { cpu: 'Intel Core i5-11400', gpu: 'NVIDIA RTX 2060', ram: '16 GB', storage: '90 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-12700', gpu: 'NVIDIA RTX 4070', ram: '16 GB', storage: '90 GB SSD', os: 'Windows 10' },
    baseFps: 38, weight: 1.6
  },
  {
    id: 'spider-man-remastered',
    title: "Marvel's Spider-Man Remastered",
    genre: 'Action-Adventure',
    year: 2022,
    engine: 'Insomniac Engine',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1817070/header.jpg',
    description: 'Experience the rise of Miles Morales as the new hero masters incredible, explosive new powers to become his own Spider-Man.',
    dlss: true, fsr: true, xess: false, rt: true, fg: false,
    minReqs: { cpu: 'Intel Core i3-4160', gpu: 'NVIDIA GTX 950', ram: '8 GB', storage: '75 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i5-11400', gpu: 'NVIDIA RTX 3070', ram: '16 GB', storage: '75 GB SSD', os: 'Windows 10' },
    baseFps: 75, weight: 0.95
  },
  {
    id: 'god-of-war-ragnarok',
    title: 'God of War Ragnarök',
    genre: 'Action-Adventure',
    year: 2024,
    engine: 'Custom SIE Engine',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/header.jpg',
    description: 'Embark on an epic and heartfelt journey as Kratos and Atreus struggle with holding on and letting go.',
    dlss: true, fsr: true, xess: true, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i5-8600', gpu: 'NVIDIA GTX 1070', ram: '16 GB', storage: '190 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i5-11600K', gpu: 'NVIDIA RTX 3060', ram: '16 GB', storage: '190 GB SSD', os: 'Windows 10' },
    baseFps: 62, weight: 1.1
  },
  {
    id: 'the-witcher-3',
    title: 'The Witcher 3: Wild Hunt',
    genre: 'RPG',
    year: 2015,
    engine: 'REDengine 3',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg',
    description: 'You are Geralt of Rivia, mercenary monster slayer, on a quest to find your former apprentice in a vast open world rich with merchant cities and pirate islands.',
    dlss: true, fsr: true, xess: false, rt: true, fg: false,
    minReqs: { cpu: 'Intel Core i5-2500K', gpu: 'NVIDIA GTX 660', ram: '6 GB', storage: '50 GB', os: 'Windows 7' },
    recReqs: { cpu: 'Intel Core i7-4770', gpu: 'NVIDIA GTX 1070', ram: '8 GB', storage: '50 GB SSD', os: 'Windows 10' },
    baseFps: 72, weight: 0.9
  },
  {
    id: 'forza-horizon-5',
    title: 'Forza Horizon 5',
    genre: 'Racing',
    year: 2021,
    engine: 'ForzaTech',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/header.jpg',
    description: 'Your Ultimate Horizon Adventure awaits! Explore the vibrant open world landscapes of Mexico.',
    dlss: true, fsr: true, xess: false, rt: true, fg: false,
    minReqs: { cpu: 'Intel Core i5-4460', gpu: 'NVIDIA GTX 970', ram: '8 GB', storage: '110 GB', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i5-8400', gpu: 'NVIDIA RTX 3080', ram: '16 GB', storage: '110 GB SSD', os: 'Windows 10' },
    baseFps: 70, weight: 1.0
  },
  {
    id: 'call-of-duty-mw3',
    title: 'Call of Duty: MW III',
    genre: 'FPS',
    year: 2023,
    engine: 'IW Engine 9.0',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1938090/header.jpg',
    description: 'Call of Duty: Modern Warfare III is a first-person shooter with intense multiplayer and campaign experiences.',
    dlss: true, fsr: true, xess: true, rt: true, fg: true,
    minReqs: { cpu: 'Intel Core i5-6600', gpu: 'NVIDIA GTX 1060', ram: '8 GB', storage: '78 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-8700K', gpu: 'NVIDIA RTX 3060', ram: '16 GB', storage: '78 GB SSD', os: 'Windows 10' },
    baseFps: 80, weight: 0.85
  },
  {
    id: 'resident-evil-4-remake',
    title: 'Resident Evil 4 Remake',
    genre: 'Survival Horror',
    year: 2023,
    engine: 'RE Engine',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg',
    description: 'Survival horror at its finest. Six years have passed since the biological disaster in Raccoon City.',
    dlss: true, fsr: true, xess: true, rt: true, fg: true,
    minReqs: { cpu: 'Intel Core i5-8400', gpu: 'NVIDIA GTX 1060', ram: '12 GB', storage: '60 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-11700', gpu: 'NVIDIA RTX 3070', ram: '16 GB', storage: '60 GB SSD', os: 'Windows 10' },
    baseFps: 68, weight: 1.0
  },
  {
    id: 'ghost-of-tsushima',
    title: 'Ghost of Tsushima',
    genre: 'Action-Adventure',
    year: 2024,
    engine: 'Sucker Punch Engine',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg',
    description: 'In the late 13th century, the Mongol empire has laid waste to entire nations. Forge a new path and wage an unconventional war.',
    dlss: true, fsr: true, xess: true, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i5-8600', gpu: 'NVIDIA GTX 960', ram: '8 GB', storage: '75 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-10700K', gpu: 'NVIDIA RTX 3070', ram: '16 GB', storage: '75 GB SSD', os: 'Windows 10' },
    baseFps: 66, weight: 1.05
  },
  {
    id: 'horizon-forbidden-west',
    title: 'Horizon Forbidden West',
    genre: 'Action RPG',
    year: 2024,
    engine: 'Decima',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2420110/header.jpg',
    description: 'Join Aloy as she braves the Forbidden West – a majestic but dangerous frontier that conceals mysterious new threats.',
    dlss: true, fsr: true, xess: true, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i5-8600', gpu: 'NVIDIA GTX 1060', ram: '16 GB', storage: '150 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-9700K', gpu: 'NVIDIA RTX 3070', ram: '16 GB', storage: '150 GB SSD', os: 'Windows 10' },
    baseFps: 56, weight: 1.25
  },
  {
    id: 'gta-v',
    title: 'Grand Theft Auto V',
    genre: 'Action-Adventure',
    year: 2013,
    engine: 'RAGE',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg',
    description: 'When a young street hustler, a retired bank robber and a terrifying psychopath find themselves in trouble, they must pull off heists to survive.',
    dlss: false, fsr: false, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core 2 Quad Q6600', gpu: 'NVIDIA 9800 GT', ram: '4 GB', storage: '72 GB', os: 'Windows 7' },
    recReqs: { cpu: 'Intel Core i5-3470', gpu: 'NVIDIA GTX 660', ram: '8 GB', storage: '72 GB', os: 'Windows 10' },
    baseFps: 110, weight: 0.5
  },
  {
    id: 'black-myth-wukong',
    title: 'Black Myth: Wukong',
    genre: 'Action RPG',
    year: 2024,
    engine: 'Unreal Engine 5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg',
    description: 'An action RPG rooted in Chinese mythology. The story is based on Journey to the West, one of the Four Great Classical Novels of Chinese literature.',
    dlss: true, fsr: true, xess: true, rt: true, fg: true,
    minReqs: { cpu: 'Intel Core i5-8400', gpu: 'NVIDIA GTX 1060', ram: '16 GB', storage: '130 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-12700', gpu: 'NVIDIA RTX 4060', ram: '16 GB', storage: '130 GB SSD', os: 'Windows 10' },
    baseFps: 45, weight: 1.45
  },
  {
    id: 'final-fantasy-vii-rebirth',
    title: 'Final Fantasy VII Rebirth',
    genre: 'JRPG',
    year: 2025,
    engine: 'Unreal Engine 4',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1462040/header.jpg',
    description: 'The next standalone chapter in the Final Fantasy VII remake project. Cloud and his friends continue their journey.',
    dlss: true, fsr: true, xess: true, rt: false, fg: true,
    minReqs: { cpu: 'Intel Core i7-7700', gpu: 'NVIDIA GTX 1070', ram: '16 GB', storage: '155 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-11700', gpu: 'NVIDIA RTX 3080', ram: '16 GB', storage: '155 GB SSD', os: 'Windows 10' },
    baseFps: 52, weight: 1.3
  },
  {
    id: 'the-last-of-us-part-1',
    title: 'The Last of Us Part I',
    genre: 'Action-Adventure',
    year: 2023,
    engine: 'Custom Naughty Dog',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1888110/header.jpg',
    description: 'Experience the emotional storytelling and unforgettable characters in The Last of Us.',
    dlss: true, fsr: true, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i7-4770K', gpu: 'NVIDIA GTX 970', ram: '16 GB', storage: '100 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-8700K', gpu: 'NVIDIA RTX 3080', ram: '32 GB', storage: '100 GB SSD', os: 'Windows 10' },
    baseFps: 55, weight: 1.25
  },
  {
    id: 'helldivers-2',
    title: 'Helldivers 2',
    genre: 'Shooter',
    year: 2024,
    engine: 'Autodesk Stingray',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/553850/header.jpg',
    description: 'The galaxy\'s last line of offence. Enlist in the Helldivers and join the fight for freedom.',
    dlss: true, fsr: true, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i7-4790K', gpu: 'NVIDIA GTX 1050 Ti', ram: '8 GB', storage: '100 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-9700K', gpu: 'NVIDIA RTX 2060', ram: '16 GB', storage: '100 GB SSD', os: 'Windows 10' },
    baseFps: 64, weight: 1.1
  },
  {
    id: 'palworld',
    title: 'Palworld',
    genre: 'Survival',
    year: 2024,
    engine: 'Unreal Engine 5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1623730/header.jpg',
    description: 'Fight, farm, build, and work alongside mysterious creatures called Pals in this open-world survival crafting game.',
    dlss: true, fsr: true, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i5-3570K', gpu: 'NVIDIA GTX 1050', ram: '16 GB', storage: '40 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i9-9900K', gpu: 'NVIDIA RTX 2070', ram: '32 GB', storage: '40 GB SSD', os: 'Windows 10' },
    baseFps: 60, weight: 1.15
  },
  {
    id: 'fc-24',
    title: 'EA Sports FC 24',
    genre: 'Sports',
    year: 2023,
    engine: 'Frostbite',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2195250/header.jpg',
    description: 'EA SPORTS FC 24 is a new era for The World\'s Game. Experience HyperMotionV and the most true-to-football experience.',
    dlss: false, fsr: false, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i5-6600K', gpu: 'NVIDIA GTX 1050 Ti', ram: '8 GB', storage: '100 GB', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-6700', gpu: 'NVIDIA GTX 1660', ram: '12 GB', storage: '100 GB SSD', os: 'Windows 10' },
    baseFps: 95, weight: 0.65
  },
  {
    id: 'diablo-iv',
    title: 'Diablo IV',
    genre: 'Action RPG',
    year: 2023,
    engine: 'Custom Blizzard',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2344520/header.jpg',
    description: 'Endless demons to slaughter. Countless abilities to master. Nightmare Dungeons to explore. Fight your way through darkness.',
    dlss: true, fsr: true, xess: false, rt: true, fg: false,
    minReqs: { cpu: 'Intel Core i5-4670K', gpu: 'NVIDIA GTX 970', ram: '8 GB', storage: '90 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i5-11600K', gpu: 'NVIDIA RTX 3060 Ti', ram: '16 GB', storage: '90 GB SSD', os: 'Windows 10' },
    baseFps: 72, weight: 0.95
  },
  {
    id: 'cities-skylines-2',
    title: 'Cities: Skylines II',
    genre: 'City Builder',
    year: 2023,
    engine: 'Unity',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/949230/header.jpg',
    description: 'Raise a city from the ground up and transform it into a thriving metropolis with the most realistic city builder ever.',
    dlss: true, fsr: true, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i7-6700K', gpu: 'NVIDIA GTX 970', ram: '8 GB', storage: '60 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-9700K', gpu: 'NVIDIA RTX 3080', ram: '16 GB', storage: '60 GB SSD', os: 'Windows 10' },
    baseFps: 40, weight: 1.5
  },
  {
    id: 'counter-strike-2',
    title: 'Counter-Strike 2',
    genre: 'FPS',
    year: 2023,
    engine: 'Source 2',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg',
    description: 'Counter-Strike 2 is the largest technical leap forward in CS history, ensuring new features and updates for years to come.',
    dlss: true, fsr: true, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i5-2500', gpu: 'NVIDIA GTX 660', ram: '8 GB', storage: '85 GB', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i5-9400F', gpu: 'NVIDIA GTX 1650', ram: '16 GB', storage: '85 GB SSD', os: 'Windows 10' },
    baseFps: 140, weight: 0.4
  },
  {
    id: 'lies-of-p',
    title: 'Lies of P',
    genre: 'Action RPG',
    year: 2023,
    engine: 'Unreal Engine 4',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1627720/header.jpg',
    description: 'Inspired by the classic tale of Pinocchio, Lies of P is an action Soulslike game set in a dark Belle Époque world.',
    dlss: true, fsr: true, xess: true, rt: true, fg: true,
    minReqs: { cpu: 'Intel Core i5-7500', gpu: 'NVIDIA GTX 1050 Ti', ram: '8 GB', storage: '40 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-10700K', gpu: 'NVIDIA RTX 3060', ram: '16 GB', storage: '40 GB SSD', os: 'Windows 10' },
    baseFps: 68, weight: 1.0
  },
  {
    id: 'assassins-creed-mirage',
    title: "Assassin's Creed Mirage",
    genre: 'Action-Adventure',
    year: 2023,
    engine: 'Anvil Engine',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2896030/header.jpg',
    description: 'Experience the story of Basim, a cunning street thief seeking answers and justice in ninth-century Baghdad.',
    dlss: true, fsr: true, xess: true, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i7-4790K', gpu: 'NVIDIA GTX 1060', ram: '8 GB', storage: '40 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-11700K', gpu: 'NVIDIA RTX 3070', ram: '16 GB', storage: '40 GB SSD', os: 'Windows 10' },
    baseFps: 58, weight: 1.2
  },
  {
    id: 'avatar-frontiers-of-pandora',
    title: 'Avatar: Frontiers of Pandora',
    genre: 'Action-Adventure',
    year: 2023,
    engine: 'Snowdrop',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2801360/header.jpg',
    description: 'Explore the Western Frontier, a never-before-seen region of Pandora, as a Na\'vi and immerse yourself in a living and reactive world.',
    dlss: true, fsr: true, xess: true, rt: true, fg: true,
    minReqs: { cpu: 'Intel Core i7-8700K', gpu: 'NVIDIA RTX 3060', ram: '16 GB', storage: '90 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-12700K', gpu: 'NVIDIA RTX 4070', ram: '16 GB', storage: '90 GB SSD', os: 'Windows 10' },
    baseFps: 35, weight: 1.7
  },
  {
    id: 'dead-space-remake',
    title: 'Dead Space Remake',
    genre: 'Survival Horror',
    year: 2023,
    engine: 'Frostbite',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1693980/header.jpg',
    description: 'The sci-fi survival horror classic returns, completely rebuilt from the ground up.',
    dlss: true, fsr: true, xess: false, rt: true, fg: false,
    minReqs: { cpu: 'Intel Core i5-8600', gpu: 'NVIDIA GTX 1070', ram: '16 GB', storage: '50 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i5-11600K', gpu: 'NVIDIA RTX 3070', ram: '16 GB', storage: '50 GB SSD', os: 'Windows 10' },
    baseFps: 62, weight: 1.1
  },
  {
    id: 'doom-eternal',
    title: 'DOOM Eternal',
    genre: 'Shooter',
    year: 2020,
    engine: 'id Tech 7',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/782330/header.jpg',
    description: 'Hell’s armies have invaded Earth. Become the Slayer in an epic single-player campaign to conquer demons across dimensions and stop the final destruction of humanity.',
    dlss: true, fsr: true, xess: false, rt: true, fg: false,
    minReqs: { cpu: 'Intel Core i5-3570', gpu: 'NVIDIA GTX 1060', ram: '8 GB', storage: '80 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-6700K', gpu: 'NVIDIA GTX 1080', ram: '8 GB', storage: '80 GB SSD', os: 'Windows 10' },
    baseFps: 105, weight: 0.7
  },
  {
    id: 'rust',
    title: 'Rust',
    genre: 'Survival',
    year: 2018,
    engine: 'Unity',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/252490/header.jpg',
    description: 'The only aim in Rust is to survive. Overcome struggles such as hunger, thirst and cold. Build a fire. Build a shelter. Kill animals. Protect yourself from other players.',
    dlss: true, fsr: true, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i7-3770', gpu: 'NVIDIA GTX 670', ram: '10 GB', storage: '25 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-4790K', gpu: 'NVIDIA GTX 980', ram: '16 GB', storage: '25 GB SSD', os: 'Windows 10/11' },
    baseFps: 65, weight: 1.05
  },
  {
    id: 'portal-rtx',
    title: 'Portal with RTX',
    genre: 'Puzzle',
    year: 2022,
    engine: 'Source 2 / RTX Remix',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2012840/header.jpg',
    description: 'Experience the critically acclaimed and award-winning Portal rebuilt with ray tracing. Every frame of gameplay is upgraded with stunning full ray tracing.',
    dlss: true, fsr: true, xess: false, rt: true, fg: true,
    minReqs: { cpu: 'Intel Core i7-6700K', gpu: 'NVIDIA RTX 3060', ram: '16 GB', storage: '25 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-12700K', gpu: 'NVIDIA RTX 3080', ram: '16 GB', storage: '25 GB SSD', os: 'Windows 11' },
    baseFps: 40, weight: 1.55
  },
  {
    id: 'apex-legends',
    title: 'Apex Legends',
    genre: 'Shooter',
    year: 2020,
    engine: 'Source (Modified)',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg',
    description: 'Apex Legends is the award-winning, free-to-play Hero Shooter from Respawn Entertainment. Master an ever-growing roster of legendary characters.',
    dlss: false, fsr: false, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i3-6300', gpu: 'NVIDIA GT 640', ram: '6 GB', storage: '75 GB', os: 'Windows 7/10' },
    recReqs: { cpu: 'Intel Core i5-3570K', gpu: 'NVIDIA GTX 970', ram: '8 GB', storage: '75 GB SSD', os: 'Windows 10' },
    baseFps: 120, weight: 0.55
  },
  {
    id: 'phantom-liberty',
    title: 'Cyberpunk 2077: Phantom Liberty',
    genre: 'RPG',
    year: 2023,
    engine: 'REDengine 4',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2138330/header.jpg',
    description: 'Phantom Liberty is a new spy-thriller adventure for Cyberpunk 2077. Return as cyber-enhanced mercenary V and embark on a high-stakes mission.',
    dlss: true, fsr: true, xess: true, rt: true, fg: true,
    minReqs: { cpu: 'Intel Core i7-6700', gpu: 'NVIDIA GTX 1060', ram: '12 GB', storage: '70 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-12700K', gpu: 'NVIDIA RTX 3080', ram: '16 GB', storage: '70 GB SSD', os: 'Windows 10/11' },
    baseFps: 48, weight: 1.45
  },
  {
    id: 'cs2',
    title: 'Counter-Strike 2',
    genre: 'Shooter',
    year: 2023,
    engine: 'Source 2',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg',
    description: 'For over two decades, Counter-Strike has offered an elite competitive experience, one shaped by millions of players from across the globe.',
    dlss: false, fsr: true, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i5-750', gpu: 'NVIDIA GT 710', ram: '8 GB', storage: '85 GB', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i5-9600K', gpu: 'NVIDIA GTX 1660 Super', ram: '16 GB', storage: '85 GB SSD', os: 'Windows 10/11' },
    baseFps: 180, weight: 0.35
  },
  {
    id: 'witcher-3-next-gen',
    title: 'The Witcher 3: Wild Hunt',
    genre: 'RPG',
    year: 2022,
    engine: 'REDengine 3',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg',
    description: 'You are Geralt of Rivia, mercenary monster slayer. Before you stands a war-torn, monster-infested continent you can explore at will.',
    dlss: true, fsr: true, xess: true, rt: true, fg: true,
    minReqs: { cpu: 'Intel Core i5-2500K', gpu: 'NVIDIA GTX 770', ram: '6 GB', storage: '50 GB', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-3770', gpu: 'NVIDIA RTX 3060', ram: '8 GB', storage: '50 GB SSD', os: 'Windows 10/11' },
    baseFps: 75, weight: 1.1
  },
  {
    id: 'gta-v',
    title: 'Grand Theft Auto V',
    genre: 'Action',
    year: 2015,
    engine: 'RAGE',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg',
    description: 'When a young street hustler, a retired bank robber and a terrifying psychopath land themselves in trouble, they must pull off a series of dangerous heists to survive.',
    dlss: false, fsr: false, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core 2 Quad CPU Q6600', gpu: 'NVIDIA 9800 GT', ram: '4 GB', storage: '110 GB', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i5 3470', gpu: 'NVIDIA GTX 660', ram: '8 GB', storage: '110 GB', os: 'Windows 10' },
    baseFps: 120, weight: 0.6
  },
  {
    id: 'dota-2',
    title: 'Dota 2',
    genre: 'MOBA',
    year: 2013,
    engine: 'Source 2',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg',
    description: 'Every day, millions of players worldwide enter battle as one of over a hundred Dota heroes.',
    dlss: false, fsr: true, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Dual Core', gpu: 'NVIDIA 8600/9600GT', ram: '4 GB', storage: '60 GB', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i5', gpu: 'NVIDIA GTX 1050', ram: '8 GB', storage: '60 GB', os: 'Windows 10' },
    baseFps: 200, weight: 0.3
  },
  {
    id: 'ghost-of-tsushima',
    title: 'Ghost of Tsushima DIRECTOR\'S CUT',
    genre: 'Action-Adventure',
    year: 2024,
    engine: 'Sucker Punch Engine',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg',
    description: 'Forge a new path and wage an unconventional war for the freedom of Tsushima.',
    dlss: true, fsr: true, xess: true, rt: false, fg: true,
    minReqs: { cpu: 'Intel Core i3-7100', gpu: 'NVIDIA GTX 960', ram: '8 GB', storage: '75 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i5-8600', gpu: 'NVIDIA RTX 2060', ram: '16 GB', storage: '75 GB SSD', os: 'Windows 10' },
    baseFps: 65, weight: 1.15
  },
  {
    id: 'helldivers-2',
    title: 'HELLDIVERS 2',
    genre: 'Shooter',
    year: 2024,
    engine: 'Bitsquid',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2054970/header.jpg',
    description: 'The Galaxy’s Last Line of Offence. Enlist in the Helldivers and join the fight for freedom across a hostile galaxy in a fast, frantic, and ferocious third-person shooter.',
    dlss: false, fsr: false, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i7-4790K', gpu: 'NVIDIA GTX 1050 Ti', ram: '8 GB', storage: '100 GB', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i7-9700K', gpu: 'NVIDIA RTX 2060', ram: '16 GB', storage: '100 GB', os: 'Windows 10' },
    baseFps: 70, weight: 1.2
  },
  {
    id: 'palworld',
    title: 'Palworld',
    genre: 'Survival',
    year: 2024,
    engine: 'Unreal Engine 5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1623730/header.jpg',
    description: 'Fight, farm, build and work alongside mysterious creatures called "Pals" in this completely new multiplayer, open world survival and crafting game!',
    dlss: true, fsr: false, xess: false, rt: false, fg: false,
    minReqs: { cpu: 'Intel Core i5-3570K', gpu: 'NVIDIA GTX 1050', ram: '16 GB', storage: '40 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i9-9900K', gpu: 'NVIDIA RTX 2070', ram: '32 GB', storage: '40 GB SSD', os: 'Windows 10' },
    baseFps: 60, weight: 1.25
  },
  {
    id: 'starfield',
    title: 'Starfield',
    genre: 'RPG',
    year: 2023,
    engine: 'Creation Engine 2',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1716740/header.jpg',
    description: 'Starfield is the first new universe in 25 years from Bethesda Game Studios, the award-winning creators of The Elder Scrolls V: Skyrim and Fallout 4.',
    dlss: true, fsr: true, xess: true, rt: true, fg: true,
    minReqs: { cpu: 'Intel Core i7-6800K', gpu: 'NVIDIA GTX 1070 Ti', ram: '16 GB', storage: '125 GB SSD', os: 'Windows 10' },
    recReqs: { cpu: 'Intel Core i5-10600K', gpu: 'NVIDIA RTX 2080', ram: '16 GB', storage: '125 GB SSD', os: 'Windows 10' },
    baseFps: 55, weight: 1.35
  }
  ,
  {
    id: 'minecraft',
    title: 'Minecraft',
    genre: 'Sandbox',
    year: 2011,
    engine: 'LWJGL',
    coverImage: 'https://cdn2.unrealengine.com/mc-logo-1920x1080-60b540f2b2e8.jpg',
    description: 'Explore your own unique world, survive the night, and create anything you can imagine!',
    dlss: false,
    fsr: false,
    xess: false,
    rt: true,
    fg: false,
    minReqs: {
      cpu: 'Intel Core i3-3210',
      gpu: 'Intel HD Graphics 4000',
      ram: '4 GB',
      storage: '1 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i5-4690',
      gpu: 'NVIDIA GeForce 700 Series',
      ram: '8 GB',
      storage: '4 GB SSD',
      os: 'Windows 10'
    },
    baseFps: 250,
    weight: 0.2
  }
  ,
  {
    id: 'valorant',
    title: 'VALORANT',
    genre: 'Shooter',
    year: 2020,
    engine: 'Unreal Engine 4',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg',
    description: 'Blend your style and experience on a global, competitive stage.',
    dlss: false,
    fsr: false,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: 'Intel Core 2 Duo E8400',
      gpu: 'Intel HD 4000',
      ram: '4 GB',
      storage: '20 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i5-9400F',
      gpu: 'NVIDIA GTX 1050 Ti',
      ram: '8 GB',
      storage: '20 GB SSD',
      os: 'Windows 10'
    },
    baseFps: 240,
    weight: 0.25
  }
  ,
  {
    id: 'fortnite',
    title: 'Fortnite',
    genre: 'Battle Royale',
    year: 2017,
    engine: 'Unreal Engine 5',
    coverImage: 'https://cdn2.unrealengine.com/fortnite-key-art-1920x1080-163f538ee591.jpg',
    description: 'Build and battle in this ever-evolving world.',
    dlss: true,
    fsr: true,
    xess: false,
    rt: true,
    fg: true,
    minReqs: {
      cpu: 'Intel Core i3-3225',
      gpu: 'Intel HD 4000',
      ram: '8 GB',
      storage: '30 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i5-7300U',
      gpu: 'NVIDIA GTX 960',
      ram: '16 GB',
      storage: '30 GB SSD',
      os: 'Windows 10/11'
    },
    baseFps: 160,
    weight: 0.4
  }
  ,
  {
    id: 'league-of-legends',
    title: 'League of Legends',
    genre: 'MOBA',
    year: 2009,
    engine: 'Custom',
    coverImage: 'https://cdn2.unrealengine.com/lol-banner-1920x1080-1e5b8d697843.jpg',
    description: 'League of Legends is a team-based strategy game where two teams of five powerful champions face off to destroy the other’s base.',
    dlss: false,
    fsr: false,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: 'Intel Core i3-530',
      gpu: 'Intel HD 4600',
      ram: '4 GB',
      storage: '16 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i5-3300',
      gpu: 'NVIDIA GeForce 560',
      ram: '8 GB',
      storage: '16 GB SSD',
      os: 'Windows 10'
    },
    baseFps: 300,
    weight: 0.15
  }
  ,
  {
    id: 'call-of-duty-warzone',
    title: 'Call of Duty: Warzone',
    genre: 'Shooter',
    year: 2020,
    engine: 'IW Engine',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1962660/header.jpg',
    description: 'Welcome to Warzone, the massive free-to-play combat arena.',
    dlss: true,
    fsr: true,
    xess: false,
    rt: false,
    fg: true,
    minReqs: {
      cpu: 'Intel Core i3-4340',
      gpu: 'NVIDIA GTX 1650',
      ram: '8 GB',
      storage: '175 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i5-2500K',
      gpu: 'NVIDIA GTX 1060',
      ram: '12 GB',
      storage: '175 GB SSD',
      os: 'Windows 10'
    },
    baseFps: 100,
    weight: 0.8
  }
  ,
  {
    id: 'overwatch-2',
    title: 'Overwatch 2',
    genre: 'Hero Shooter',
    year: 2022,
    engine: 'Prometheus',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2356560/header.jpg',
    description: 'Overwatch 2 is a free-to-play, team-based action game set in the optimistic future.',
    dlss: false,
    fsr: true,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: 'Intel Core i3',
      gpu: 'GTX 600 series',
      ram: '6 GB',
      storage: '50 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i7',
      gpu: 'GTX 1060',
      ram: '8 GB',
      storage: '50 GB',
      os: 'Windows 10'
    },
    baseFps: 280,
    weight: 0.3
  }
  ,
  {
    id: 'pubg',
    title: 'PUBG: BATTLEGROUNDS',
    genre: 'Battle Royale',
    year: 2017,
    engine: 'Unreal Engine 4',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg',
    description: 'Play PUBG: BATTLEGROUNDS for free. Land on strategic locations, loot weapons and supplies, and survive to become the last team standing.',
    dlss: false,
    fsr: false,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: 'Intel Core i5-4430',
      gpu: 'GTX 960',
      ram: '8 GB',
      storage: '40 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i5-6600K',
      gpu: 'GTX 1060',
      ram: '16 GB',
      storage: '40 GB SSD',
      os: 'Windows 10'
    },
    baseFps: 180,
    weight: 0.6
  }
  ,
  {
    id: 'destiny-2',
    title: 'Destiny 2',
    genre: 'Shooter',
    year: 2017,
    engine: 'Tiger Engine',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1085660/header.jpg',
    description: 'Dive into the world of Destiny 2 to explore the mysteries of the solar system.',
    dlss: false,
    fsr: false,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: 'Intel Core i3-3250',
      gpu: 'GTX 660',
      ram: '6 GB',
      storage: '105 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i5-2400',
      gpu: 'GTX 970',
      ram: '8 GB',
      storage: '105 GB SSD',
      os: 'Windows 10'
    },
    baseFps: 200,
    weight: 0.4
  }
  ,
  {
    id: 'rainbow-six-siege',
    title: "Tom Clancy's Rainbow Six Siege",
    genre: 'Tactical Shooter',
    year: 2015,
    engine: 'AnvilNext 2.0',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/359550/header.jpg',
    description: "Master the art of destruction and gadgetry in Tom Clancy’s Rainbow Six Siege.",
    dlss: true,
    fsr: false,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: 'Intel Core i3 560',
      gpu: 'GTX 460',
      ram: '6 GB',
      storage: '61 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i5-2500K',
      gpu: 'GTX 670',
      ram: '8 GB',
      storage: '61 GB SSD',
      os: 'Windows 10'
    },
    baseFps: 350,
    weight: 0.2
  }
  ,
  {
    id: 'dead-by-daylight',
    title: 'Dead by Daylight',
    genre: 'Horror',
    year: 2016,
    engine: 'Unreal Engine 5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/381210/header.jpg',
    description: 'Dead by Daylight is a multiplayer (4vs1) horror game where one player takes on the role of the savage Killer.',
    dlss: true,
    fsr: true,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: 'Intel Core i3-4170',
      gpu: 'GTX 460',
      ram: '8 GB',
      storage: '50 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i3-4170',
      gpu: 'GTX 760',
      ram: '8 GB',
      storage: '50 GB',
      os: 'Windows 10'
    },
    baseFps: 120,
    weight: 0.5
  }
  ,
  {
    id: 'battlefield-2042',
    title: 'Battlefield 2042',
    genre: 'Shooter',
    year: 2021,
    engine: 'Frostbite',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1517290/header.jpg',
    description: 'Battlefield™ 2042 is a first-person shooter that marks the return to the iconic all-out warfare of the franchise.',
    dlss: true,
    fsr: true,
    xess: false,
    rt: true,
    fg: false,
    minReqs: {
      cpu: 'Intel Core i5 6600K',
      gpu: 'GTX 1050 Ti',
      ram: '8 GB',
      storage: '100 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i7 4790',
      gpu: 'RTX 3060',
      ram: '16 GB',
      storage: '100 GB SSD',
      os: 'Windows 10'
    },
    baseFps: 100,
    weight: 1.1
  }
  ,
  {
    id: 'halo-infinite',
    title: 'Halo Infinite',
    genre: 'Shooter',
    year: 2021,
    engine: 'Slipspace Engine',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1240440/header.jpg',
    description: 'When all hope is lost and humanity’s fate hangs in the balance, the Master Chief is ready to confront the most ruthless foe he’s ever faced.',
    dlss: false,
    fsr: false,
    xess: false,
    rt: true,
    fg: false,
    minReqs: {
      cpu: 'AMD Ryzen 5 1600',
      gpu: 'GTX 1050 Ti',
      ram: '8 GB',
      storage: '50 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'AMD Ryzen 7 3700X',
      gpu: 'RTX 2070',
      ram: '16 GB',
      storage: '50 GB SSD',
      os: 'Windows 10'
    },
    baseFps: 120,
    weight: 0.9
  }
  ,
  {
    id: 'lethal-company',
    title: 'Lethal Company',
    genre: 'Horror',
    year: 2023,
    engine: 'Unity',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1966720/header.jpg',
    description: 'A co-op horror about scavenging abandoned moons to sell scrap to the Company.',
    dlss: false,
    fsr: false,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: 'Intel Core i5-7400',
      gpu: 'GTX 1050',
      ram: '4 GB',
      storage: '1 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i5-7400',
      gpu: 'GTX 1050',
      ram: '4 GB',
      storage: '1 GB',
      os: 'Windows 10'
    },
    baseFps: 300,
    weight: 0.1
  }
  ,
  {
    id: 'stardew-valley',
    title: 'Stardew Valley',
    genre: 'Simulation',
    year: 2016,
    engine: 'XNA',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/413150/header.jpg',
    description: "You've inherited your grandfather's old farm plot in Stardew Valley.",
    dlss: false,
    fsr: false,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: '2 GHz',
      gpu: '256 mb video memory',
      ram: '2 GB',
      storage: '500 MB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: '2 GHz',
      gpu: '256 mb video memory',
      ram: '2 GB',
      storage: '500 MB',
      os: 'Windows 10'
    },
    baseFps: 500,
    weight: 0.05
  }
  ,
  {
    id: 'terraria',
    title: 'Terraria',
    genre: 'Sandbox',
    year: 2011,
    engine: 'XNA',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/105600/header.jpg',
    description: 'Dig, fight, explore, build! Nothing is impossible in this action-packed adventure game.',
    dlss: false,
    fsr: false,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: '2.0 Ghz',
      gpu: '128mb Video Memory',
      ram: '2.5 GB',
      storage: '200 MB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Dual Core 3.0 Ghz',
      gpu: '256mb Video Memory',
      ram: '4 GB',
      storage: '200 MB',
      os: 'Windows 10'
    },
    baseFps: 500,
    weight: 0.05
  }
  ,
  {
    id: 'garrys-mod',
    title: "Garry's Mod",
    genre: 'Sandbox',
    year: 2006,
    engine: 'Source',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/4000/header.jpg',
    description: "Garry's Mod is a physics sandbox. There aren't any predefined aims or goals.",
    dlss: false,
    fsr: false,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: '2 GHz Processor',
      gpu: '512 MB dedicated VRAM',
      ram: '4 GB',
      storage: '5 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: '2.5 GHz Processor',
      gpu: '1 GB dedicated VRAM',
      ram: '8 GB',
      storage: '20 GB',
      os: 'Windows 10'
    },
    baseFps: 400,
    weight: 0.1
  }
  ,
  {
    id: 'left-4-dead-2',
    title: 'Left 4 Dead 2',
    genre: 'Action',
    year: 2009,
    engine: 'Source',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/550/header.jpg',
    description: 'Set in the zombie apocalypse, Left 4 Dead 2 (L4D2) is the highly anticipated sequel to the award-winning Left 4 Dead.',
    dlss: false,
    fsr: false,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: 'Pentium 4 3.0GHz',
      gpu: 'NVidia 6600',
      ram: '2 GB',
      storage: '13 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel core 2 duo 2.4GHz',
      gpu: 'NVidia 7600',
      ram: '2 GB',
      storage: '13 GB',
      os: 'Windows 10'
    },
    baseFps: 400,
    weight: 0.1
  }
  ,
  {
    id: 'team-fortress-2',
    title: 'Team Fortress 2',
    genre: 'Action',
    year: 2007,
    engine: 'Source',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/440/header.jpg',
    description: 'Nine distinct classes provide a broad range of tactical abilities and personalities.',
    dlss: false,
    fsr: false,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: '1.7 GHz Processor',
      gpu: 'NVIDIA GeForce 8 Series',
      ram: '512 MB',
      storage: '15 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Pentium 4 processor (3.0GHz)',
      gpu: 'NVIDIA GeForce 9 Series',
      ram: '1 GB',
      storage: '15 GB',
      os: 'Windows 10'
    },
    baseFps: 400,
    weight: 0.1
  }
  ,
  {
    id: 'payday-3',
    title: 'PAYDAY 3',
    genre: 'Action',
    year: 2023,
    engine: 'Unreal Engine 4',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1272080/header.jpg',
    description: 'PAYDAY 3 is the much anticipated sequel to one of the most popular co-op shooters ever.',
    dlss: true,
    fsr: true,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: 'Intel Core i5-9400F',
      gpu: 'Nvidia GTX 1650',
      ram: '16 GB',
      storage: '65 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i7-9700K',
      gpu: 'Nvidia GTX 1080',
      ram: '16 GB',
      storage: '65 GB',
      os: 'Windows 10'
    },
    baseFps: 100,
    weight: 0.9
  }
  ,
  {
    id: 'the-finals',
    title: 'THE FINALS',
    genre: 'Shooter',
    year: 2023,
    engine: 'Unreal Engine 5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2073850/header.jpg',
    description: 'Join THE FINALS, the world-famous, free-to-play, combat-centered game show!',
    dlss: true,
    fsr: true,
    xess: false,
    rt: true,
    fg: true,
    minReqs: {
      cpu: 'Intel Core i5-6600K',
      gpu: 'NVIDIA GeForce GTX 1050 Ti',
      ram: '12 GB',
      storage: '18 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i5-9600K',
      gpu: 'NVIDIA GeForce RTX 2070',
      ram: '16 GB',
      storage: '18 GB',
      os: 'Windows 10'
    },
    baseFps: 120,
    weight: 0.8
  }
  ,
  {
    id: 'rocket-league',
    title: 'Rocket League',
    genre: 'Sports',
    year: 2015,
    engine: 'Unreal Engine 3',
    coverImage: 'https://cdn2.unrealengine.com/egs-rocketleague-psyonixllc-s3-2560x1440-d9962a7fc1c5.jpg',
    description: 'Download and play the vehicular soccer hit, Rocket League, for free!',
    dlss: false,
    fsr: false,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: '2.5 GHz Dual Core',
      gpu: 'NVIDIA GeForce 760',
      ram: '4 GB',
      storage: '20 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: '3.0+ GHz Quad Core',
      gpu: 'NVIDIA GeForce GTX 1060',
      ram: '8 GB',
      storage: '20 GB',
      os: 'Windows 10'
    },
    baseFps: 300,
    weight: 0.15
  }
  ,
  {
    id: 'euro-truck-simulator-2',
    title: 'Euro Truck Simulator 2',
    genre: 'Simulation',
    year: 2012,
    engine: 'Prism3D',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/227300/header.jpg',
    description: 'Travel across Europe as king of the road, a trucker who delivers important cargo across impressive distances!',
    dlss: false,
    fsr: false,
    xess: false,
    rt: false,
    fg: false,
    minReqs: {
      cpu: 'Intel Core i5-6400',
      gpu: 'NVIDIA GeForce GTX 660',
      ram: '8 GB',
      storage: '25 GB',
      os: 'Windows 10'
    },
    recReqs: {
      cpu: 'Intel Core i5-9600',
      gpu: 'NVIDIA GeForce GTX 1660',
      ram: '12 GB',
      storage: '25 GB',
      os: 'Windows 10'
    },
    baseFps: 180,
    weight: 0.3
  }

];

export function getGameBySlug(slug) {
  return games.find(g => g.id === slug);
}

export function getGenres() {
  return [...new Set(games.map(g => g.genre))].sort();
}
