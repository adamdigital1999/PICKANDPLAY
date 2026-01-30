
import { Game } from '../types';

export const emulatorsGames: Game[] = [
    {
        id: "pcsx2-emu",
        slug: "download-pcsx2",
        title: "PCSX2 Emulator",
        arabicTitle: "تحميل محاكي PS2 للكمبيوتر (PCSX2 2.0)",
        category: "Emulator",
        rating: 9.9,
        developer: "PCSX2 Team",
        publisher: "Open Source",
        releaseDate: "2026-01-01",
        lastUpdate: "2026-02-20",
        size: "25 MB",
        image: "https://images.unsplash.com/photo-1629814249584-bd4d53cf0e7d?q=80&w=1000",
        description: `<p>أفضل محاكي لتشغيل ألعاب البلاي ستيشن 2 على الكمبيوتر بأعلى جودة.</p>`,
        downloadLink: "#",
        downloadLinks: [{ label: "تحميل EXE", url: "#", type: "main", size: "25 MB" }],
        minReqs: { os: "Windows 10", processor: "Dual Core", memory: "4GB", storage: "200MB" },
        recReqs: { os: "Windows 11", processor: "Quad Core", memory: "8GB", storage: "1GB" },
        downloads: 300000,
        themeColor: "#3b82f6",
        badges: ["Tool", "Essential"],
        screenshots: []
    }
];
