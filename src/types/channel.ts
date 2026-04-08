export interface Channel {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  subscriberCount: number;
  viewCount: number;
  videoCount: number;
  publishedAt: string;
  uploadsPerMonth: number;
  shortsPerMonth: number;
  topicVideos: number;
  topicShorts: number;
  channelLanguage: string;
  channelCountry: string;
  aboutUrl: string;
  url: string;
}
