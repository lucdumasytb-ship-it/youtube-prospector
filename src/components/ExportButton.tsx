import { Download } from "lucide-react";
import { exportToCsv } from "@/lib/csv";
import type { Channel } from "@/types/channel";

interface ExportButtonProps {
  channels: Channel[];
}

export function ExportButton({ channels }: ExportButtonProps) {
  if (channels.length === 0) return null;

  return (
    <button
      onClick={() => exportToCsv(channels)}
      className="flex items-center gap-2 border border-night px-4 py-2 font-sans text-sm font-medium text-night transition-colors hover:border-auburn hover:text-auburn"
    >
      <Download className="h-4 w-4" />
      Exporter CSV ({channels.length})
    </button>
  );
}
