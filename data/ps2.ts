
import { Game } from '../types';

export const ps2Games: Game[] = [
    {
        id: "gta-sa-ps2",
        slug: "gta-san-andreas-ps2",
        title: "GTA: San Andreas",
        arabicTitle: "تحميل GTA San Andreas للـ PS2 (نسخة أصلية)",
        category: "PS2",
        rating: 9.8,
        developer: "Rockstar",
        publisher: "Rockstar",
        releaseDate: "2004-10-26",
        lastUpdate: "2026-01-01",
        size: "4 GB",
        image: "https://images.unsplash.com/photo-1595874283838-5b271d1822c2?q=80&w=1000",
        description: `<p>كلاسيكية البلاي ستيشن 2 الخالدة. عش حياة العصابات في سان أندرياس.</p>`,
        downloadLink: "#",
        downloadLinks: [{ label: "تحميل ISO", url: "#", type: "main", size: "4.2 GB" }],
        minReqs: { os: "PS2/Emulator", processor: "PS2", memory: "32MB", storage: "DVD" },
        recReqs: { os: "PCSX2", processor: "i5", memory: "4GB", storage: "5GB" },
        downloads: 500000,
        themeColor: "#15803d",
        badges: ["Classic", "Open World"],
        screenshots: []
    }
];
