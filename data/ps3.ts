
import { Game } from '../types';

export const ps3Games: Game[] = [
    {
        id: "tlou-ps3",
        slug: "the-last-of-us-ps3",
        title: "The Last of Us",
        arabicTitle: "تحميل ذا لاست أوف أس للبلاي ستيشن 3",
        category: "PS3",
        rating: 10,
        developer: "Naughty Dog",
        publisher: "Sony",
        releaseDate: "2013-06-14",
        lastUpdate: "2024-01-01",
        size: "33 GB",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000",
        description: `<p>اللعبة التي عرفت الجيل. قصة جويل وإيلي المؤثرة في عالم ما بعد الكارثة.</p>`,
        downloadLink: "#",
        downloadLinks: [{ label: "تحميل ISO", url: "#", type: "main", size: "33 GB" }],
        minReqs: { os: "CFW/HEN", processor: "Cell", memory: "256MB", storage: "40GB" },
        recReqs: { os: "CFW", processor: "Cell", memory: "256MB", storage: "40GB" },
        downloads: 120000,
        themeColor: "#166534",
        badges: ["Survival", "Masterpiece"],
        screenshots: []
    }
];
