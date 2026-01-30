
import { Game } from '../types';

export const ppssppGames: Game[] = [
    {
        id: "gow-ghost-psp",
        slug: "god-of-war-psp",
        title: "God of War: Ghost of Sparta",
        arabicTitle: "تحميل God of War Ghost of Sparta للمحاكي (PSP)",
        category: "PPSSPP",
        rating: 9.6,
        developer: "Ready at Dawn",
        publisher: "Sony",
        releaseDate: "2010-11-02",
        lastUpdate: "2026-02-10",
        size: "1.1 GB",
        image: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?q=80&w=1000",
        description: `<p>أقوى لعبة رسومياً على جهاز PSP. تعمل بسلاسة عالية على الهواتف باستخدام محاكي PPSSPP.</p>`,
        downloadLink: "#",
        downloadLinks: [{ label: "تحميل ISO", url: "#", type: "main", size: "1.1 GB" }],
        minReqs: { os: "Android", processor: "Dual Core", memory: "2GB", storage: "1.5GB" },
        recReqs: { os: "Android 10+", processor: "Snapdragon 700+", memory: "4GB", storage: "1.5GB" },
        downloads: 600000,
        themeColor: "#dc2626",
        badges: ["Action", "PSP Best"],
        screenshots: []
    }
];
