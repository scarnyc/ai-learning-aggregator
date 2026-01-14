export type ContentType = 'PAPER' | 'REPO' | 'COURSE' | 'NEWS' | 'VIDEO' | 'TWEET';

export interface ContentSource {
  name: string;
  favicon: string;
  url: string;
  verified?: boolean;
}

export interface ContentCard {
  id: string;
  type: ContentType;
  title: string;
  source: ContentSource;
  imageUrl: string;
  timestamp: Date;
  duration?: string; // For videos: "12:34"
  aiSummary: string[];
  xpReward: number;
  saveCount: number;
  commentCount: number;
  isSaved: boolean;
  isRead: boolean;
  topics: string[];
  externalUrl: string;
}

export interface SearchSuggestion {
  id: string;
  query: string;
  thumbnail?: string;
  resultCount: number;
  trending?: boolean;
}
