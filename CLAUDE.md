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

### Colors (Pinterest Light Theme)
- Primary: `#E60023` (Pinterest red - CTAs, active states)
- Backgrounds: `#FFFFFF` (main/cards), `#F5F5F5` (elevated), `#EFEFEF` (search)
- Text: `#111111` (primary), `#5F5F5F` (secondary), `#767676` (muted)
- Accents: `#F97316` (coral), `#17A34A` (green/XP), `#1877F2` (blue/links)

### Spacing
Uses 8px base unit grid. Border radius: 6px (sm), 10px (md), 16px (lg).

## Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Main feed with MasonryGrid, "Picks for you" header |
| `/collections` | Collections | Saved items (isSaved: true), single-row grid, max 5 items |
| `/explore` | Explore | "Explore the best of AI" - 6 category carousels with 10 cards each, anchor link navigation (#tweets, #news, etc.) |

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
| ContentCard | Variable-height card with image, title, source, actions (custom SVG icons matching sidebar style) |
| MasonryGrid | Pinterest-style variable-height grid layout |
| ContentCarousel | Horizontal scrolling carousel with arrow navigation (for Explore page) |
| CarouselArrowButton | Circular 40x40px arrow button with Framer Motion fade animation |
| SearchBar | Full-width with visual autocomplete dropdown |
| SaveModal | Board picker with create new board option |
| DetailModal | Split-panel with content + AI explanation |
| Sidebar | Icon-only left nav (80px) with hover tooltips |
| Header | Logo, search, streak counter, XP, user avatar |

### State Management

The app uses React Context for shared state across pages.

**SavedContentContext** (`src/context/SavedContentContext.tsx`)

| Export | Type | Description |
|--------|------|-------------|
| `SavedContentProvider` | Component | Wraps app in `layout.tsx` via `Providers.tsx` |
| `useSavedContent()` | Hook | Returns `{ content, savedContent, toggleSave, isSaved }` |

**How it works:**
- `content`: All 60 cards with current `isSaved` state
- `savedContent`: Pre-filtered array of saved cards only
- `toggleSave(id)`: Toggles save state, persists to localStorage
- `isSaved(id)`: Check if specific card is saved

**localStorage persistence:**
- Key: `ai-learning-saved-content`
- Stores only IDs array (not full objects)
- Hydration-safe with `isHydrated` flag to prevent SSR mismatch

### Sidebar Implementation

The sidebar uses a Pinterest-inspired icon-only design:

| Property | Value |
|----------|-------|
| Width | 80px (`w-20`) |
| Position | Fixed left, below header (`top-16`) |
| Z-index | `z-40` (ensures tooltips appear above content cards) |

**Navigation Items (Pinterest-style custom SVG icons):**
- Home - outline with door (inactive), filled with smile (active)
- Explore (Circular lens icon) - filled when active, outline when inactive. **Hover menu** shows category links (#tweets, #news, #repos, #papers, #videos, #courses)
- Collections (Two rectangles) - filled when active, outline when inactive
- Create (Plus in rounded square) - opens dropdown menu ("Create Track", "Create Collection")

**Tooltip Behavior:**
- Hidden by default, appears on hover via `group-hover:opacity-100`
- Dark background (`--color-text-primary`) with white text
- Positioned to the right of icons (`left-full ml-3`)
- 200ms fade transition

**Routing:**
- Uses Next.js `Link` component for client-side navigation
- Active state determined by `usePathname()` hook
- Home (`/`) uses exact match; other routes use `startsWith()`

**Key CSS classes on `<aside>`:**
- `overflow-visible` - allows tooltips to render outside sidebar bounds
- `z-40` - elevates stacking context above main content

### ContentCarousel Component

Horizontal scrolling carousel for category sections on the Explore page.

**File:** `src/components/feed/ContentCarousel.tsx`

| Prop | Type | Description |
|------|------|-------------|
| `id` | `string?` | Optional HTML id for anchor link navigation |
| `title` | `string` | Section header text |
| `items` | `ContentCard[]` | Cards to display |
| `onSave` | `(id: string) => void` | Save toggle callback |
| `onCardClick` | `(card: ContentCard) => void` | Card click handler |

**Features:**
- Horizontal scroll with `scroll-snap-type: x mandatory`
- Hidden scrollbar (cross-browser: `-webkit-scrollbar`, `scrollbar-width`)
- Left/right gradient fades indicating more content
- Arrow buttons that show/hide based on scroll position
- `ResizeObserver` for responsive arrow visibility
- Fixed 280px card width with `flex-shrink-0`

**Arrow Button Component:** `src/components/ui/CarouselArrowButton.tsx`
- 40x40px circular button with `shadow-lg`
- Framer Motion `AnimatePresence` for fade in/out
- Lucide `ChevronLeft`/`ChevronRight` icons

### ContentCard Icons

Card action icons use custom SVGs matching sidebar style (not Lucide):

| Icon | Behavior |
|------|----------|
| Bookmark | Toggle save/unsave via `useSavedContent().toggleSave(id)` |
| Comment | Placeholder (shows comment count) |
| External Link | Opens `card.externalUrl` in new tab with `noopener,noreferrer` |

**Icon styling:**
- `strokeWidth={2.8}` for visual weight matching sidebar
- `w-4 h-4` size with `text-[var(--color-text-primary)]`
- `focus-visible:ring-2` (not `focus:`) to avoid click ring on mouse users

### Header Gamification Icons

Custom SVG icons for streak and XP display in the header:

| Component | File | Description |
|-----------|------|-------------|
| `StreakIcon` | `src/components/ui/StreakIcon.tsx` | Fire/flame icon (🔥) with orange fill |
| `GemIcon` | `src/components/ui/GemIcon.tsx` | Diamond icon (💎) with blue fill |

**Icon styling (matches app's outline-based style):**
- `viewBox="0 0 24 24"` coordinate space
- `strokeWidth={2}` thick black outline
- `stroke="#111111"` dark outline color
- `strokeLinecap="round"` and `strokeLinejoin="round"` for smooth corners
- Colored fills: `#FF9600` (orange/fire), `#1CB0F6` (blue/gem)

### Generated Images

Custom algorithmic art generated with p5.js for cards without reliable external images:

| File | Description |
|------|-------------|
| `news-gpt-5-2.png` | Neural emergence art (deep blue/cyan flowing particles) |
| `tweet-vibe-coding.png` | Wave particles (coral/cyan palette) |
| `tweet-behind-programmer.png` | Circuit nodes (purple/blue palette) |
| `tweet-agent-definition.png` | Hierarchical nodes (green/cyan palette) |
| `tweet-physical-turing.png` | Particle swarm (orange/green palette) |
| `course-langchain-art.png` | Interconnected chains (green/cyan DataCamp palette) |

**Interactive generators:**
- `/images/generated/tweet-art-generator.html?theme={name}` - Themes: `vibe-coding`, `behind-programmer`, `agent-definition`, `physical-turing`
- `/images/generated/course-langchain-art.html` - LangChain course art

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

## Implementation Phases

| Phase | Focus | Status |
|-------|-------|--------|
| **Phase 1** | Foundation - Layout, components, light theme (Pinterest-style) | ✅ Complete |


### Phase 1 Completed Items
- [x] Next.js 15 scaffolded with TypeScript, Tailwind, App Router
- [x] Dependencies: react-masonry-css, motion, lucide-react
- [x] Design tokens in `src/app/globals.css`
- [x] Types: `src/types/` (content, user, board)
- [x] Mock data: `src/data/` (60 cards, 12 topics, user, 6 boards)
- [x] UI primitives: Button, Badge, Avatar, IconButton
- [x] Layout: Header, Sidebar (main nav only), PageLayout
- [x] Feed: MasonryGrid, ContentCard with hover animations
- [x] Main page assembled with working feed
- [x] XP badges removed from ContentCard (gamification deferred to Phase 4)
- [x] Content type and timestamp badges removed from ContentCard (cleaner visual design)
- [x] Duration badges removed from ContentCard (cleaner visual design)
- [x] Create button added to sidebar (bordered Plus icon with tooltip)
- [x] Sidebar icons redesigned with Pinterest-style custom SVGs (filled/outline states)
- [x] Collections page with saved content display (`/collections` route)
- [x] Sidebar navigation updated to use Next.js Link routing with `usePathname()`
- [x] Bookmark save/unsave toggle with cross-page state sync (React Context + localStorage)
- [x] Custom SVG icons for card actions (bookmark, comment, external link)
- [x] External link opens in new tab with security attributes
- [x] Real URLs for all external content (videos, news, tweets)
- [x] Generated algorithmic art for tweet cards and GPT-5.2 news
- [x] MLOps Zoomcamp reclassified from COURSE to REPO (it's a GitHub repo)
- [x] DataCamp course: real "Developing LLM Applications with LangChain" with algorithmic art
- [x] DeepLearning.AI course URL fixed, using real social image
- [x] Removed MIT Tech Review news card (invalid URL)
- [x] Streak (fire) and XP (gem) icons redesigned with thick black outlines + colored fills
- [x] Explore page with 6 horizontal carousel sections (Trending Tweets, Latest News, Trending Repos, New Papers, New Videos, New Courses)
- [x] ContentCarousel component with scroll-snap, hidden scrollbar, and fade-in/out arrow buttons
- [x] CarouselArrowButton component with Framer Motion animations
- [x] Data helpers: `getTrendingByType()` and `getRecentByType()` for category filtering
- [x] Explore page expanded: "Explore the best of AI" header with byline
- [x] Explore page: 60 cards total (10 per category) with sentence-case titles
- [x] Explore hover menu: sidebar Explore icon shows category links on hover
- [x] Anchor link navigation: each carousel has id for scroll-to (#tweets, #news, etc.)
- [x] Mock data expanded: +6 tweets, +8 news, +4 repos, +5 papers, +6 videos, +7 courses

### Mock Data: Real External URLs

All `externalUrl` fields point to real, working URLs:

| Type | Count | Sources |
|------|-------|---------|
| Videos | 10 | YouTube (Karpathy, Jeremy Howard, 3Blue1Brown, Two Minute Papers, Yannic Kilcher, Stanford, DeepMind) |
| News | 10 | OpenAI, TechCrunch, The Verge, Wired, Ars Technica, VentureBeat, Reuters, Bloomberg, MIT Tech Review |
| Tweets | 10 | @karpathy, @simonw, @DrJimFan, @ylecun, @sama, @fchollet, @jeremyphoward, @hardmaru, @ilyasut |
| Papers | 10 | arXiv (Attention, Constitutional AI, ReAct, Scaling Laws, RAG, CoT, LoRA, CLIP, Llama 2, GPT-4) |
| Repos | 10 | GitHub (huggingface, langchain, openai, microsoft, vllm, anthropic, guidance-ai, llama.cpp, ollama, DataTalksClub) |
| Courses | 10 | Coursera, DataCamp, DeepLearning.AI, fast.ai, Hugging Face, Google, Stanford, MIT, W&B, FSDL |

---

## Anti-Patterns to Avoid

| Pattern | Why It's Bad |
|---------|--------------|
| ❌ No search | Particle's 1.0/5 failure - users can't find content |
| ❌ Hidden save buttons | Must be visible, not hover-only |
| ❌ Blocking AI modals | Use split-panel pattern instead |
| ❌ Hearts/punishment | XP is additive only - no loss mechanics |

**GitHub:** https://github.com/scarnyc/ai-learning-ui-prototype

## Claude Code Settings

**Configuration file:** `.claude/settings.json`

### Enabled Plugins

| Plugin | Slash Commands | Description |
|--------|----------------|-------------|
| `commit-commands` | `/commit`, `/commit-push-pr`, `/clean_gone` | Git workflow automation |
| `document-skills` | `/webapp-testing`, `/pdf`, `/xlsx`, `/pptx`, `/docx`, `/frontend-design`, `/canvas-design`, `/algorithmic-art`, `/slack-gif-creator`, `/skill-creator`, `/mcp-builder`, `/theme-factory`, `/doc-coauthoring`, `/internal-comms`, `/brand-guidelines`, `/web-artifacts-builder` | Document creation + UI testing |
| `frontend-design` | `/frontend-design` | Production-grade UI components |
| `context7` | (auto via MCP) | Up-to-date library documentation |
| `hookify` | `/hookify`, `/hookify:help`, `/hookify:list`, `/hookify:configure`, `/writing-rules` | Create hooks to prevent unwanted behaviors |
| `typescript-lsp` | (auto) | TypeScript language server diagnostics |
| `python-lsp` | (auto) | Python language server diagnostics |
| `code-simplifier` | TBD | Code simplification and refactoring |
| `explanatory-output` | (auto) | Claude explains reasoning before tool calls |

### Enabled MCPs (user-level: `~/.claude/.mcp.json`)

| MCP | Tools | Description |
|-----|-------|-------------|
| `jira` | `jira_get_issue`, `jira_create_issue`, `jira_search`, `jira_transition_issue`, +31 more | JIRA project management (35 tools) |
| `markitdown` | `convert_to_markdown` | Convert PDF, DOCX, XLSX, HTML, images to Markdown |
| `serena` | Semantic navigation tools | Code understanding and navigation |

#### MCP Environment Variable Setup

MCP servers requiring credentials use environment variables. The setup:

1. **`~/.claude/.mcp.json`** - Defines MCP servers with `${VAR}` references:
   ```json
   {
     "mcpServers": {
       "jira": {
         "command": "jira-mcp",
         "env": {
           "JIRA_URL": "${JIRA_URL}",
           "JIRA_API_TOKEN": "${JIRA_API_TOKEN}"
         }
       }
     }
   }
   ```

2. **`~/.claude/.envrc`** - Contains the actual values (token from macOS Keychain):
   ```bash
   export JIRA_URL="https://your-site.atlassian.net"
   export JIRA_API_TOKEN=$(security find-generic-password -s "JIRA_API_TOKEN" -w)
   ```

3. **`~/.zshrc`** - Sources the `.envrc` so Claude Code inherits the vars:
   ```bash
   source ~/.claude/.envrc
   ```

**Why not direnv?** `direnv` only loads `.envrc` when you're IN that directory. Claude Code runs from project directories, so `~/.claude/.envrc` never loads via direnv. Sourcing from `.zshrc` makes vars globally available.

**Why not `settings.json` env field?** The `env` field only accepts static strings, not shell commands. The keychain pattern `$(security ...)` wouldn't work.

### Disabled (enable on-demand via `/mcp` or `/plugin`)

| Plugin/MCP | Purpose |
|------------|---------|
| `firebase` | Firebase backend integration |
| `greptile` | AI code review with full codebase context |
| `feature-dev` | Guided feature development workflow |
| `code-review` | Code review automation |
| `pr-review-toolkit` | Heavyweight PR review agents |
| `ralph-loop` | Autonomous iteration loop |
| `stripe` | Payment integration |
| `huggingface-skills` | ML model tools |

### Testing the UI

Use Playwright-based testing via the webapp-testing skill:

```bash
/webapp-testing
```
