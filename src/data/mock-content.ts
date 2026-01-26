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
  'repo-7': new Date('2026-01-14T08:00:00Z'), // 5 days ago
  // News
  'news-1': new Date('2026-01-19T06:00:00Z'), // 13 hours ago
  'news-2': new Date('2026-01-18T20:00:00Z'), // 23 hours ago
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
  'tweet-5': new Date('2026-01-14T21:00:00Z'), // 5 days ago
  'tweet-6': new Date('2026-01-13T16:00:00Z'), // 6 days ago
  'tweet-7': new Date('2026-01-12T11:00:00Z'), // 7 days ago
  'tweet-8': new Date('2026-01-19T07:30:00Z'), // 12 hours ago
  'tweet-9': new Date('2026-01-17T14:00:00Z'), // 2.5 days ago
  'tweet-10': new Date('2026-01-16T09:00:00Z'), // 3.5 days ago
  // New News
  'news-3': new Date('2026-01-17T15:00:00Z'), // 2 days ago
  'news-4': new Date('2026-01-16T12:00:00Z'), // 3 days ago
  'news-5': new Date('2026-01-15T08:00:00Z'), // 4 days ago
  'news-6': new Date('2026-01-14T18:00:00Z'), // 5 days ago
  'news-7': new Date('2026-01-13T10:00:00Z'), // 6 days ago
  'news-8': new Date('2026-01-12T14:00:00Z'), // 7 days ago
  'news-9': new Date('2026-01-19T04:00:00Z'), // 15 hours ago
  'news-10': new Date('2026-01-18T16:00:00Z'), // 1 day ago
  // New Repos
  'repo-6': new Date('2026-01-18T05:00:00Z'), // 1.5 days ago
  'repo-8': new Date('2026-01-15T12:00:00Z'), // 4 days ago
  'repo-9': new Date('2026-01-14T09:00:00Z'), // 5 days ago
  'repo-10': new Date('2026-01-13T20:00:00Z'), // 6 days ago
  // New Papers
  'paper-6': new Date('2026-01-16T08:00:00Z'), // 3 days ago
  'paper-7': new Date('2026-01-13T11:00:00Z'), // 6 days ago
  'paper-8': new Date('2026-01-12T16:00:00Z'), // 7 days ago
  'paper-9': new Date('2026-01-11T14:00:00Z'), // 8 days ago
  'paper-10': new Date('2026-01-10T10:00:00Z'), // 9 days ago
  // New Videos
  'video-5': new Date('2026-01-16T14:00:00Z'), // 3 days ago
  'video-6': new Date('2026-01-14T16:00:00Z'), // 5 days ago
  'video-7': new Date('2026-01-12T12:00:00Z'), // 7 days ago
  'video-8': new Date('2026-01-11T09:00:00Z'), // 8 days ago
  'video-9': new Date('2026-01-10T15:00:00Z'), // 9 days ago
  'video-10': new Date('2026-01-09T11:00:00Z'), // 10 days ago
  // New Courses
  'course-4': new Date('2026-01-15T10:00:00Z'), // 4 days ago
  'course-5': new Date('2026-01-14T12:00:00Z'), // 5 days ago
  'course-6': new Date('2026-01-13T08:00:00Z'), // 6 days ago
  'course-7': new Date('2026-01-11T16:00:00Z'), // 8 days ago
  'course-8': new Date('2026-01-10T13:00:00Z'), // 9 days ago
  'course-9': new Date('2026-01-09T09:00:00Z'), // 10 days ago
  'course-10': new Date('2026-01-08T14:00:00Z'), // 11 days ago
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
  {
    id: 'paper-6',
    type: 'PAPER',
    title: 'Chain-of-Thought Prompting Elicits Reasoning in Large Language Models',
    source: {
      name: 'arXiv',
      favicon: 'https://arxiv.org/favicon.ico',
      url: 'https://arxiv.org',
      verified: true,
    },
    imageUrl: '/images/generated/paper-chain-of-thought.png',
    timestamp: TIMESTAMPS['paper-6'],
    aiSummary: [
      'Demonstrates that prompting LLMs to show reasoning steps dramatically improves accuracy',
      'Math word problems: 17% → 58% accuracy with chain-of-thought on GSM8K',
      'Established foundation for all modern reasoning techniques',
    ],
    xpReward: 19,
    saveCount: 6234,
    commentCount: 9,
    isSaved: false,
    isRead: false,
    topics: ['prompt-engineering', 'llms', 'research-papers'],
    externalUrl: 'https://arxiv.org/abs/2201.11903',
  },
  {
    id: 'paper-7',
    type: 'PAPER',
    title: 'LoRA: Low-Rank Adaptation of Large Language Models',
    source: {
      name: 'arXiv',
      favicon: 'https://arxiv.org/favicon.ico',
      url: 'https://arxiv.org',
      verified: true,
    },
    imageUrl: '/images/generated/paper-lora.png',
    timestamp: TIMESTAMPS['paper-7'],
    aiSummary: [
      'Enables fine-tuning LLMs with 10,000x fewer trainable parameters',
      'Adds small rank decomposition matrices instead of updating all weights',
      'Standard technique for efficient model customization in production',
    ],
    xpReward: 18,
    saveCount: 7123,
    commentCount: 11,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'mlops', 'research-papers'],
    externalUrl: 'https://arxiv.org/abs/2106.09685',
  },
  {
    id: 'paper-8',
    type: 'PAPER',
    title: 'Learning Transferable Visual Models From Natural Language Supervision (CLIP)',
    source: {
      name: 'arXiv',
      favicon: 'https://arxiv.org/favicon.ico',
      url: 'https://arxiv.org',
      verified: true,
    },
    imageUrl: '/images/generated/paper-clip.png',
    timestamp: TIMESTAMPS['paper-8'],
    aiSummary: [
      'Revolutionary contrastive learning aligning images and text in shared embedding space',
      'Zero-shot image classification matching supervised models without task-specific training',
      'Foundation for DALL-E, Stable Diffusion, and modern multimodal AI',
    ],
    xpReward: 20,
    saveCount: 8932,
    commentCount: 7,
    isSaved: false,
    isRead: false,
    topics: ['computer-vision', 'nlp', 'research-papers'],
    externalUrl: 'https://arxiv.org/abs/2103.00020',
  },
  {
    id: 'paper-9',
    type: 'PAPER',
    title: 'Llama 2: Open Foundation and Fine-Tuned Chat Models',
    source: {
      name: 'arXiv',
      favicon: 'https://arxiv.org/favicon.ico',
      url: 'https://arxiv.org',
      verified: true,
    },
    imageUrl: '/images/generated/paper-llama2.png',
    timestamp: TIMESTAMPS['paper-9'],
    aiSummary: [
      'Meta releases open-weights 7B-70B models matching closed-source competitors',
      'Fine-tuned Llama 2-Chat uses RLHF for helpful, harmless responses',
      'Permissive license enables commercial use and sparked open-source LLM movement',
    ],
    xpReward: 17,
    saveCount: 5678,
    commentCount: 13,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'research-papers'],
    externalUrl: 'https://arxiv.org/abs/2307.09288',
  },
  {
    id: 'paper-10',
    type: 'PAPER',
    title: 'GPT-4 Technical Report',
    source: {
      name: 'arXiv',
      favicon: 'https://arxiv.org/favicon.ico',
      url: 'https://arxiv.org',
      verified: true,
    },
    imageUrl: '/images/generated/paper-gpt4.png',
    timestamp: TIMESTAMPS['paper-10'],
    aiSummary: [
      'Documents capabilities of GPT-4: passes bar exam, 90th percentile SAT',
      'Discusses safety mitigations and RLHF training methodology',
      'Notably omits architecture details - sparking debate on AI openness',
    ],
    xpReward: 16,
    saveCount: 9234,
    commentCount: 21,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'ethics-safety', 'research-papers'],
    externalUrl: 'https://arxiv.org/abs/2303.08774',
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
  {
    id: 'repo-6',
    type: 'REPO',
    title: 'anthropics/anthropic-sdk-python',
    source: {
      name: 'GitHub',
      favicon: 'https://github.githubassets.com/favicons/favicon.svg',
      url: 'https://github.com',
      verified: true,
    },
    imageUrl: 'https://opengraph.githubassets.com/1/anthropics/anthropic-sdk-python',
    timestamp: TIMESTAMPS['repo-6'],
    aiSummary: [
      'Official Python SDK for Claude API with async support',
      'Streaming responses, tool use, and message batching built-in',
      'Type-safe with full IDE autocomplete support',
    ],
    xpReward: 13,
    saveCount: 2341,
    commentCount: 3,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'agents'],
    externalUrl: 'https://github.com/anthropics/anthropic-sdk-python',
  },
  {
    id: 'repo-8',
    type: 'REPO',
    title: 'guidance-ai/guidance',
    source: {
      name: 'GitHub',
      favicon: 'https://github.githubassets.com/favicons/favicon.svg',
      url: 'https://github.com',
      verified: true,
    },
    imageUrl: 'https://opengraph.githubassets.com/1/guidance-ai/guidance',
    timestamp: TIMESTAMPS['repo-8'],
    aiSummary: [
      'Constrained generation language for LLMs with guaranteed structure',
      'Interleave generation, prompting, and logical control seamlessly',
      'Up to 50% faster than unconstrained generation with better outputs',
    ],
    xpReward: 14,
    saveCount: 4123,
    commentCount: 6,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'prompt-engineering'],
    externalUrl: 'https://github.com/guidance-ai/guidance',
  },
  {
    id: 'repo-9',
    type: 'REPO',
    title: 'ggerganov/llama.cpp',
    source: {
      name: 'GitHub',
      favicon: 'https://github.githubassets.com/favicons/favicon.svg',
      url: 'https://github.com',
      verified: true,
    },
    imageUrl: 'https://opengraph.githubassets.com/1/ggerganov/llama.cpp',
    timestamp: TIMESTAMPS['repo-9'],
    aiSummary: [
      'Run LLMs locally in pure C/C++ with no dependencies',
      'Supports quantization down to 2-bit for running on CPU/mobile',
      '60k+ stars - the foundation for most local LLM applications',
    ],
    xpReward: 18,
    saveCount: 7654,
    commentCount: 12,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'mlops'],
    externalUrl: 'https://github.com/ggerganov/llama.cpp',
  },
  {
    id: 'repo-10',
    type: 'REPO',
    title: 'ollama/ollama',
    source: {
      name: 'GitHub',
      favicon: 'https://github.githubassets.com/favicons/favicon.svg',
      url: 'https://github.com',
      verified: true,
    },
    imageUrl: 'https://opengraph.githubassets.com/1/ollama/ollama',
    timestamp: TIMESTAMPS['repo-10'],
    aiSummary: [
      'Run Llama, Mistral, and other LLMs locally with one command',
      'Built on llama.cpp with easy model management and API server',
      'Perfect for development, testing, and privacy-sensitive applications',
    ],
    xpReward: 15,
    saveCount: 5432,
    commentCount: 8,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'mlops'],
    externalUrl: 'https://github.com/ollama/ollama',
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
    title: 'Developing LLM Applications with LangChain',
    source: {
      name: 'DataCamp',
      favicon: 'https://avatars.githubusercontent.com/u/6276968?s=200&v=4',
      url: 'https://datacamp.com',
      verified: true,
    },
    imageUrl: '/images/generated/course-langchain-art.png',
    timestamp: TIMESTAMPS['course-2'],
    duration: '3 hours',
    aiSummary: [
      'Build AI-powered applications using LLMs, prompts, chains, and agents',
      'Covers tokenization, vector databases, and RAG memory functions',
      'Intermediate course taught by Jonathan Bennion',
    ],
    xpReward: 18,
    saveCount: 3421,
    commentCount: 2,
    isSaved: true,
    isRead: false,
    topics: ['llms', 'rag', 'agents'],
    externalUrl: 'https://www.datacamp.com/courses/developing-llm-applications-with-langchain',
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
    externalUrl: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/',
  },
  {
    id: 'course-4',
    type: 'COURSE',
    title: 'Practical Deep Learning for Coders',
    source: {
      name: 'fast.ai',
      favicon: 'https://www.fast.ai/images/favicon.ico',
      url: 'https://fast.ai',
      verified: true,
    },
    imageUrl: '/images/generated/course-fastai.png',
    timestamp: TIMESTAMPS['course-4'],
    duration: '7 weeks',
    aiSummary: [
      'Jeremy Howard\'s famous top-down approach to deep learning',
      'Build models from day one, understand theory as you progress',
      'Free course that has trained 500k+ practitioners worldwide',
    ],
    xpReward: 20,
    saveCount: 15678,
    commentCount: 24,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'computer-vision'],
    externalUrl: 'https://course.fast.ai/',
  },
  {
    id: 'course-5',
    type: 'COURSE',
    title: 'NLP Course - Hugging Face',
    source: {
      name: 'Hugging Face',
      favicon: 'https://huggingface.co/favicon.ico',
      url: 'https://huggingface.co',
      verified: true,
    },
    imageUrl: '/images/generated/course-hf-nlp.png',
    timestamp: TIMESTAMPS['course-5'],
    duration: '15 hours',
    aiSummary: [
      'Comprehensive NLP course using the Transformers library',
      'Covers fine-tuning, tokenization, and model deployment',
      'Official Hugging Face course with community support',
    ],
    xpReward: 18,
    saveCount: 9876,
    commentCount: 12,
    isSaved: false,
    isRead: false,
    topics: ['nlp', 'llms'],
    externalUrl: 'https://huggingface.co/learn/nlp-course',
  },
  {
    id: 'course-6',
    type: 'COURSE',
    title: 'Machine Learning Crash Course',
    source: {
      name: 'Google',
      favicon: 'https://www.google.com/favicon.ico',
      url: 'https://developers.google.com',
      verified: true,
    },
    imageUrl: '/images/generated/course-google-mlcc.png',
    timestamp: TIMESTAMPS['course-6'],
    duration: '15 hours',
    aiSummary: [
      'Google\'s fast-paced introduction to machine learning',
      'Includes interactive visualizations and TensorFlow exercises',
      'Used internally at Google to train new engineers',
    ],
    xpReward: 14,
    saveCount: 11234,
    commentCount: 8,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'mlops'],
    externalUrl: 'https://developers.google.com/machine-learning/crash-course',
  },
  {
    id: 'course-7',
    type: 'COURSE',
    title: 'Stanford CS229: Machine Learning',
    source: {
      name: 'Stanford Online',
      favicon: 'https://online.stanford.edu/favicon.ico',
      url: 'https://online.stanford.edu',
      verified: true,
    },
    imageUrl: '/images/generated/course-stanford-cs229.png',
    timestamp: TIMESTAMPS['course-7'],
    duration: '3 months',
    aiSummary: [
      'Andrew Ng\'s original Stanford ML course - the gold standard',
      'Rigorous mathematical foundations with practical applications',
      'Full lectures, problem sets, and lecture notes freely available',
    ],
    xpReward: 20,
    saveCount: 18765,
    commentCount: 16,
    isSaved: false,
    isRead: false,
    topics: ['llms'],
    externalUrl: 'https://cs229.stanford.edu/',
  },
  {
    id: 'course-8',
    type: 'COURSE',
    title: 'MIT 6.S191: Introduction to Deep Learning',
    source: {
      name: 'MIT',
      favicon: 'https://www.mit.edu/favicon.ico',
      url: 'https://mit.edu',
      verified: true,
    },
    imageUrl: '/images/generated/course-mit-6s191.png',
    timestamp: TIMESTAMPS['course-8'],
    duration: '1 week intensive',
    aiSummary: [
      'MIT\'s intensive intro to deep learning with updated curriculum',
      'Covers CNNs, RNNs, transformers, generative models, and RL',
      'Popular bootcamp format with hands-on TensorFlow labs',
    ],
    xpReward: 16,
    saveCount: 7654,
    commentCount: 9,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'computer-vision'],
    externalUrl: 'http://introtodeeplearning.com/',
  },
  {
    id: 'course-9',
    type: 'COURSE',
    title: 'Effective MLOps - Weights & Biases',
    source: {
      name: 'Weights & Biases',
      favicon: 'https://wandb.ai/favicon.ico',
      url: 'https://wandb.ai',
      verified: true,
    },
    imageUrl: '/images/generated/course-wandb-mlops.png',
    timestamp: TIMESTAMPS['course-9'],
    duration: '4 hours',
    aiSummary: [
      'Learn production ML best practices with experiment tracking',
      'Covers hyperparameter tuning, model versioning, and deployment',
      'Free course with W&B platform hands-on exercises',
    ],
    xpReward: 12,
    saveCount: 4567,
    commentCount: 5,
    isSaved: false,
    isRead: false,
    topics: ['mlops'],
    externalUrl: 'https://www.wandb.courses/courses/effective-mlops-model-development',
  },
  {
    id: 'course-10',
    type: 'COURSE',
    title: 'Full Stack Deep Learning',
    source: {
      name: 'FSDL',
      favicon: 'https://fullstackdeeplearning.com/favicon.ico',
      url: 'https://fullstackdeeplearning.com',
      verified: true,
    },
    imageUrl: '/images/generated/course-fsdl.png',
    timestamp: TIMESTAMPS['course-10'],
    duration: '6 weeks',
    aiSummary: [
      'Learn to ship ML-powered products from ideation to deployment',
      'Covers data management, training, deployment, and team workflows',
      'Taught by industry veterans from OpenAI, Google, and Meta',
    ],
    xpReward: 18,
    saveCount: 6789,
    commentCount: 11,
    isSaved: false,
    isRead: false,
    topics: ['mlops', 'llms'],
    externalUrl: 'https://fullstackdeeplearning.com/course/',
  },
  {
    id: 'repo-7',
    type: 'REPO',
    title: 'MLOps Zoomcamp - Free MLOps Course',
    source: {
      name: 'GitHub',
      favicon: 'https://github.githubassets.com/favicons/favicon.svg',
      url: 'https://github.com',
      verified: true,
    },
    imageUrl: 'https://github.com/DataTalksClub/mlops-zoomcamp/raw/main/images/banner.png',
    timestamp: TIMESTAMPS['repo-7'],
    aiSummary: [
      '12.8k stars - free 10-week MLOps course with hands-on projects',
      'Covers ML pipelines, model deployment, monitoring with MLflow/Prefect',
      'Community-driven with weekly office hours and peer code reviews',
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
    title: 'Anthropic Raises $13B Series F at $183B Valuation',
    source: {
      name: 'TechCrunch',
      favicon: 'https://techcrunch.com/wp-content/uploads/2015/02/cropped-cropped-favicon-gradient.png',
      url: 'https://techcrunch.com',
      verified: true,
    },
    imageUrl: 'https://techcrunch.com/wp-content/uploads/2025/09/Screenshot-2025-09-02-at-12.22.37PM.png',
    timestamp: TIMESTAMPS['news-2'],
    aiSummary: [
      'Series F co-led by Iconiq, Fidelity, and Lightspeed at $183B valuation',
      'Funding to grow enterprise adoption, deepen safety research, expand internationally',
      'Company ARR jumped from $1B to $5B in 2025 amid accelerated API usage',
    ],
    xpReward: 10,
    saveCount: 2134,
    commentCount: 3,
    isSaved: false,
    isRead: true,
    topics: ['industry-news', 'ethics-safety'],
    externalUrl: 'https://techcrunch.com/2025/09/02/anthropic-raises-13b-series-f-at-183b-valuation/',
  },
  {
    id: 'news-3',
    type: 'NEWS',
    title: 'OpenAI Announces GPT-4 Turbo with 128K Context Window',
    source: {
      name: 'The Verge',
      favicon: 'https://www.theverge.com/icons/favicon.ico',
      url: 'https://theverge.com',
      verified: true,
    },
    imageUrl: '/images/generated/news-gpt4-turbo.png',
    timestamp: TIMESTAMPS['news-3'],
    aiSummary: [
      'GPT-4 Turbo features 128K token context (300 pages of text)',
      'Updated knowledge cutoff to April 2023 with 3x cheaper pricing',
      'New JSON mode ensures valid JSON output for applications',
    ],
    xpReward: 10,
    saveCount: 3892,
    commentCount: 14,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'industry-news'],
    externalUrl: 'https://www.theverge.com/2023/11/6/23948386/openai-gpt-4-turbo-devday-2023',
  },
  {
    id: 'news-4',
    type: 'NEWS',
    title: 'The EU AI Act Is Finally Here',
    source: {
      name: 'Wired',
      favicon: 'https://www.wired.com/favicon.ico',
      url: 'https://wired.com',
      verified: true,
    },
    imageUrl: '/images/generated/news-eu-ai-act.png',
    timestamp: TIMESTAMPS['news-4'],
    aiSummary: [
      'World\'s first comprehensive AI regulation passed by European Union',
      'Establishes risk-based categories banning social scoring and real-time facial recognition',
      'Companies face fines up to 7% of global revenue for violations',
    ],
    xpReward: 12,
    saveCount: 2456,
    commentCount: 18,
    isSaved: false,
    isRead: false,
    topics: ['ethics-safety', 'industry-news'],
    externalUrl: 'https://www.wired.com/story/eu-ai-act-regulation-law/',
  },
  {
    id: 'news-5',
    type: 'NEWS',
    title: 'Google DeepMind\'s Gemini Outperforms Human Experts',
    source: {
      name: 'Ars Technica',
      favicon: 'https://cdn.arstechnica.net/favicon.ico',
      url: 'https://arstechnica.com',
      verified: true,
    },
    imageUrl: '/images/generated/news-gemini-launch.png',
    timestamp: TIMESTAMPS['news-5'],
    aiSummary: [
      'Gemini Ultra surpasses human expert performance on MMLU benchmark',
      'First model to exceed 90% on 57 academic subjects',
      'Native multimodal architecture processes text, images, audio, and video',
    ],
    xpReward: 11,
    saveCount: 4123,
    commentCount: 22,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'industry-news'],
    externalUrl: 'https://arstechnica.com/information-technology/2023/12/google-releases-gemini-its-largest-and-most-capable-ai-model/',
  },
  {
    id: 'news-6',
    type: 'NEWS',
    title: 'Amazon Invests $4B in Anthropic',
    source: {
      name: 'VentureBeat',
      favicon: 'https://venturebeat.com/favicon.ico',
      url: 'https://venturebeat.com',
      verified: true,
    },
    imageUrl: '/images/generated/news-amazon-anthropic.png',
    timestamp: TIMESTAMPS['news-6'],
    aiSummary: [
      'Amazon\'s largest venture investment ever at up to $4 billion',
      'Anthropic to use AWS as primary cloud provider for training',
      'Deal intensifies competition with Microsoft-backed OpenAI',
    ],
    xpReward: 9,
    saveCount: 1876,
    commentCount: 7,
    isSaved: false,
    isRead: false,
    topics: ['industry-news'],
    externalUrl: 'https://venturebeat.com/ai/amazon-invests-up-to-4-billion-in-anthropic-in-its-largest-venture-investment-ever/',
  },
  {
    id: 'news-7',
    type: 'NEWS',
    title: 'Biden Signs Executive Order on AI Safety',
    source: {
      name: 'Reuters',
      favicon: 'https://www.reuters.com/favicon.ico',
      url: 'https://reuters.com',
      verified: true,
    },
    imageUrl: '/images/generated/news-biden-ai-order.png',
    timestamp: TIMESTAMPS['news-7'],
    aiSummary: [
      'Sweeping executive order establishes new AI safety standards',
      'Requires companies to share safety test results with federal government',
      'Creates guidelines for government AI use and workforce impacts',
    ],
    xpReward: 10,
    saveCount: 2234,
    commentCount: 11,
    isSaved: false,
    isRead: false,
    topics: ['ethics-safety', 'industry-news'],
    externalUrl: 'https://www.reuters.com/technology/white-house-unveils-wide-ranging-action-address-ai-risks-2023-10-30/',
  },
  {
    id: 'news-8',
    type: 'NEWS',
    title: 'Nvidia\'s AI Chip Dominance Faces New Challenges',
    source: {
      name: 'Bloomberg',
      favicon: 'https://www.bloomberg.com/favicon.ico',
      url: 'https://bloomberg.com',
      verified: true,
    },
    imageUrl: '/images/generated/news-nvidia-chips.png',
    timestamp: TIMESTAMPS['news-8'],
    aiSummary: [
      'AMD, Intel, and custom chips from Google/Amazon challenge Nvidia monopoly',
      'H100 GPUs still power 80%+ of AI training workloads',
      'Supply constraints driving customers to explore alternatives',
    ],
    xpReward: 11,
    saveCount: 3456,
    commentCount: 16,
    isSaved: false,
    isRead: false,
    topics: ['industry-news', 'mlops'],
    externalUrl: 'https://www.bloomberg.com/news/articles/2024-01-18/nvidia-ai-chip-dominance-faces-growing-challenge-from-rivals',
  },
  {
    id: 'news-9',
    type: 'NEWS',
    title: 'Microsoft Copilot Now Available for All Enterprise Customers',
    source: {
      name: 'The Verge',
      favicon: 'https://www.theverge.com/icons/favicon.ico',
      url: 'https://theverge.com',
      verified: true,
    },
    imageUrl: '/images/generated/news-ms-copilot.png',
    timestamp: TIMESTAMPS['news-9'],
    aiSummary: [
      'Copilot for Microsoft 365 rolls out to all enterprise customers',
      'AI integration in Word, Excel, PowerPoint, and Teams at $30/user/month',
      'Early adopters report 30% productivity gains on document tasks',
    ],
    xpReward: 9,
    saveCount: 2678,
    commentCount: 8,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'industry-news'],
    externalUrl: 'https://www.theverge.com/2023/11/1/23942126/microsoft-365-copilot-enterprise-availability-november',
  },
  {
    id: 'news-10',
    type: 'NEWS',
    title: 'Meta Releases Llama 3 with 70B Parameter Model',
    source: {
      name: 'MIT Technology Review',
      favicon: 'https://www.technologyreview.com/favicon.ico',
      url: 'https://technologyreview.com',
      verified: true,
    },
    imageUrl: '/images/generated/news-llama3.png',
    timestamp: TIMESTAMPS['news-10'],
    aiSummary: [
      'Llama 3 70B matches GPT-4 on key benchmarks while being fully open',
      'Available for commercial use under permissive license',
      'Meta commits to releasing 400B+ parameter version later this year',
    ],
    xpReward: 12,
    saveCount: 5432,
    commentCount: 24,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'industry-news'],
    externalUrl: 'https://www.technologyreview.com/2024/04/18/1091614/meta-llama-3-large-language-model-ai/',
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
  {
    id: 'video-5',
    type: 'VIDEO',
    title: '3Blue1Brown: But What Is a Neural Network?',
    source: {
      name: 'YouTube',
      favicon: 'https://www.gstatic.com/youtube/img/branding/favicon/favicon_144x144.png',
      url: 'https://youtube.com',
      verified: true,
    },
    imageUrl: 'https://img.youtube.com/vi/aircAruvnKk/maxresdefault.jpg',
    timestamp: TIMESTAMPS['video-5'],
    duration: '19:13',
    aiSummary: [
      'Beautiful visual explanation of neural network fundamentals',
      'Uses stunning animations to illustrate neurons, weights, and activations',
      '20M+ views - the definitive intro to neural networks for visual learners',
    ],
    xpReward: 12,
    saveCount: 8765,
    commentCount: 15,
    isSaved: false,
    isRead: false,
    topics: ['llms'],
    externalUrl: 'https://www.youtube.com/watch?v=aircAruvnKk',
  },
  {
    id: 'video-6',
    type: 'VIDEO',
    title: 'Two Minute Papers: AI Can Now Generate Entire 3D Worlds',
    source: {
      name: 'YouTube',
      favicon: 'https://www.gstatic.com/youtube/img/branding/favicon/favicon_144x144.png',
      url: 'https://youtube.com',
      verified: true,
    },
    imageUrl: 'https://img.youtube.com/vi/fPEBZBpYGNI/maxresdefault.jpg',
    timestamp: TIMESTAMPS['video-6'],
    duration: '7:42',
    aiSummary: [
      'Explains cutting-edge AI research in accessible, entertaining format',
      'Covers neural radiance fields and generative 3D scene synthesis',
      'Great channel for staying current on AI research breakthroughs',
    ],
    xpReward: 8,
    saveCount: 3421,
    commentCount: 4,
    isSaved: false,
    isRead: false,
    topics: ['computer-vision', 'research-papers'],
    externalUrl: 'https://www.youtube.com/watch?v=fPEBZBpYGNI',
  },
  {
    id: 'video-7',
    type: 'VIDEO',
    title: 'Yannic Kilcher: Attention Is All You Need - Paper Explained',
    source: {
      name: 'YouTube',
      favicon: 'https://www.gstatic.com/youtube/img/branding/favicon/favicon_144x144.png',
      url: 'https://youtube.com',
      verified: true,
    },
    imageUrl: 'https://img.youtube.com/vi/iDulhoQ2pro/maxresdefault.jpg',
    timestamp: TIMESTAMPS['video-7'],
    duration: '1:07:11',
    aiSummary: [
      'Deep dive into the original transformer paper that started it all',
      'Line-by-line explanation of self-attention and multi-head attention',
      'Essential viewing for understanding modern LLM architectures',
    ],
    xpReward: 17,
    saveCount: 5678,
    commentCount: 8,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'research-papers'],
    externalUrl: 'https://www.youtube.com/watch?v=iDulhoQ2pro',
  },
  {
    id: 'video-8',
    type: 'VIDEO',
    title: 'AI Explained: What Is ChatGPT Doing... and Why Does It Work?',
    source: {
      name: 'YouTube',
      favicon: 'https://www.gstatic.com/youtube/img/branding/favicon/favicon_144x144.png',
      url: 'https://youtube.com',
      verified: true,
    },
    imageUrl: 'https://img.youtube.com/vi/flXrLGPY3SU/maxresdefault.jpg',
    timestamp: TIMESTAMPS['video-8'],
    duration: '28:45',
    aiSummary: [
      'Explains how ChatGPT works without requiring math background',
      'Covers tokenization, next-token prediction, and emergent capabilities',
      'Perfect primer for non-technical audiences curious about LLMs',
    ],
    xpReward: 10,
    saveCount: 4321,
    commentCount: 6,
    isSaved: false,
    isRead: false,
    topics: ['llms'],
    externalUrl: 'https://www.youtube.com/watch?v=flXrLGPY3SU',
  },
  {
    id: 'video-9',
    type: 'VIDEO',
    title: 'Stanford CS229: Machine Learning Full Course',
    source: {
      name: 'YouTube',
      favicon: 'https://www.gstatic.com/youtube/img/branding/favicon/favicon_144x144.png',
      url: 'https://youtube.com',
      verified: true,
    },
    imageUrl: 'https://img.youtube.com/vi/jGwO_UgTS7I/maxresdefault.jpg',
    timestamp: TIMESTAMPS['video-9'],
    duration: '1:14:32',
    aiSummary: [
      'Andrew Ng\'s legendary Stanford ML course, free on YouTube',
      'Covers supervised learning, deep learning, and practical ML systems',
      'Foundational course taken by millions of ML practitioners worldwide',
    ],
    xpReward: 20,
    saveCount: 12345,
    commentCount: 18,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'mlops'],
    externalUrl: 'https://www.youtube.com/watch?v=jGwO_UgTS7I',
  },
  {
    id: 'video-10',
    type: 'VIDEO',
    title: 'DeepMind: AlphaFold - The Making of a Scientific Breakthrough',
    source: {
      name: 'YouTube',
      favicon: 'https://www.gstatic.com/youtube/img/branding/favicon/favicon_144x144.png',
      url: 'https://youtube.com',
      verified: true,
    },
    imageUrl: 'https://img.youtube.com/vi/gg7WjuFs8F4/maxresdefault.jpg',
    timestamp: TIMESTAMPS['video-10'],
    duration: '14:16',
    aiSummary: [
      'Documentary on how AlphaFold solved 50-year protein folding problem',
      'Behind-the-scenes look at DeepMind\'s research process',
      'Inspiring example of AI solving fundamental scientific challenges',
    ],
    xpReward: 13,
    saveCount: 6543,
    commentCount: 9,
    isSaved: false,
    isRead: false,
    topics: ['research-papers'],
    externalUrl: 'https://www.youtube.com/watch?v=gg7WjuFs8F4',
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
  {
    id: 'tweet-5',
    type: 'TWEET',
    title: 'Yann LeCun: Self-Supervised Learning is the Key to Human-Level AI',
    source: {
      name: 'X (Twitter)',
      favicon: 'https://abs.twimg.com/favicons/twitter.ico',
      url: 'https://x.com',
      verified: true,
    },
    imageUrl: '/images/generated/tweet-ylecun-ssl.png',
    timestamp: TIMESTAMPS['tweet-5'],
    aiSummary: [
      'Argues current LLMs are limited by autoregressive nature',
      'Self-supervised learning from video will enable world models',
      'Meta AI focusing on JEPA architecture for next-gen reasoning',
    ],
    xpReward: 12,
    saveCount: 3245,
    commentCount: 15,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'research-papers'],
    externalUrl: 'https://x.com/ylecun/status/1752847639673684340',
  },
  {
    id: 'tweet-6',
    type: 'TWEET',
    title: 'Sam Altman: AGI Will Be Achieved This Decade',
    source: {
      name: 'X (Twitter)',
      favicon: 'https://abs.twimg.com/favicons/twitter.ico',
      url: 'https://x.com',
      verified: true,
    },
    imageUrl: '/images/generated/tweet-sama-agi.png',
    timestamp: TIMESTAMPS['tweet-6'],
    aiSummary: [
      'OpenAI CEO predicts AGI within the 2020s',
      'Emphasizes importance of safety and alignment research',
      'Notes compute scaling is not the only path forward',
    ],
    xpReward: 9,
    saveCount: 7821,
    commentCount: 42,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'ethics-safety', 'industry-news'],
    externalUrl: 'https://x.com/sama/status/1745481612660580722',
  },
  {
    id: 'tweet-7',
    type: 'TWEET',
    title: 'François Chollet: ARC Prize Challenge Results',
    source: {
      name: 'X (Twitter)',
      favicon: 'https://abs.twimg.com/favicons/twitter.ico',
      url: 'https://x.com',
      verified: true,
    },
    imageUrl: '/images/generated/tweet-chollet-arc.png',
    timestamp: TIMESTAMPS['tweet-7'],
    aiSummary: [
      'ARC Prize 2024: Best AI achieved 55.5% on public eval set',
      'Demonstrates gap between narrow AI and general intelligence',
      'Challenges notion that scale alone leads to AGI',
    ],
    xpReward: 14,
    saveCount: 2876,
    commentCount: 8,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'research-papers'],
    externalUrl: 'https://x.com/fchollet/status/1869407366493204712',
  },
  {
    id: 'tweet-8',
    type: 'TWEET',
    title: 'Jeremy Howard: Practical Deep Learning for Coders 2024',
    source: {
      name: 'X (Twitter)',
      favicon: 'https://abs.twimg.com/favicons/twitter.ico',
      url: 'https://x.com',
      verified: true,
    },
    imageUrl: '/images/generated/tweet-jhoward-fastai.png',
    timestamp: TIMESTAMPS['tweet-8'],
    aiSummary: [
      'Announcing updated fast.ai course for 2024',
      'Covers transformers, diffusion models, and practical deployment',
      'Free course reaching 500k+ students worldwide',
    ],
    xpReward: 10,
    saveCount: 4532,
    commentCount: 12,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'prompt-engineering'],
    externalUrl: 'https://x.com/jeremyphoward/status/1745582345120358574',
  },
  {
    id: 'tweet-9',
    type: 'TWEET',
    title: 'David Ha: Creative AI and Emergent Behavior',
    source: {
      name: 'X (Twitter)',
      favicon: 'https://abs.twimg.com/favicons/twitter.ico',
      url: 'https://x.com',
      verified: true,
    },
    imageUrl: '/images/generated/tweet-hardmaru-creative.png',
    timestamp: TIMESTAMPS['tweet-9'],
    aiSummary: [
      'Explores emergence of creativity in AI systems',
      'Sakana AI working on nature-inspired AI architectures',
      'Demonstrates AI art generation with evolutionary algorithms',
    ],
    xpReward: 11,
    saveCount: 1987,
    commentCount: 5,
    isSaved: false,
    isRead: false,
    topics: ['agents', 'llms'],
    externalUrl: 'https://x.com/hardmaru/status/1747847621178347893',
  },
  {
    id: 'tweet-10',
    type: 'TWEET',
    title: 'Ilya Sutskever: What We Learned from GPT-4',
    source: {
      name: 'X (Twitter)',
      favicon: 'https://abs.twimg.com/favicons/twitter.ico',
      url: 'https://x.com',
      verified: true,
    },
    imageUrl: '/images/generated/tweet-ilya-gpt4.png',
    timestamp: TIMESTAMPS['tweet-10'],
    aiSummary: [
      'Reflects on unexpected emergent capabilities at scale',
      'Discusses importance of data quality over quantity',
      'Hints at new research directions beyond transformers',
    ],
    xpReward: 15,
    saveCount: 9234,
    commentCount: 28,
    isSaved: false,
    isRead: false,
    topics: ['llms', 'research-papers'],
    externalUrl: 'https://x.com/ilyasut/status/1742682593869398765',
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

// Get content by type, sorted by saveCount (trending)
export const getTrendingByType = (type: ContentType): ContentCard[] => {
  return shuffledContent
    .filter((item) => item.type === type)
    .sort((a, b) => b.saveCount - a.saveCount);
};

// Get content by type, sorted by timestamp (newest first)
export const getRecentByType = (type: ContentType): ContentCard[] => {
  return shuffledContent
    .filter((item) => item.type === type)
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};
