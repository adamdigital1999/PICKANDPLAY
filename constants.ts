
import { Game, Article } from './types';
import { pcGames } from './data/pc';
import { ps5Games } from './data/ps5';
import { ps4Games } from './data/ps4';
import { ps3Games } from './data/ps3';
import { ps2Games } from './data/ps2';
import { ps1Games } from './data/ps1';
import { ppssppGames } from './data/ppsspp';
import { apkGames } from './data/apk';
import { flashGames } from './data/flash';
import { emulatorsGames } from './data/emulators';
import { articlesList } from './data/articles';

// Aggregate all games into a single list
export const games: Game[] = [
    ...pcGames,
    ...ps5Games,
    ...ps4Games,
    ...ps3Games,
    ...ps2Games,
    ...ps1Games,
    ...ppssppGames,
    ...apkGames,
    ...flashGames,
    ...emulatorsGames
];

// Only use manually added articles. No auto-generation.
export const articles: Article[] = [...articlesList].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
});
