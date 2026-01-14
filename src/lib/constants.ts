export const CONTENT_TYPES = ['PAPER', 'REPO', 'COURSE', 'NEWS', 'VIDEO', 'TWEET'] as const;

export const CONTENT_TYPE_COLORS: Record<string, string> = {
  PAPER: 'bg-blue-500/20 text-blue-400',
  REPO: 'bg-purple-500/20 text-purple-400',
  COURSE: 'bg-green-500/20 text-green-400',
  NEWS: 'bg-orange-500/20 text-orange-400',
  VIDEO: 'bg-red-500/20 text-red-400',
  TWEET: 'bg-sky-500/20 text-sky-400',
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
