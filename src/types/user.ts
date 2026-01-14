export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';
export type LearningGoal = 'learn-fundamentals' | 'career-growth' | 'stay-current';

export interface DailyGoal {
  current: number;
  target: number;
  completed: boolean;
}

export interface UserStats {
  streak: number;
  streakFreezes: number;
  gems: number;
  totalXp: number;
  level: number;
  dailyGoal: DailyGoal;
}

export interface UserPreferences {
  experienceLevel: ExperienceLevel;
  learningGoal: LearningGoal;
  selectedTopics: string[];
  onboardingCompleted: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  stats: UserStats;
  preferences: UserPreferences;
  createdAt: Date;
}

export interface Topic {
  id: string;
  name: string;
  icon: string;
  description: string;
  contentCount: number;
  isFollowing: boolean;
}
