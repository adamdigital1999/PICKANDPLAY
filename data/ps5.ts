
import { Game } from '../types';

export const ps5Games: Game[] = [
    {
        id: "spiderman-2-ps5",
        slug: "download-marvel-spiderman-2-ps5",
        title: "Marvel's Spider-Man 2",
        arabicTitle: "تحميل سبايدر مان 2 للبلاي ستيشن 5",
        category: "PS5",
        rating: 9.7,
        developer: "Insomniac Games",
        publisher: "Sony",
        releaseDate: "2023-10-20",
        lastUpdate: "2026-01-10",
        size: "98 GB",
        image: "https://images.unsplash.com/photo-1635863138275-d9b33299680b?q=80&w=1000",
        description: `<p>الجزء الثاني الملحمي من سلسلة <strong>Spider-Man</strong>. العب بشخصيتي بيتر ومايلز وواجه فينوم في نيويورك المذهلة بصرياً.</p>`,
        downloadLink: "#",
        downloadLinks: [{ label: "تحميل اللعبة (PKG)", url: "#", type: "main", size: "98 GB" }],
        minReqs: { os: "PS5 Firmware 8.00+", processor: "PS5 CPU", memory: "16 GB", storage: "SSD" },
        recReqs: { os: "PS5 Latest", processor: "PS5 CPU", memory: "16 GB", storage: "SSD" },
        downloads: 50000,
        themeColor: "#ef4444",
        badges: ["Action", "Superhero", "PS5 Exclusive"],
        screenshots: []
    }
];
