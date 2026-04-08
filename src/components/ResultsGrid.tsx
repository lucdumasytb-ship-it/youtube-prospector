import type { Channel } from "@/types/channel";
import { ChannelCard } from "./ChannelCard";

interface ResultsGridProps {
  channels: Channel[];
}

export function ResultsGrid({ channels }: ResultsGridProps) {
  if (channels.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {channels.map((channel) => (
        <ChannelCard key={channel.id} channel={channel} />
      ))}
    </div>
  );
}
