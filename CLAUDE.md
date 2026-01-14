# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **UI prototype project** for an AI Learning Aggregator platform - a "Pinterest for AI Learning" that combines visual discovery, AI-powered personalization, and gamified engagement. The README.md contains the complete specification including design system, component specs, and implementation phases.

**Target Users:** Tech professionals and students learning AI/ML concepts

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19
- **Styling:** Tailwind CSS with custom design tokens
- **Animations:** Framer Motion
- **Layout:** CSS Grid + Masonry (react-masonry-css or native CSS)
- **Icons:** Lucide React
- **State:** React hooks (useState, useContext for prototype)

## Commands

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Run linting
pnpm lint
```

## Design System Reference

The design tokens are defined in README.md. Key values:

### Colors (Dark Editorial Theme)
- Primary: `#7C3AED` (purple - CTAs, active states)
- Backgrounds: `#0F0F0F` (main), `#1A1A1A` (cards), `#262626` (elevated)
- Text: `#FFFFFF` (primary), `#A3A3A3` (secondary), `#737373` (muted)
- Accents: `#F97316` (coral), `#10B981` (green/XP), `#3B82F6` (blue/links)

### Spacing
Uses 8px base unit grid. Border radius: 6px (sm), 10px (md), 16px (lg).

## Architecture

The prototype implements these core user flows:

1. **Feed Discovery** - Masonry grid with content cards, category pills, tab navigation
2. **Search** - Visual autocomplete with thumbnails and trending suggestions
3. **Content Detail** - Modal with AI explanation panel and related content
4. **Save Flow** - Pinterest-style board picker for collections
5. **Gamification** - Streak counter, XP system, daily goals
6. **Onboarding** - Multi-step wizard capturing goals, experience level, topic interests

## Key Components

| Component | Description |
|-----------|-------------|
| ContentCard | Variable-height card with image, title, source, AI summary, actions |
| MasonryGrid | Pinterest-style variable-height grid layout |
| SearchBar | Full-width with visual autocomplete dropdown |
| SaveModal | Board picker with create new board option |
| DetailModal | Split-panel with content + AI explanation |
| Sidebar | Left navigation with topics and gamification stats |
| Header | Logo, search, streak counter, XP, user avatar |

## Reference Materials

- `README.md` - Complete UI specification with ASCII wireframes and CSS
- `synthesis/pattern-library.md` - UX patterns adopted from competitive analysis
- `synthesis/recommendations.md` - Feature prioritization (P0/P1/P2)
- `screenshots/` - Competitive analysis screenshots (Pinterest, Duolingo, DataCamp, Deepstash, Particle)

## Implementation Notes

- Search is critical (Particle scored 1.0/5 for missing it entirely)
- Save actions must be visible, not hidden on hover only
- AI explanations should use split-panel pattern, not blocking modals
- Masonry grid is the gold standard for visual discovery
- Gamification should feel earned, not cheap

## Claude Code Settings

This project uses a lean plugin/MCP configuration to reduce startup context (~30% → ~15%).

### Enabled by Default

| Plugin | Purpose |
|--------|---------|
| `commit-commands` | Git workflow (`/commit`, `/commit-push-pr`) |
| `document-skills` | Includes `/webapp-testing` for Playwright UI testing |
| `frontend-design` | Production-grade UI components |
| `context7` | Up-to-date library documentation |

### Disabled by Default (enable on-demand via `/mcp` or `/plugin`)

| Plugin/MCP | Purpose |
|------------|---------|
| `greptile` | AI code review - analyzes PRs with full codebase context |
| `firebase` | Firebase backend integration |
| `serena` | Semantic code navigation tools |
| `pr-review-toolkit` | Heavyweight PR review agents |
| `stripe` | Payment integration |
| `huggingface-skills` | ML model tools |

### Testing the UI

Use Playwright-based testing via the webapp-testing skill:

```bash
/document-skills:webapp-testing
```

**Configuration file:** `.claude/settings.json`
