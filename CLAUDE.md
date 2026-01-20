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
| Sidebar | Icon-only left nav (80px) with hover tooltips |
| Header | Logo, search, streak counter, XP, user avatar |

### Sidebar Implementation

The sidebar uses a Pinterest-inspired icon-only design:

| Property | Value |
|----------|-------|
| Width | 80px (`w-20`) |
| Position | Fixed left, below header (`top-16`) |
| Z-index | `z-40` (ensures tooltips appear above content cards) |

**Navigation Items:**
- Home (House icon)
- Explore (Compass icon) - renamed from "Trending"
- Collections (Bookmark icon)
- My Learning (GraduationCap icon)

**Tooltip Behavior:**
- Hidden by default, appears on hover via `group-hover:opacity-100`
- Dark background (`--color-text-primary`) with white text
- Positioned to the right of icons (`left-full ml-3`)
- 200ms fade transition

**Key CSS classes on `<aside>`:**
- `overflow-visible` - allows tooltips to render outside sidebar bounds
- `z-40` - elevates stacking context above main content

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
| **Phase 2** | Cards & Feed - Hover states, filters, tabs, loading | ⬜ Not Started |
| **Phase 3** | Interactions - Search, save modal, detail modal, AI panel | ⬜ Not Started |
| **Phase 4** | Gamification - Streak/XP, onboarding, responsive | ⬜ Not Started |

### Phase 1 Completed Items
- [x] Next.js 15 scaffolded with TypeScript, Tailwind, App Router
- [x] Dependencies: react-masonry-css, motion, lucide-react
- [x] Design tokens in `src/app/globals.css`
- [x] Types: `src/types/` (content, user, board)
- [x] Mock data: `src/data/` (26 cards, 12 topics, user, 6 boards)
- [x] UI primitives: Button, Badge, Avatar, IconButton
- [x] Layout: Header, Sidebar (main nav only), PageLayout
- [x] Feed: MasonryGrid, ContentCard with hover animations
- [x] Main page assembled with working feed

### Phase 2 Acceptance Criteria

**Card Enhancements**
- [ ] AI Summary section shows 3 bullet points
- [ ] Action bar visible: Save (bookmark), Comments (count), External link
- [ ] "+15 XP" badge displays on cards
- [ ] Video cards show duration overlay (e.g., "12:34")
- [ ] Saved state: filled bookmark icon, subtle glow

**Interactions**
- [ ] Hover: card scales to 1.02 with elevated shadow
- [ ] Hover transition: smooth 0.2s ease-out
- [ ] Save button: pulse animation on click

**Feed Controls**
- [ ] Category pills render: Papers, Repos, Courses, News, Video, All
- [ ] Active pill: filled Pinterest red background
- [ ] Pills filter displayed cards (client-side filter)
- [ ] Tabs render: Daily Picks, For You, Following, Collections
- [ ] Active tab: underline + bold styling

**Loading States**
- [ ] Skeleton cards match real card dimensions
- [ ] Pulse animation on skeletons
- [ ] Infinite scroll: more cards load on scroll to bottom
- [ ] Loading indicator visible during fetch

#### Phase 2 Validation
1. `pnpm build && pnpm lint`
2. `/webapp-testing` + Claude Chrome Extension:
   - Screenshot: Card hover state (verify 1.02 scale + shadow)
   - Screenshot: Each category pill active state
   - Screenshot: Tab switching transitions
   - Screenshot: Skeleton loading state
   - Playwright: Click interactions filter/switch content correctly

---

### Phase 3 Acceptance Criteria

**Search**
- [ ] Search bar spans full width of header
- [ ] Focus state: Pinterest red border glow
- [ ] ⌘K keyboard shortcut opens/focuses search
- [ ] Autocomplete dropdown appears on focus/type
- [ ] 6-8 trending searches with thumbnails (40px)
- [ ] Category pills in dropdown
- [ ] Keyboard nav: ↑/↓ arrows, Enter selects, Escape closes
- [ ] Search filters displayed cards

**Save Modal**
- [ ] Opens when save button clicked on any card
- [ ] Modal has backdrop blur overlay
- [ ] Board search input at top
- [ ] "Create New Board" button visible
- [ ] 4-6 boards displayed with thumbnails and item counts
- [ ] "Suggested Boards" section based on card topics
- [ ] Click board = save + close modal + success feedback
- [ ] Close on backdrop click or X button

**Detail Modal**
- [ ] Opens when card clicked (not save button)
- [ ] Split-panel: image/content left, details right
- [ ] Right panel: title, source, category badge, AI summary
- [ ] Save and Share buttons at bottom
- [ ] Related content section (placeholder)
- [ ] Close on backdrop click, X button, or Escape key

**AI Explanation Panel**
- [ ] Located in detail modal right panel
- [ ] "Explain This" section header
- [ ] Input: "Ask AI about this content..."
- [ ] 3-4 pre-populated question chips (clickable)
- [ ] Mock AI response displays on question click
- [ ] Response structured: What | Why | How sections
- [ ] Yes/No feedback buttons below response

**State Management**
- [ ] Modal context provider wraps app
- [ ] `useModal` hook controls open/close/data
- [ ] Only one modal open at a time

#### Phase 3 Validation
1. `pnpm build && pnpm lint`
2. `/webapp-testing` + Claude Chrome Extension:
   - Screenshot: Search bar focus state with purple glow
   - Screenshot: Autocomplete dropdown with thumbnails
   - Screenshot: Save modal with board grid
   - Screenshot: Detail modal split-panel layout
   - Screenshot: AI panel with question chips + mock response
   - Playwright: ⌘K shortcut, keyboard nav, modal open/close flows

---

### Phase 4 Acceptance Criteria

**Gamification**
- [ ] Streak counter: 🔥 + day count in header
- [ ] Streak tooltip: "Keep your streak going!"
- [ ] Milestone styling at 7, 30, 100 days (different glow/badge)
- [ ] XP/gems display: 💎 + count with tooltip
- [ ] XP award animation: "+10 XP" floats up and fades (1s)
- [ ] Daily goal: progress bar showing "3/5 reads today"
- [ ] Goal completion: celebration animation + "+25 XP bonus"

**Onboarding Wizard**
- [ ] `/onboarding` route renders wizard
- [ ] Progress indicator shows current step (1/4, 2/4, etc.)
- [ ] Step 1 - Goal: 3 selectable cards (Learn AI, Career Growth, Stay Current)
- [ ] Step 2 - Experience: 3 selectable cards (Beginner, Intermediate, Advanced)
- [ ] Step 3 - Topics: 12 topic chips, select 3+ required, counter shows selection
- [ ] Step 4 - First Content: personalized card preview + "+10 XP" teaser
- [ ] Back/Continue navigation between steps
- [ ] Skip option visible
- [ ] Completion redirects to main feed

**Responsive Design**
- [ ] Mobile (<640px): 1 column grid, hamburger menu, bottom tab bar
- [ ] Tablet (640-768px): 2 columns
- [ ] Tablet (768-1024px): 3 columns, collapsible sidebar
- [ ] Desktop (1024-1280px): 4 columns
- [ ] Large desktop (>1280px): 5 columns, full sidebar
- [ ] Touch targets: minimum 44px
- [ ] No horizontal scroll at any breakpoint

**Final Polish**
- [ ] All interactive elements have visible focus states
- [ ] Transitions smooth (no jank)
- [ ] Error state placeholders for failed image loads
- [ ] Browser tab title: "AI Learning Aggregator"
- [ ] Favicon configured
- [ ] Console free of errors/warnings

#### Phase 4 Validation
1. `pnpm build && pnpm lint`
2. `/webapp-testing` + Claude Chrome Extension:
   - Screenshot: Streak counter with milestone styling (7/30/100 days)
   - Screenshot: XP float-up animation captured mid-flight
   - Screenshot: Daily goal progress bar + completion celebration
   - Screenshot: Each onboarding wizard step (4 total)
   - Screenshot: Grid layout at each breakpoint (mobile → desktop)
   - Playwright: Onboarding flow completion, XP trigger events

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
