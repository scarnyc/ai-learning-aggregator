export const CONTENT_TYPES = ['PAPER', 'REPO', 'COURSE', 'NEWS', 'VIDEO', 'TWEET'] as const;

export const CONTENT_TYPE_COLORS: Record<string, string> = {
  PAPER: 'bg-blue-100 text-blue-700',
  REPO: 'bg-purple-100 text-purple-700',
  COURSE: 'bg-green-100 text-green-700',
  NEWS: 'bg-orange-100 text-orange-700',
  VIDEO: 'bg-red-100 text-red-700',
  TWEET: 'bg-sky-100 text-sky-700',
};

export const XP_REWARDS = {
  READ_ARTICLE: 10,
  SAVE_CONTENT: 5,
  COMPLETE_EXPLANATION: 15,
  STREAK_BONUS_7: 50,
  DAILY_GOAL: 25,
  SHARE_CONTENT: 5,
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;
