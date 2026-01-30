
import { Game } from '../types';

export const ps4Games: Game[] = [
    {
        id: "gow-ragnarok-ps4",
        slug: "god-of-war-ragnarok-ps4",
        title: "God of War Ragnarök",
        arabicTitle: "تحميل God of War Ragnarök للـ PS4 (معربة)",
        category: "PS4",
        rating: 9.9,
        developer: "Santa Monica Studio",
        publisher: "Sony",
        releaseDate: "2022-11-09",
        lastUpdate: "2025-12-01",
        size: "106 GB",
        image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1000",
        description: `<p>نهاية الملحمة الاسكندنافية. انطلق مع كراتوس وأتريوس في رحلة محفوفة بالمخاطر عبر العوالم التسعة.</p>`,
        downloadLink: "#",
        downloadLinks: [{ label: "تحميل PKG (البارت 1)", url: "#", type: "main", size: "50 GB" }],
        minReqs: { os: "FW 9.00", processor: "PS4", memory: "8 GB", storage: "110 GB" },
        recReqs: { os: "FW 9.00", processor: "PS4 Pro", memory: "8 GB", storage: "110 GB" },
        downloads: 80000,
        themeColor: "#3b82f6",
        badges: ["Adventure", "Mythology"],
        screenshots: []
    }
];
