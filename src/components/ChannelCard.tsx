import type { Channel } from "@/types/channel";
import { ExternalLink, Mail, Video, Zap } from "lucide-react";

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return n.toString();
}

interface ChannelCardProps {
  channel: Channel;
}

export function ChannelCard({ channel }: ChannelCardProps) {
  const avgViews =
    channel.videoCount > 0
      ? Math.round(channel.viewCount / channel.videoCount)
      : 0;

  return (
    <div className="group border border-night bg-ivory p-5 transition-colors hover:border-auburn">
      <div className="flex items-start gap-3">
        <img
          src={channel.thumbnailUrl}
          alt={channel.title}
          className="h-14 w-14 rounded-full border border-night/10 object-cover"
        />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-heading text-lg font-bold tracking-[-0.02em] text-night">
            {channel.title}
          </h3>
          <p className="mt-0.5 line-clamp-2 font-sans text-sm text-night/60">
            {channel.description}
          </p>
        </div>
      </div>

      {/* Badges */}
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="inline-flex items-center rounded-sm bg-auburn px-2.5 py-1 font-sans text-xs font-medium text-ivory">
          {formatNumber(channel.subscriberCount)} abonnés
        </span>
        <span className="inline-flex items-center rounded-sm bg-auburn px-2.5 py-1 font-sans text-xs font-medium text-ivory">
          {formatNumber(avgViews)} vues/vidéo
        </span>
      </div>

      {/* Stats grid */}
      <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 font-sans text-sm text-night/70">
        <span className="flex items-center gap-1.5">
          <Video className="h-3.5 w-3.5 text-auburn" />
          {channel.uploadsPerMonth} vidéos/mois
        </span>
        <span className="flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5 text-auburn" />
          {channel.shortsPerMonth} shorts/mois
        </span>
        <span className="text-xs text-night/50">
          {channel.topicVideos} vidéos sur le sujet
        </span>
        <span className="text-xs text-night/50">
          {channel.topicShorts} shorts sur le sujet
        </span>
      </div>

      {/* Action buttons */}
      <div className="mt-4 flex gap-2">
        <a
          href={channel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 border border-night py-2 font-sans text-xs font-medium text-night transition-colors hover:border-auburn hover:text-auburn"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          YouTube
        </a>
        <a
          href={channel.aboutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 border border-night py-2 font-sans text-xs font-medium text-night transition-colors hover:border-auburn hover:text-auburn"
        >
          <Mail className="h-3.5 w-3.5" />
          Contact
        </a>
      </div>
    </div>
  );
}
