
import { Game } from '../types';

export const ps1Games: Game[] = [
    {
        id: "crash-3-ps1",
        slug: "crash-bandicoot-3-ps1",
        title: "Crash Bandicoot 3",
        arabicTitle: "تحميل كراش 3 للبلاي ستيشن 1",
        category: "PS1",
        rating: 9.5,
        developer: "Naughty Dog",
        publisher: "Sony",
        releaseDate: "1998-10-31",
        lastUpdate: "2025-01-01",
        size: "600 MB",
        image: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?q=80&w=1000",
        description: `<p>أفضل ألعاب المنصات على الإطلاق. سافر عبر الزمن مع كراش.</p>`,
        downloadLink: "#",
        downloadLinks: [{ label: "تحميل Bin/Cue", url: "#", type: "main", size: "650 MB" }],
        minReqs: { os: "PS1/DuckStation", processor: "R3000", memory: "2MB", storage: "CD" },
        recReqs: { os: "Emulator", processor: "Any PC", memory: "1GB", storage: "700MB" },
        downloads: 300000,
        themeColor: "#f97316",
        badges: ["Platformer", "Retro"],
        screenshots: []
    }
];
