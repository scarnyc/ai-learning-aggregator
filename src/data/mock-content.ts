import type { ContentCard, ContentType, SearchSuggestion } from '@/types';

// Static timestamps - deterministic to avoid SSR/client hydration mismatch
// Using fixed dates relative to Jan 19, 2026 (the "current" date in this prototype)
const TIMESTAMPS = {
  // Papers
  'paper-1': new Date('2026-01-15T10:30:00Z'), // 4 days ago
  'paper-2': new Date('2026-01-18T14:00:00Z'), // 1 day ago
  'paper-3': new Date('2026-01-17T09:15:00Z'), // 2 days ago
  'paper-4': new Date('2026-01-19T03:00:00Z'), // 16 hours ago
  'paper-5': new Date('2026-01-14T18:45:00Z'), // 5 days ago
  // Repos
  'repo-1': new Date('2026-01-19T08:00:00Z'), // 11 hours ago
  'repo-2': new Date('2026-01-16T22:30:00Z'), // 2.5 days ago
  'repo-3': new Date('2026-01-18T11:00:00Z'), // 1.5 days ago
  'repo-4': new Date('2026-01-13T15:20:00Z'), // 6 days ago
  'repo-5': new Date('2026-01-17T20:00:00Z'), // 2 days ago
  // Courses
  'course-1': new Date('2026-01-12T10:00:00Z'), // 7 days ago
  'course-2': new Date('2026-01-18T09:00:00Z'), // 1.5 days ago
  'course-3': new Date('2026-01-16T14:30:00Z'), // 3 days ago
  'course-4': new Date('2026-01-14T08:00:00Z'), // 5 days ago
  // News
  'news-1': new Date('2026-01-19T06:00:00Z'), // 13 hours ago
  'news-2': new Date('2026-01-18T20:00:00Z'), // 23 hours ago
  'news-3': new Date('2026-01-17T12:00:00Z'), // 2 days ago
  'news-4': new Date('2026-01-16T08:00:00Z'), // 3 days ago
  // Videos
  'video-1': new Date('2026-01-15T16:00:00Z'), // 4 days ago
  'video-2': new Date('2026-01-13T10:00:00Z'), // 6 days ago
  'video-3': new Date('2026-01-18T15:00:00Z'), // 1 day ago
  'video-4': new Date('2026-01-17T11:30:00Z'), // 2 days ago
  // Tweets
  'tweet-1': new Date('2026-01-19T02:00:00Z'), // 17 hours ago
  'tweet-2': new Date('2026-01-18T08:00:00Z'), // 1.5 days ago
  'tweet-3': new Date('2026-01-16T19:00:00Z'), // 3 days ago
  'tweet-4': new Date('2026-01-15T13:00:00Z'), // 4 days ago
} as const;

const mockContentUnshuffled: ContentCard[] = [
  // PAPERS
  {
    id: 'paper-1',
    type: 'PAPER',
    title: 'Attention Is All You Need: Revisiting Transformers in the Age of Mixture of Experts',
    source: {
      name: 'arXiv',
      favicon: 'https://arxiv.org/favicon.ico',
      url: 'https://arxiv.org',
      verified: true,
    },
    imageUrl: '/images/generated/paper-attention-moe.png',
    timestamp: TIMESTAMPS['paper-1'],
    aiSummary: [
      'Proposes hybrid architecture combining dense attention with sparse MoE layers',
      'Achieves 2.3x throughput improvement while maintaining quality on language benchmarks',
      'Open-sources training code and model weights for reproducibility',
    ],
    xpReward: 18,
    saveCount: 1247,
    commentCount: 8,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'research-papers'],
    externalUrl: 'https://arxiv.org/abs/2401.00001',
  },
  {
    id: 'paper-2',
    type: 'PAPER',
    title: 'Constitutional AI: Harmlessness from AI Feedback',
    source: {
      name: 'arXiv',
      favicon: 'https://arxiv.org/favicon.ico',
      url: 'https://arxiv.org',
      verified: true,
    },
    imageUrl: '/images/generated/paper-constitutional-ai.png',
    timestamp: TIMESTAMPS['paper-2'],
    aiSummary: [
      'Introduces RLAIF where AI provides feedback on its own outputs against a constitution',
      'Demonstrates significant reduction in harmful outputs without human labeling',
      'Principles-based approach allows for transparent alignment goals',
    ],
    xpReward: 20,
    saveCount: 2134,
    commentCount: 6,
    isSaved: true,
    isRead: true,
    topics: ['ethics-safety', 'llms', 'research-papers'],
    externalUrl: 'https://arxiv.org/abs/2212.08073',
  },
  {
    id: 'paper-3',
    type: 'PAPER',
    title: 'ReAct: Synergizing Reasoning and Acting in Language Models',
    source: {
      name: 'arXiv',
      favicon: 'https://arxiv.org/favicon.ico',
      url: 'https://arxiv.org',
      verified: true,
    },
    imageUrl: '/images/generated/paper-react-reasoning.png',
    timestamp: TIMESTAMPS['paper-3'],
    aiSummary: [
      'Combines chain-of-thought reasoning with action generation in unified prompts',
      'Agents interleave thinking steps with tool calls for more reliable execution',
      'Shows 34% improvement on knowledge-intensive tasks vs. pure reasoning',
    ],
    xpReward: 16,
    saveCount: 1893,
    commentCount: 4,
    isSaved: false,
    isRead: false,
    topics: ['agents', 'prompt-engineering', 'research-papers'],
    externalUrl: 'https://arxiv.org/abs/2210.03629',
  },
  {
    id: 'paper-4',
    type: 'PAPER',
    title: 'Scaling Laws for Neural Language Models: What We Learned Training GPT-5',
    source: {
      name: 'arXiv',
      favicon: 'https://arxiv.org/favicon.ico',
      url: 'https://arxiv.org',
      verified: true,
    },
    imageUrl: '/images/generated/paper-scaling-laws.png',
    timestamp: TIMESTAMPS['paper-4'],
    aiSummary: [
      'Empirical analysis of compute-optimal training across 1000+ experiments',
      'Reveals new insights on data quality vs. quantity tradeoffs at scale',
      'Proposes updated Chinchilla-style laws accounting for inference costs',
    ],
    xpReward: 19,
    saveCount: 3421,
    commentCount: 7,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'research-papers'],
    externalUrl: 'https://arxiv.org/abs/2401.00002',
  },
  {
    id: 'paper-5',
    type: 'PAPER',
    title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
    source: {
      name: 'arXiv',
      favicon: 'https://arxiv.org/favicon.ico',
      url: 'https://arxiv.org',
      verified: true,
    },
    imageUrl: '/images/generated/paper-rag-retrieval.png',
    timestamp: TIMESTAMPS['paper-5'],
    aiSummary: [
      'Foundational RAG paper combining dense retrievers with seq2seq generation',
      'Outperforms pure parametric models on open-domain QA by 15 points',
      'Establishes benchmark methodology still used in modern RAG evaluation',
    ],
    xpReward: 17,
    saveCount: 4523,
    commentCount: 3,
    isSaved: true,
    isRead: false,
    topics: ['rag', 'nlp', 'research-papers'],
    externalUrl: 'https://arxiv.org/abs/2005.11401',
  },

  // REPOS
  {
    id: 'repo-1',
    type: 'REPO',
    title: 'huggingface/transformers',
    source: {
      name: 'GitHub',
      favicon: 'https://github.githubassets.com/favicons/favicon.svg',
      url: 'https://github.com',
      verified: true,
    },
    imageUrl: 'https://opengraph.githubassets.com/1/huggingface/transformers',
    timestamp: TIMESTAMPS['repo-1'],
    aiSummary: [
      'Industry-standard library for transformer models with 130k+ GitHub stars',
      'Supports 200+ pretrained models including BERT, GPT, T5, and LLaMA variants',
      'Unified API for training, inference, and model sharing via Hugging Face Hub',
    ],
    xpReward: 12,
    saveCount: 8934,
    commentCount: 4,
    isSaved: false,
    isRead: true,
    topics: ['llms', 'nlp', 'mlops'],
    externalUrl: 'https://github.com/huggingface/transformers',
  },
  {
    id: 'repo-2',
    type: 'REPO',
    title: 'langchain-ai/langchain',
    source: {
      name: 'GitHub',
      favicon: 'https://github.githubassets.com/favicons/favicon.svg',
      url: 'https://github.com',
      verified: true,
    },
    imageUrl: 'https://opengraph.githubassets.com/1/langchain-ai/langchain',
    timestamp: TIMESTAMPS['repo-2'],
    aiSummary: [
      'Framework for building LLM-powered applications with chains and agents',
      'Integrates with 100+ vector stores, LLMs, and tools out of the box',
      'New LCEL syntax enables composable, streaming-first architectures',
    ],
    xpReward: 14,
    saveCount: 6721,
    commentCount: 5,
    isSaved: true,
    isRead: false,
    topics: ['agents', 'rag', 'llms'],
    externalUrl: 'https://github.com/langchain-ai/langchain',
  },
  {
    id: 'repo-3',
    type: 'REPO',
    title: 'openai/openai-cookbook',
    source: {
      name: 'GitHub',
      favicon: 'https://github.githubassets.com/favicons/favicon.svg',
      url: 'https://github.com',
      verified: true,
    },
    imageUrl: 'https://opengraph.githubassets.com/1/openai/openai-cookbook',
    timestamp: TIMESTAMPS['repo-3'],
    aiSummary: [
      'Official collection of examples and guides for OpenAI API usage',
      'Covers embeddings, fine-tuning, function calling, and vision APIs',
      'Production-ready code patterns vetted by OpenAI engineering team',
    ],
    xpReward: 11,
    saveCount: 4532,
    commentCount: 2,
    isSaved: false,
    isRead: false,
    topics: ['prompt-engineering', 'llms'],
    externalUrl: 'https://github.com/openai/openai-cookbook',
  },
  {
    id: 'repo-4',
    type: 'REPO',
    title: 'microsoft/autogen',
    source: {
      name: 'GitHub',
      favicon: 'https://github.githubassets.com/favicons/favicon.svg',
      url: 'https://github.com',
      verified: true,
    },
    imageUrl: 'https://opengraph.githubassets.com/1/microsoft/autogen',
    timestamp: TIMESTAMPS['repo-4'],
    aiSummary: [
      'Multi-agent conversation framework for complex task automation',
      'Supports human-in-the-loop workflows and code execution sandboxes',
      'Native support for GPT-4, Claude, and open-source LLMs',
    ],
    xpReward: 15,
    saveCount: 5123,
    commentCount: 9,
    isSaved: false,
    isRead: false,
    topics: ['agents', 'llms'],
    externalUrl: 'https://github.com/microsoft/autogen',
  },
  {
    id: 'repo-5',
    type: 'REPO',
    title: 'vllm-project/vllm',
    source: {
      name: 'GitHub',
      favicon: 'https://github.githubassets.com/favicons/favicon.svg',
      url: 'https://github.com',
      verified: true,
    },
    imageUrl: 'https://opengraph.githubassets.com/1/vllm-project/vllm',
    timestamp: TIMESTAMPS['repo-5'],
    aiSummary: [
      'High-throughput LLM serving with PagedAttention memory management',
      'Up to 24x higher throughput than HuggingFace text-generation-inference',
      'Production-ready with OpenAI-compatible API server included',
    ],
    xpReward: 16,
    saveCount: 3892,
    commentCount: 8,
    isSaved: false,
    isRead: false,
    topics: ['mlops', 'llms'],
    externalUrl: 'https://github.com/vllm-project/vllm',
  },

  // COURSES
  {
    id: 'course-1',
    type: 'COURSE',
    title: 'Deep Learning Specialization',
    source: {
      name: 'Coursera',
      favicon: 'https://www.coursera.org/favicon.ico',
      url: 'https://coursera.org',
      verified: true,
    },
    imageUrl: 'https://home-wordpress.deeplearning.ai/wp-content/uploads/2020/12/DeepLearningAI_Banner_Main_1200x628_B.png',
    timestamp: TIMESTAMPS['course-1'],
    duration: '3 months',
    aiSummary: [
      'Andrew Ng\'s foundational course covering neural networks from scratch',
      'Includes CNNs, RNNs, and practical deep learning projects',
      'Certificate recognized by major tech companies worldwide',
    ],
    xpReward: 20,
    saveCount: 12453,
    commentCount: 9,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'computer-vision', 'nlp'],
    externalUrl: 'https://www.coursera.org/specializations/deep-learning',
  },
  {
    id: 'course-2',
    type: 'COURSE',
    title: 'LLM Engineering: From Prototype to Production',
    source: {
      name: 'DataCamp',
      favicon: 'https://avatars.githubusercontent.com/u/6276968?s=200&v=4',
      url: 'https://datacamp.com',
      verified: true,
    },
    imageUrl: '/images/generated/course-llm-engineering.png',
    timestamp: TIMESTAMPS['course-2'],
    duration: '6 hours',
    aiSummary: [
      'Hands-on course covering RAG, fine-tuning, and prompt optimization',
      'Build production-ready LLM apps with proper evaluation frameworks',
      'Includes real-world case studies from industry practitioners',
    ],
    xpReward: 18,
    saveCount: 3421,
    commentCount: 2,
    isSaved: true,
    isRead: false,
    topics: ['llms', 'rag', 'mlops'],
    externalUrl: 'https://www.datacamp.com/courses/llm-engineering',
  },
  {
    id: 'course-3',
    type: 'COURSE',
    title: 'Prompt Engineering for Developers',
    source: {
      name: 'DeepLearning.AI',
      favicon: 'https://www.deeplearning.ai/favicon.ico',
      url: 'https://deeplearning.ai',
      verified: true,
    },
    imageUrl: 'https://home-wordpress.deeplearning.ai/wp-content/uploads/2023/04/DLAI-OAI-Image-Preview.png',
    timestamp: TIMESTAMPS['course-3'],
    duration: '2 hours',
    aiSummary: [
      'Short course by Andrew Ng and Isa Fulford on ChatGPT API best practices',
      'Covers iterative prompt development, summarization, and inference',
      'Free course with interactive Jupyter notebooks',
    ],
    xpReward: 10,
    saveCount: 8932,
    commentCount: 5,
    isSaved: false,
    isRead: true,
    topics: ['prompt-engineering', 'llms'],
    externalUrl: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering/',
  },
  {
    id: 'course-4',
    type: 'COURSE',
    title: 'MLOps Zoomcamp 2025',
    source: {
      name: 'DataTalks.Club',
      favicon: 'https://datatalks.club/favicon.ico',
      url: 'https://datatalks.club',
      verified: true,
    },
    imageUrl: 'https://github.com/DataTalksClub/mlops-zoomcamp/raw/main/images/banner-2025.jpg',
    timestamp: TIMESTAMPS['course-4'],
    duration: '10 weeks',
    aiSummary: [
      'Free comprehensive MLOps course with hands-on projects',
      'Covers experiment tracking, model deployment, and monitoring',
      'Community-driven with peer code reviews and weekly office hours',
    ],
    xpReward: 20,
    saveCount: 2341,
    commentCount: 6,
    isSaved: false,
    isRead: false,
    topics: ['mlops'],
    externalUrl: 'https://github.com/DataTalksClub/mlops-zoomcamp',
  },

  // NEWS
  {
    id: 'news-1',
    type: 'NEWS',
    title: 'OpenAI Announces GPT-5.2: The Most Advanced Frontier Model for Professional Work',
    source: {
      name: 'OpenAI',
      favicon: 'https://openai.com/favicon.ico',
      url: 'https://openai.com',
      verified: true,
    },
    imageUrl: '/images/generated/news-gpt-5-2.png',
    timestamp: TIMESTAMPS['news-1'],
    aiSummary: [
      'GPT-5.2 available in Instant, Thinking, and Pro variants for different use cases',
      'Achieves 70.9% win rate vs. top professionals on GDPval knowledge work tasks',
      '400,000 token context window with state-of-the-art reasoning benchmarks',
    ],
    xpReward: 10,
    saveCount: 4532,
    commentCount: 9,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'industry-news'],
    externalUrl: 'https://openai.com/index/introducing-gpt-5-2/',
  },
  {
    id: 'news-2',
    type: 'NEWS',
    title: 'Anthropic Raises $2B Series D as Enterprise AI Demand Surges',
    source: {
      name: 'TechCrunch',
      favicon: 'https://techcrunch.com/wp-content/uploads/2015/02/cropped-cropped-favicon-gradient.png',
      url: 'https://techcrunch.com',
      verified: true,
    },
    imageUrl: 'https://techcrunch.com/wp-content/uploads/2025/09/Screenshot-2025-09-02-at-12.22.37PM.png',
    timestamp: TIMESTAMPS['news-2'],
    aiSummary: [
      'Funding led by Google and existing investors at $60B valuation',
      'Company reports 5x revenue growth driven by Claude Enterprise adoption',
      'Plans to expand constitutional AI research and safety initiatives',
    ],
    xpReward: 10,
    saveCount: 2134,
    commentCount: 3,
    isSaved: false,
    isRead: true,
    topics: ['industry-news', 'ethics-safety'],
    externalUrl: 'https://techcrunch.com/2025/1/13/anthropic-series-d',
  },
  {
    id: 'news-3',
    type: 'NEWS',
    title: 'Meta Open-Sources Llama 4: Competitive with GPT-4 on All Benchmarks',
    source: {
      name: 'Ars Technica',
      favicon: 'https://arstechnica.com/favicon.ico',
      url: 'https://arstechnica.com',
      verified: true,
    },
    imageUrl: 'https://techcrunch.com/wp-content/uploads/2025/01/GettyImages-2173579488.jpg',
    timestamp: TIMESTAMPS['news-3'],
    aiSummary: [
      'Llama 4 405B achieves state-of-the-art results on reasoning and coding',
      'Available under permissive license for commercial use',
      'Includes new mixture-of-experts variants for efficient deployment',
    ],
    xpReward: 12,
    saveCount: 5678,
    commentCount: 7,
    isSaved: true,
    isRead: false,
    topics: ['llms', 'industry-news'],
    externalUrl: 'https://arstechnica.com/2025/1/12/meta-llama-4-release',
  },
  {
    id: 'news-4',
    type: 'NEWS',
    title: 'EU AI Act Enforcement Begins: What Companies Need to Know',
    source: {
      name: 'MIT Tech Review',
      favicon: '/images/favicons/mit-tech-review.svg',
      url: 'https://technologyreview.com',
      verified: true,
    },
    imageUrl: 'https://techcrunch.com/wp-content/uploads/2020/06/getty-facial-face-recognition.jpg',
    timestamp: TIMESTAMPS['news-4'],
    aiSummary: [
      'High-risk AI systems now require conformity assessments and audits',
      'Foundation model providers must publish training data summaries',
      'Fines up to 7% of global revenue for non-compliance',
    ],
    xpReward: 14,
    saveCount: 1892,
    commentCount: 2,
    isSaved: false,
    isRead: false,
    topics: ['ethics-safety', 'industry-news'],
    externalUrl: 'https://www.technologyreview.com/2025/1/11/eu-ai-act-enforcement',
  },

  // VIDEOS
  {
    id: 'video-1',
    type: 'VIDEO',
    title: 'A Hackers Guide to Language Models',
    source: {
      name: 'YouTube',
      favicon: 'https://www.gstatic.com/youtube/img/branding/favicon/favicon_144x144.png',
      url: 'https://youtube.com',
      verified: true,
    },
    imageUrl: 'https://img.youtube.com/vi/jkrNMKz9pWU/maxresdefault.jpg',
    timestamp: TIMESTAMPS['video-1'],
    duration: '1:30:38',
    aiSummary: [
      'Jeremy Howard explains LLMs from first principles for developers',
      'Covers tokenization, embeddings, fine-tuning, and prompt engineering',
      'Practical tips for building production LLM applications',
    ],
    xpReward: 15,
    saveCount: 3421,
    commentCount: 7,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'prompt-engineering'],
    externalUrl: 'https://www.youtube.com/watch?v=jkrNMKz9pWU',
  },
  {
    id: 'video-2',
    type: 'VIDEO',
    title: 'Andrej Karpathy: Let\'s Build GPT from Scratch',
    source: {
      name: 'YouTube',
      favicon: 'https://www.gstatic.com/youtube/img/branding/favicon/favicon_144x144.png',
      url: 'https://youtube.com',
      verified: true,
    },
    imageUrl: 'https://img.youtube.com/vi/kCc8FmEb1nY/maxresdefault.jpg',
    timestamp: TIMESTAMPS['video-2'],
    duration: '1:56:20',
    aiSummary: [
      'Step-by-step implementation of GPT architecture in pure PyTorch',
      'Covers attention mechanism, positional encoding, and training loop',
      'Best resource for deeply understanding transformer internals',
    ],
    xpReward: 20,
    saveCount: 15234,
    commentCount: 4,
    isSaved: true,
    isRead: true,
    topics: ['llms', 'research-papers'],
    externalUrl: 'https://www.youtube.com/watch?v=kCc8FmEb1nY',
  },
  {
    id: 'video-3',
    type: 'VIDEO',
    title: 'Intro to Large Language Models',
    source: {
      name: 'YouTube',
      favicon: 'https://www.gstatic.com/youtube/img/branding/favicon/favicon_144x144.png',
      url: 'https://youtube.com',
      verified: true,
    },
    imageUrl: 'https://img.youtube.com/vi/zjkBMFhNj_g/maxresdefault.jpg',
    timestamp: TIMESTAMPS['video-3'],
    duration: '59:47',
    aiSummary: [
      'Andrej Karpathy explains LLMs as operating systems of the future',
      'Covers architecture, training, security vulnerabilities, and jailbreaks',
      'Essential viewing for understanding how modern LLMs actually work',
    ],
    xpReward: 16,
    saveCount: 4521,
    commentCount: 3,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'ethics-safety'],
    externalUrl: 'https://www.youtube.com/watch?v=zjkBMFhNj_g',
  },
  {
    id: 'video-4',
    type: 'VIDEO',
    title: 'The Spelled-Out Intro to Neural Networks and Backpropagation',
    source: {
      name: 'YouTube',
      favicon: 'https://www.gstatic.com/youtube/img/branding/favicon/favicon_144x144.png',
      url: 'https://youtube.com',
      verified: true,
    },
    imageUrl: 'https://img.youtube.com/vi/VMj-3S1tku0/maxresdefault.jpg',
    timestamp: TIMESTAMPS['video-4'],
    duration: '2:25:52',
    aiSummary: [
      'Building micrograd from scratch to understand neural networks deeply',
      'Step-by-step derivation of backpropagation algorithm',
      'Foundation for understanding how transformers and LLMs learn',
    ],
    xpReward: 14,
    saveCount: 2893,
    commentCount: 1,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'research-papers'],
    externalUrl: 'https://www.youtube.com/watch?v=VMj-3S1tku0',
  },

  // TWEETS
  {
    id: 'tweet-1',
    type: 'TWEET',
    title: 'Andrej Karpathy: "Vibe Coding" - A New Way to Program with AI',
    source: {
      name: 'X (Twitter)',
      favicon: 'https://abs.twimg.com/favicons/twitter.ico',
      url: 'https://x.com',
      verified: true,
    },
    imageUrl: '/images/generated/tweet-vibe-coding.png',
    timestamp: TIMESTAMPS['tweet-1'],
    aiSummary: [
      'Coined "vibe coding" - fully giving in to AI assistance, forgetting code exists',
      'Uses Cursor Composer with voice input, accepts all diffs without reading',
      'Term went viral with 4M+ views, now in Collins Dictionary',
    ],
    xpReward: 8,
    saveCount: 5432,
    commentCount: 2,
    isSaved: false,
    isRead: false,
    topics: ['prompt-engineering', 'llms'],
    externalUrl: 'https://x.com/karpathy/status/1886192184808149383',
  },
  {
    id: 'tweet-2',
    type: 'TWEET',
    title: 'Andrej Karpathy: "I\'ve Never Felt This Behind as a Programmer"',
    source: {
      name: 'X (Twitter)',
      favicon: 'https://abs.twimg.com/favicons/twitter.ico',
      url: 'https://x.com',
      verified: true,
    },
    imageUrl: '/images/generated/tweet-behind-programmer.png',
    timestamp: TIMESTAMPS['tweet-2'],
    aiSummary: [
      'Programming profession being dramatically refactored by AI tools',
      'Could be 10X more powerful by properly stringing together new AI capabilities',
      'Calls it a "magnitude 9 career earthquake" for software development',
    ],
    xpReward: 10,
    saveCount: 3892,
    commentCount: 8,
    isSaved: true,
    isRead: false,
    topics: ['llms', 'industry-news'],
    externalUrl: 'https://x.com/karpathy/status/2004607146781278521',
  },
  {
    id: 'tweet-3',
    type: 'TWEET',
    title: 'Simon Willison: Crowdsourcing a Robust Definition of "Agent"',
    source: {
      name: 'X (Twitter)',
      favicon: 'https://abs.twimg.com/favicons/twitter.ico',
      url: 'https://x.com',
      verified: true,
    },
    imageUrl: '/images/generated/tweet-agent-definition.png',
    timestamp: TIMESTAMPS['tweet-3'],
    aiSummary: [
      'Asked community to define "agent" (AI/LLMs) in <=280 characters',
      'Generated 255 replies exploring different agent definitions',
      'Sparked valuable discussion on what makes an AI system an "agent"',
    ],
    xpReward: 12,
    saveCount: 6721,
    commentCount: 4,
    isSaved: false,
    isRead: true,
    topics: ['agents', 'llms'],
    externalUrl: 'https://x.com/simonw/status/1843290729260703801',
  },
  {
    id: 'tweet-4',
    type: 'TWEET',
    title: 'Jim Fan (NVIDIA): The Physical Turing Test for Robotics',
    source: {
      name: 'X (Twitter)',
      favicon: 'https://abs.twimg.com/favicons/twitter.ico',
      url: 'https://x.com',
      verified: true,
    },
    imageUrl: '/images/generated/tweet-physical-turing.png',
    timestamp: TIMESTAMPS['tweet-4'],
    aiSummary: [
      'On mission to solve Physical Turing Test - the next grand AI challenge',
      'Super-intelligence in text will win Nobel before chimpanzee-level agility',
      'NVIDIA team of 30 spanning foundation models, world models, embodied reasoning',
    ],
    xpReward: 11,
    saveCount: 4123,
    commentCount: 7,
    isSaved: false,
    isRead: false,
    topics: ['agents', 'industry-news'],
    externalUrl: 'https://x.com/DrJimFan/status/2003879965369290797',
  },
];

// Seeded shuffle for deterministic randomization (avoids SSR/client mismatch)
function seededShuffle<T>(array: T[], seed: number): T[] {
  const shuffled = [...array];
  let currentIndex = shuffled.length;

  // Simple seeded random number generator
  const seededRandom = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  while (currentIndex > 0) {
    const randomIndex = Math.floor(seededRandom() * currentIndex);
    currentIndex--;
    [shuffled[currentIndex], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[currentIndex]];
  }

  return shuffled;
}

// Shuffle cards with a fixed seed for consistent ordering
const shuffledContent = seededShuffle(mockContentUnshuffled, 42);
export { shuffledContent as mockContent };

// Search suggestions
export const mockSearchSuggestions: SearchSuggestion[] = [
  {
    id: 'search-1',
    query: 'attention mechanism explained',
    thumbnail: 'https://picsum.photos/seed/search-1/60/60',
    resultCount: 234,
    trending: true,
  },
  {
    id: 'search-2',
    query: 'RAG vs fine-tuning',
    thumbnail: 'https://picsum.photos/seed/search-2/60/60',
    resultCount: 156,
    trending: true,
  },
  {
    id: 'search-3',
    query: 'langchain tutorial',
    thumbnail: 'https://picsum.photos/seed/search-3/60/60',
    resultCount: 423,
    trending: false,
  },
  {
    id: 'search-4',
    query: 'prompt engineering best practices',
    thumbnail: 'https://picsum.photos/seed/search-4/60/60',
    resultCount: 312,
    trending: true,
  },
  {
    id: 'search-5',
    query: 'llama 4 fine-tuning guide',
    thumbnail: 'https://picsum.photos/seed/search-5/60/60',
    resultCount: 89,
    trending: false,
  },
  {
    id: 'search-6',
    query: 'vector database comparison',
    thumbnail: 'https://picsum.photos/seed/search-6/60/60',
    resultCount: 178,
    trending: false,
  },
  {
    id: 'search-7',
    query: 'AI agent frameworks',
    thumbnail: 'https://picsum.photos/seed/search-7/60/60',
    resultCount: 267,
    trending: true,
  },
  {
    id: 'search-8',
    query: 'transformer architecture deep dive',
    thumbnail: 'https://picsum.photos/seed/search-8/60/60',
    resultCount: 198,
    trending: false,
  },
];

// Helper functions
export const getContentByType = (type: ContentType): ContentCard[] => {
  return shuffledContent.filter((item) => item.type === type);
};

export const getContentByTopic = (topicId: string): ContentCard[] => {
  return shuffledContent.filter((item) => item.topics.includes(topicId));
};

export const getSavedContent = (): ContentCard[] => {
  return shuffledContent.filter((item) => item.isSaved);
};

export const getUnreadContent = (): ContentCard[] => {
  return shuffledContent.filter((item) => !item.isRead);
};

export const getContentById = (id: string): ContentCard | undefined => {
  return shuffledContent.find((item) => item.id === id);
};

export const getTrendingContent = (limit: number = 10): ContentCard[] => {
  return [...shuffledContent]
    .sort((a, b) => b.saveCount - a.saveCount)
    .slice(0, limit);
};

export const getRecentContent = (limit: number = 10): ContentCard[] => {
  return [...shuffledContent]
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, limit);
};

export const searchContent = (query: string): ContentCard[] => {
  const lowerQuery = query.toLowerCase();
  return shuffledContent.filter(
    (item) =>
      item.title.toLowerCase().includes(lowerQuery) ||
      item.aiSummary.some((s) => s.toLowerCase().includes(lowerQuery)) ||
      item.topics.some((t) => t.toLowerCase().includes(lowerQuery))
  );
};

export const getTrendingSuggestions = (): SearchSuggestion[] => {
  return mockSearchSuggestions.filter((s) => s.trending);
};
