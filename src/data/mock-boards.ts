import type { Board, BoardPreview } from '@/types';

export const mockBoards: Board[] = [
  {
    id: 'board-1',
    name: 'AI Fundamentals',
    description: 'Core concepts and foundational knowledge for AI/ML',
    coverImage: 'https://picsum.photos/seed/ai-fundamentals/400/300',
    itemCount: 15,
    isPrivate: false,
    createdAt: new Date('2024-07-01'),
    updatedAt: new Date('2025-01-10'),
  },
  {
    id: 'board-2',
    name: 'LLM Papers to Read',
    description: 'Research papers on large language models and transformers',
    coverImage: 'https://picsum.photos/seed/llm-papers/400/300',
    itemCount: 23,
    isPrivate: false,
    createdAt: new Date('2024-08-15'),
    updatedAt: new Date('2025-01-12'),
  },
  {
    id: 'board-3',
    name: 'Project Ideas',
    description: 'Inspiration for AI projects to build',
    coverImage: 'https://picsum.photos/seed/project-ideas/400/300',
    itemCount: 8,
    isPrivate: true,
    createdAt: new Date('2024-09-20'),
    updatedAt: new Date('2025-01-08'),
  },
  {
    id: 'board-4',
    name: 'Career Resources',
    description: 'Job prep, interview guides, and career development',
    coverImage: 'https://picsum.photos/seed/career-ai/400/300',
    itemCount: 12,
    isPrivate: true,
    createdAt: new Date('2024-10-05'),
    updatedAt: new Date('2025-01-05'),
  },
  {
    id: 'board-5',
    name: 'Quick Tips',
    description: 'Bite-sized AI tips and tricks for daily practice',
    coverImage: 'https://picsum.photos/seed/quick-tips/400/300',
    itemCount: 31,
    isPrivate: false,
    createdAt: new Date('2024-06-25'),
    updatedAt: new Date('2025-01-13'),
  },
  {
    id: 'board-6',
    name: 'Watch Later',
    description: 'Videos and tutorials queued for watching',
    coverImage: 'https://picsum.photos/seed/watch-later/400/300',
    itemCount: 19,
    isPrivate: true,
    createdAt: new Date('2024-07-10'),
    updatedAt: new Date('2025-01-11'),
  },
];

export const getBoardPreviews = (): BoardPreview[] => {
  return mockBoards.map((board) => ({
    id: board.id,
    name: board.name,
    coverImage: board.coverImage,
    itemCount: board.itemCount,
  }));
};

export const getBoardById = (id: string): Board | undefined => {
  return mockBoards.find((board) => board.id === id);
};

export const getRecentBoards = (limit: number = 4): Board[] => {
  return [...mockBoards]
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
    .slice(0, limit);
};
