import type { User } from '@/types';

export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Chen',
  email: 'alex@example.com',
  avatar: 'https://i.pravatar.cc/150?u=alex',
  stats: {
    streak: 12,
    streakFreezes: 2,
    gems: 450,
    totalXp: 2840,
    level: 7,
    dailyGoal: {
      current: 3,
      target: 5,
      completed: false,
    },
  },
  preferences: {
    experienceLevel: 'intermediate',
    learningGoal: 'career-growth',
    selectedTopics: ['llms', 'agents', 'rag', 'fine-tuning'],
    onboardingCompleted: true,
  },
  createdAt: new Date('2024-06-15'),
};

// Level thresholds for XP progression
export const levelThresholds = [
  0,      // Level 1
  100,    // Level 2
  250,    // Level 3
  450,    // Level 4
  700,    // Level 5
  1000,   // Level 6
  1400,   // Level 7
  1900,   // Level 8
  2500,   // Level 9
  3200,   // Level 10
  4000,   // Level 11
  5000,   // Level 12
  6200,   // Level 13
  7600,   // Level 14
  9200,   // Level 15
];

export const getXpToNextLevel = (currentXp: number, currentLevel: number): number => {
  if (currentLevel >= levelThresholds.length) return 0;
  return levelThresholds[currentLevel] - currentXp;
};

export const getXpProgress = (currentXp: number, currentLevel: number): number => {
  if (currentLevel >= levelThresholds.length) return 100;
  const prevThreshold = levelThresholds[currentLevel - 1] || 0;
  const nextThreshold = levelThresholds[currentLevel];
  const progress = ((currentXp - prevThreshold) / (nextThreshold - prevThreshold)) * 100;
  return Math.min(Math.max(progress, 0), 100);
};
