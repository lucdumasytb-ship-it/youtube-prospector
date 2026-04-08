import type { Channel } from "@/types/channel";

const API_BASE = "https://www.googleapis.com/youtube/v3";

const MIN_TOPIC_VIDEOS = 1;
const SEARCH_PAGES = 3;

export interface SearchParams {
  query: string;
  apiKey: string;
  language?: string;
  minSubscribers?: number;
  maxSubscribers?: number;
  pageToken?: string;
}

/** Map language code → likely country codes for client-side filtering */
const LANG_TO_COUNTRIES: Record<string, string[]> = {
  fr: ["FR", "BE", "CH", "CA", "MA", "SN", "CI", "TN", "DZ", "LU"],
  en: ["US", "GB", "CA", "AU", "NZ", "IE", "ZA", "IN", "SG", "PH"],
  es: ["ES", "MX", "AR", "CO", "CL", "PE", "VE", "EC", "UY"],
  pt: ["PT", "BR", "AO", "MZ"],
  de: ["DE", "AT", "CH", "LI"],
  it: ["IT", "CH", "SM"],
  ja: ["JP"],
  ko: ["KR"],
};

/** Common words per language to detect language from text when metadata is missing */
const LANG_MARKERS: Record<string, RegExp> = {
  fr: /\b(les|des|une|pour|dans|avec|sur|qui|est|sont|nous|vous|cette|mais|pas|mon|mes|notre|ses|aussi|entre|tout|faire|comme|plus|bien|très|ici)\b/i,
  en: /\b(the|and|for|with|this|that|from|your|have|has|are|was|been|will|they|their|about|would|which|into|more|some|when|than)\b/i,
  es: /\b(los|las|una|para|con|por|del|que|como|más|pero|esta|todo|puede|sobre|tiene|desde|hacer|entre|mejor)\b/i,
  pt: /\b(para|com|uma|que|dos|das|como|mais|pela|pelo|esta|pode|sobre|fazer|entre|todo|nossa|seus|também)\b/i,
  de: /\b(und|der|die|das|für|mit|auf|ist|den|dem|ein|eine|von|aus|bei|nach|über|auch|sich|werden|kann|nicht)\b/i,
  it: /\b(per|con|del|della|che|sono|una|come|più|anche|questo|questa|dalla|alla|tutto|fare|essere|molto)\b/i,
  ja: /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/,
  ko: /[\uAC00-\uD7AF\u1100-\u11FF]/,
};

interface SearchResponse {
  channels: Channel[];
  nextPageToken?: string;
}

/** Parse ISO 8601 duration (PT1H2M3S) to seconds */
function parseDuration(iso: string): number {
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return 0;
  return (
    parseInt(m[1] || "0", 10) * 3600 +
    parseInt(m[2] || "0", 10) * 60 +
    parseInt(m[3] || "0", 10)
  );
}

/** Detect if text likely matches a language based on common words */
function textMatchesLanguage(text: string, lang: string): boolean {
  const marker = LANG_MARKERS[lang];
  if (!marker) return false;
  return marker.test(text);
}

export async function searchChannels(
  params: SearchParams,
): Promise<SearchResponse> {
  const { query, apiKey, language, minSubscribers, maxSubscribers, pageToken } =
    params;

  // Step 1: Search for VIDEOS on the topic (multiple pages)
  type SearchItem = {
    id: { videoId: string };
    snippet: { channelId: string };
  };
  const allItems: SearchItem[] = [];
  const seenVideoIds = new Set<string>();
  let currentPageToken: string | undefined = pageToken;
  let lastNextPageToken: string | undefined;

  for (let page = 0; page < SEARCH_PAGES; page++) {
    const searchUrl = new URL(`${API_BASE}/search`);
    searchUrl.searchParams.set("part", "snippet");
    searchUrl.searchParams.set("type", "video");
    searchUrl.searchParams.set("q", query);
    searchUrl.searchParams.set("maxResults", "50");
    searchUrl.searchParams.set("key", apiKey);
    if (language) searchUrl.searchParams.set("relevanceLanguage", language);
    if (currentPageToken)
      searchUrl.searchParams.set("pageToken", currentPageToken);

    const searchRes = await fetch(searchUrl.toString());
    if (!searchRes.ok) {
      const err = await searchRes.json();
      throw new Error(
        err.error?.message || `YouTube API error: ${searchRes.status}`,
      );
    }

    const searchData = await searchRes.json();
    const pageItems: SearchItem[] = searchData.items ?? [];

    for (const item of pageItems) {
      if (!seenVideoIds.has(item.id.videoId)) {
        seenVideoIds.add(item.id.videoId);
        allItems.push(item);
      }
    }

    lastNextPageToken = searchData.nextPageToken;
    currentPageToken = searchData.nextPageToken;
    if (!currentPageToken) break;
  }

  if (!allItems.length) {
    return { channels: [], nextPageToken: lastNextPageToken };
  }

  // Step 2: Get video durations to separate shorts vs regular (batch by 50)
  const videoIds = allItems.map((i) => i.id.videoId).filter(Boolean);
  const durationMap = new Map<string, number>();

  for (let i = 0; i < videoIds.length; i += 50) {
    const batch = videoIds.slice(i, i + 50);
    const durationsUrl = new URL(`${API_BASE}/videos`);
    durationsUrl.searchParams.set("part", "contentDetails");
    durationsUrl.searchParams.set("id", batch.join(","));
    durationsUrl.searchParams.set("key", apiKey);

    const durRes = await fetch(durationsUrl.toString());
    if (!durRes.ok) {
      const err = await durRes.json();
      throw new Error(
        err.error?.message || `YouTube API error: ${durRes.status}`,
      );
    }

    const durData = await durRes.json();
    for (const v of durData.items ?? []) {
      durationMap.set(v.id, parseDuration(v.contentDetails.duration));
    }
  }

  // Step 3: Group by channel, count topic videos vs topic shorts
  const channelStats = new Map<
    string,
    { topicVideos: number; topicShorts: number }
  >();
  for (const item of allItems) {
    const chId = item.snippet.channelId;
    const dur = durationMap.get(item.id.videoId) ?? 0;
    const isShort = dur > 0 && dur <= 60;

    const stats = channelStats.get(chId) ?? { topicVideos: 0, topicShorts: 0 };
    if (isShort) {
      stats.topicShorts++;
    } else {
      stats.topicVideos++;
    }
    channelStats.set(chId, stats);
  }

  // Step 4: Keep channels with at least MIN_TOPIC_VIDEOS topic content
  const qualifiedChannelIds = [...channelStats.entries()]
    .filter(([, s]) => s.topicVideos + s.topicShorts >= MIN_TOPIC_VIDEOS)
    .map(([id]) => id);

  if (!qualifiedChannelIds.length) {
    return { channels: [], nextPageToken: lastNextPageToken };
  }

  // Step 5: Get channel details (batch by 50)
  type ChannelItem = {
    id: string;
    snippet: {
      title: string;
      description: string;
      thumbnails: { medium: { url: string } };
      publishedAt: string;
      defaultLanguage?: string;
      country?: string;
    };
    statistics: {
      subscriberCount: string;
      viewCount: string;
      videoCount: string;
    };
  };
  const allChannelItems: ChannelItem[] = [];

  for (let i = 0; i < qualifiedChannelIds.length; i += 50) {
    const batch = qualifiedChannelIds.slice(i, i + 50);
    const detailsUrl = new URL(`${API_BASE}/channels`);
    detailsUrl.searchParams.set("part", "snippet,statistics");
    detailsUrl.searchParams.set("id", batch.join(","));
    detailsUrl.searchParams.set("key", apiKey);

    const detailsRes = await fetch(detailsUrl.toString());
    if (!detailsRes.ok) {
      const err = await detailsRes.json();
      throw new Error(
        err.error?.message || `YouTube API error: ${detailsRes.status}`,
      );
    }

    const detailsData = await detailsRes.json();
    allChannelItems.push(...(detailsData.items ?? []));
  }

  // Step 6: Estimate shorts vs regular uploads per month from recent uploads
  const ratioPromises = allChannelItems.map(async (chItem) => {
    const playlistId = "UU" + chItem.id.slice(2);
    const plUrl = new URL(`${API_BASE}/playlistItems`);
    plUrl.searchParams.set("part", "contentDetails");
    plUrl.searchParams.set("playlistId", playlistId);
    plUrl.searchParams.set("maxResults", "50");
    plUrl.searchParams.set("key", apiKey);

    try {
      const plRes = await fetch(plUrl.toString());
      if (!plRes.ok) return { channelId: chItem.id, regular: 0, shorts: 0 };
      const plData = await plRes.json();

      const recentVideoIds = (plData.items ?? [])
        .map(
          (i: { contentDetails: { videoId: string } }) =>
            i.contentDetails.videoId,
        )
        .filter(Boolean);

      if (!recentVideoIds.length)
        return { channelId: chItem.id, regular: 0, shorts: 0 };

      const vUrl = new URL(`${API_BASE}/videos`);
      vUrl.searchParams.set("part", "contentDetails");
      vUrl.searchParams.set("id", recentVideoIds.join(","));
      vUrl.searchParams.set("key", apiKey);

      const vRes = await fetch(vUrl.toString());
      if (!vRes.ok) return { channelId: chItem.id, regular: 0, shorts: 0 };
      const vData = await vRes.json();

      let regular = 0;
      let shorts = 0;
      for (const v of vData.items ?? []) {
        const d = parseDuration(v.contentDetails.duration);
        if (d > 0 && d <= 60) shorts++;
        else regular++;
      }
      return { channelId: chItem.id, regular, shorts };
    } catch {
      return { channelId: chItem.id, regular: 0, shorts: 0 };
    }
  });

  const ratios = await Promise.all(ratioPromises);
  const ratioMap = new Map(ratios.map((r) => [r.channelId, r]));

  const channels: Channel[] = allChannelItems
    .map((item): Channel => {
      const subCount = parseInt(item.statistics.subscriberCount, 10) || 0;
      const videoCount = parseInt(item.statistics.videoCount, 10) || 0;
      const publishedAt = item.snippet.publishedAt;
      const monthsActive = Math.max(
        1,
        (Date.now() - new Date(publishedAt).getTime()) /
          (1000 * 60 * 60 * 24 * 30),
      );

      const ratio = ratioMap.get(item.id);
      const totalSampled = (ratio?.regular ?? 0) + (ratio?.shorts ?? 0);
      const regularRatio =
        totalSampled > 0 ? (ratio?.regular ?? 0) / totalSampled : 1;
      const shortsRatio =
        totalSampled > 0 ? (ratio?.shorts ?? 0) / totalSampled : 0;

      const totalPerMonth = videoCount / monthsActive;

      const topicStats = channelStats.get(item.id) ?? {
        topicVideos: 0,
        topicShorts: 0,
      };

      return {
        id: item.id,
        title: item.snippet.title,
        description: item.snippet.description,
        thumbnailUrl: item.snippet.thumbnails.medium.url,
        subscriberCount: subCount,
        viewCount: parseInt(item.statistics.viewCount, 10) || 0,
        videoCount,
        publishedAt,
        uploadsPerMonth: Math.round(totalPerMonth * regularRatio * 10) / 10,
        shortsPerMonth: Math.round(totalPerMonth * shortsRatio * 10) / 10,
        topicVideos: topicStats.topicVideos,
        topicShorts: topicStats.topicShorts,
        channelLanguage: (item.snippet.defaultLanguage ?? "").toLowerCase(),
        channelCountry: (item.snippet.country ?? "").toUpperCase(),
        aboutUrl: `https://www.youtube.com/channel/${item.id}/about`,
        url: `https://www.youtube.com/channel/${item.id}`,
      };
    })
    .filter((ch) => {
      if (minSubscribers && ch.subscriberCount < minSubscribers) return false;
      if (maxSubscribers && ch.subscriberCount > maxSubscribers) return false;

      // Language filter: metadata match OR text-based detection as fallback
      if (language) {
        const langMatch = ch.channelLanguage.startsWith(language);
        const countryMatch =
          LANG_TO_COUNTRIES[language]?.includes(ch.channelCountry) ?? false;

        if (langMatch || countryMatch) return true;

        // Fallback: if no metadata, detect language from title + description
        if (!ch.channelLanguage && !ch.channelCountry) {
          const text = `${ch.title} ${ch.description}`;
          return textMatchesLanguage(text, language);
        }

        return false;
      }

      return true;
    });

  return { channels, nextPageToken: lastNextPageToken };
}
