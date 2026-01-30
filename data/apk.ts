
import { Game } from '../types';

export const apkGames: Game[] = [
    {
        id: "minecraft-apk",
        slug: "minecraft-pe-apk",
        title: "Minecraft: Pocket Edition",
        arabicTitle: "تحميل ماين كرافت للأندرويد (تحديث 2026)",
        category: "APK",
        rating: 9.5,
        developer: "Mojang",
        publisher: "Microsoft",
        releaseDate: "2024-12-01",
        lastUpdate: "2026-03-01",
        size: "900 MB",
        image: "https://images.unsplash.com/photo-1607604276583-eef5f137e75b?q=80&w=1000",
        description: `<p>ابنِ وعمر واستكشف. النسخة المحمولة الكاملة من <strong>Minecraft</strong> للأندرويد.</p>`,
        downloadLink: "#",
        downloadLinks: [{ label: "تحميل APK", url: "#", type: "main", size: "900 MB" }],
        minReqs: { os: "Android 8.0", processor: "Snapdragon", memory: "4GB", storage: "1GB" },
        recReqs: { os: "Android 12", processor: "Snapdragon 8 Gen 2", memory: "8GB", storage: "2GB" },
        downloads: 2000000,
        themeColor: "#4ade80",
        badges: ["Sandbox", "Popular"],
        screenshots: []
    }
];
