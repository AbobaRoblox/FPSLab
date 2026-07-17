const fs = require('fs');
let content = fs.readFileSync('c:/Users/afoni/Downloads/FPSLab/js/data/games.js', 'utf8');

content = content.replace(/title: 'Tom Clancy's Rainbow Six Siege',/g, 'title: "Tom Clancy\'s Rainbow Six Siege",');
content = content.replace(/title: 'Garry's Mod',/g, 'title: "Garry\'s Mod",');
content = content.replace(/description: 'Garry's Mod is a physics sandbox. There aren't any predefined aims or goals.',/g, 'description: "Garry\'s Mod is a physics sandbox. There aren\'t any predefined aims or goals.",');
content = content.replace(/description: 'You've inherited your grandfather's old farm plot in Stardew Valley.',/g, 'description: "You\'ve inherited your grandfather\'s old farm plot in Stardew Valley.",');
content = content.replace(/description: 'Master the art of destruction and gadgetry in Tom Clancy’s Rainbow Six Siege.',/g, 'description: "Master the art of destruction and gadgetry in Tom Clancy’s Rainbow Six Siege.",');
content = content.replace(/title: 'Assassin's Creed Mirage',/g, 'title: "Assassin\'s Creed Mirage",');
content = content.replace(/title: 'Baldur's Gate 3',/g, 'title: "Baldur\'s Gate 3",');
content = content.replace(/title: 'Marvel's Spider-Man Remastered',/g, 'title: "Marvel\'s Spider-Man Remastered",');

fs.writeFileSync('c:/Users/afoni/Downloads/FPSLab/js/data/games.js', content);
