import type { Topic } from '@/types';

export const mockTopics: Topic[] = [
  {
    id: 'llms',
    name: 'LLMs',
    icon: 'Brain',
    description: 'Large Language Models, architectures, scaling laws, and training techniques',
    contentCount: 847,
    isFollowing: true,
  },
  {
    id: 'agents',
    name: 'Agents',
    icon: 'Bot',
    description: 'Autonomous AI agents, tool use, planning, and multi-agent systems',
    contentCount: 312,
    isFollowing: true,
  },
  {
    id: 'rag',
    name: 'RAG',
    icon: 'Database',
    description: 'Retrieval-Augmented Generation, vector databases, and knowledge retrieval',
    contentCount: 256,
    isFollowing: true,
  },
  {
    id: 'fine-tuning',
    name: 'Fine-tuning',
    icon: 'Settings',
    description: 'Model adaptation, LoRA, QLoRA, and domain-specific training',
    contentCount: 189,
    isFollowing: true,
  },
  {
    id: 'prompt-engineering',
    name: 'Prompt Engineering',
    icon: 'MessageSquare',
    description: 'Prompt design, chain-of-thought, few-shot learning, and optimization',
    contentCount: 423,
    isFollowing: false,
  },
  {
    id: 'computer-vision',
    name: 'Computer Vision',
    icon: 'Eye',
    description: 'Image recognition, object detection, segmentation, and visual AI',
    contentCount: 534,
    isFollowing: false,
  },
  {
    id: 'nlp',
    name: 'NLP',
    icon: 'Type',
    description: 'Natural Language Processing, text analysis, and language understanding',
    contentCount: 612,
    isFollowing: false,
  },
  {
    id: 'mlops',
    name: 'MLOps',
    icon: 'Workflow',
    description: 'ML engineering, deployment, monitoring, and production systems',
    contentCount: 278,
    isFollowing: false,
  },
  {
    id: 'reinforcement-learning',
    name: 'Reinforcement Learning',
    icon: 'Gamepad2',
    description: 'RL algorithms, reward modeling, RLHF, and decision-making systems',
    contentCount: 198,
    isFollowing: false,
  },
  {
    id: 'ethics-safety',
    name: 'Ethics & Safety',
    icon: 'Shield',
    description: 'AI alignment, safety research, responsible AI, and governance',
    contentCount: 167,
    isFollowing: false,
  },
  {
    id: 'research-papers',
    name: 'Research Papers',
    icon: 'FileText',
    description: 'Latest academic research, arxiv papers, and breakthrough studies',
    contentCount: 1243,
    isFollowing: false,
  },
  {
    id: 'industry-news',
    name: 'Industry News',
    icon: 'Newspaper',
    description: 'AI industry updates, company announcements, and market trends',
    contentCount: 892,
    isFollowing: false,
  },
];

export const getTopicById = (id: string): Topic | undefined => {
  return mockTopics.find((topic) => topic.id === id);
};

export const getFollowedTopics = (): Topic[] => {
  return mockTopics.filter((topic) => topic.isFollowing);
};
