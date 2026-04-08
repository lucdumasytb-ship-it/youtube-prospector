import type { Channel } from "@/types/channel";

export function exportToCsv(channels: Channel[], filename = "channels.csv") {
  const headers = [
    "Nom",
    "URL",
    "Contact",
    "Abonnés",
    "Vues totales",
    "Vidéos/mois",
    "Shorts/mois",
    "Vidéos sur le sujet",
    "Shorts sur le sujet",
  ];

  const rows = channels.map((ch) => [
    `"${ch.title.replace(/"/g, '""')}"`,
    ch.url,
    ch.aboutUrl,
    ch.subscriberCount,
    ch.viewCount,
    ch.uploadsPerMonth,
    ch.shortsPerMonth,
    ch.topicVideos,
    ch.topicShorts,
  ]);

  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
