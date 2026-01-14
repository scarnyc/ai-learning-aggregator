# UX Pattern Library

## Patterns to Adopt

### 1. Masonry Grid

**Seen in:** Pinterest
**Category:** Feed Layout
**Priority:** High

**What it is:**
> Variable-height cards arranged in columns, maximizing screen real estate. Cards flow naturally into available spaces regardless of their individual heights, creating a visually dynamic feed.

**Why it works:**
> Creates visual interest and feels organic rather than rigid. Accommodates different content sizes (images, videos, text excerpts) without forcing uniform dimensions. Maximizes content density while maintaining scanability.

**Implementation notes:**
> CSS Grid with `masonry-auto-flow` property (or JavaScript fallback like Masonry.js). Use 8-16px gutters between cards. Implement responsive columns: 2 on tablet, 4-6 on desktop. Consider lazy loading for performance.

**Screenshot reference:**
> `screenshots/pinterest/feed-masonry-layout.png`

---

### 2. Streak System

**Seen in:** Duolingo
**Category:** Engagement
**Priority:** High

**What it is:**
> Daily engagement counter that tracks consecutive days of activity. Includes "freeze" protection items that can be purchased or earned, allowing users to maintain streaks when they miss a day.

**Why it works:**
> Creates powerful loss aversion psychology - users don't want to "break" their streak. Drives daily return visits and habitual engagement. The accumulated streak count creates a "sunk cost" that increases switching costs. Freeze items add a monetization angle while reducing anxiety.

**Implementation notes:**
> Display counter prominently in header/navigation. Send streak reminder notifications (push/email). Implement streak freeze items in a shop/reward system. Consider "streak repair" for recently broken streaks as a recovery mechanism.

**Screenshot reference:**
> `screenshots/duolingo/streak-counter-header.png`

---

### 3. Split-Panel AI Tutor

**Seen in:** DataCamp
**Category:** AI UX
**Priority:** High

**What it is:**
> AI assistance presented in a collapsible side panel alongside the main content or workspace. Features an "Ask or Comment" input field and delivers structured, contextual responses without taking over the screen.

**Why it works:**
> Non-intrusive design that doesn't interrupt the user's primary workflow. AI guidance remains available but optional. Users can reference AI help while simultaneously viewing their content/code. Creates a "tutor at your side" feel rather than "AI blocking your work."

**Implementation notes:**
> Collapsible side panel (300-400px width). "Ask or Comment" text input at bottom. Structured response format with headers, code blocks, bullet points. Panel state persists across navigation. Keyboard shortcut to toggle (e.g., Cmd+/).

**Screenshot reference:**
> `screenshots/datacamp/ai-tutor-side-panel.png`

---

### 4. Board/Collections System

**Seen in:** Pinterest
**Category:** Save & Organize
**Priority:** High

**What it is:**
> Named collections with customizable cover images. Users can save items to existing boards or create new ones on the fly. Boards are shareable and support collaboration with other users.

**Why it works:**
> Creates user investment through personalized organization. The effort spent curating boards increases switching costs. Enables personal taxonomies that match individual mental models. Sharing/collaboration features add social stickiness.

**Implementation notes:**
> Save button triggers board picker modal. "Create new board" option always visible. Auto-suggest board based on content type. Cover image auto-generated from first item or manually set. Share options: link, collaborators, public/private toggle.

**Screenshot reference:**
> `screenshots/pinterest/board-picker-modal.png`

---

### 5. Visual Search Suggestions

**Seen in:** Pinterest
**Category:** Search
**Priority:** High

**What it is:**
> Search autocomplete that displays thumbnail images alongside text suggestions, not just text strings. Often includes a "trending searches" section with visual previews.

**Why it works:**
> Visual context helps users identify the right result faster than text alone. More engaging than traditional text-only dropdowns. Reduces cognitive load by previewing what results might look like. Trending section enables discovery even without a specific query.

**Implementation notes:**
> Search dropdown with image grid layout. Thumbnails sized 40-60px. Show 6-8 visual suggestions with images. Include "trending" section with larger thumbnail previews. Debounce API calls (200-300ms). Keyboard navigation support.

**Screenshot reference:**
> `screenshots/pinterest/search-visual-suggestions.png`

---

### 6. Entity Linking

**Seen in:** Particle
**Category:** Content
**Priority:** High

**What it is:**
> Automatic recognition and highlighting of people, places, organizations, and concepts within content. These entities become interactive links that open more information (hover cards, dedicated pages).

**Why it works:**
> Adds contextual depth without requiring users to leave the content. Enables serendipitous discovery through related entities. Demonstrates platform intelligence and content understanding. Creates "rabbit hole" engagement patterns.

**Implementation notes:**
> Use Named Entity Recognition (NER) to tag content during ingestion. Render as styled inline links (subtle underline or highlight). Hover cards show entity summary + image. Click navigates to entity page with related content. Consider entity "following" for personalization.

**Screenshot reference:**
> `screenshots/particle/entity-links-article.png`

---

### 7. Quick Yes/No Buttons

**Seen in:** DataCamp
**Category:** AI UX
**Priority:** High

**What it is:**
> Simple two-button confirmation interface after AI explanations, typically asking "Make sense?" or "Was this helpful?" with clear Yes/No options.

**Why it works:**
> Reduces friction by requiring minimal effort (single click vs. typing feedback). Keeps learning momentum intact. Gathers valuable signal about AI response quality. Creates a conversational feel without conversation overhead.

**Implementation notes:**
> Two buttons below AI response: "Yes" (green/positive) and "No" (neutral). Keyboard shortcuts (1/2 or Y/N) for power users. "No" triggers follow-up ("What was confusing?"). Track responses for AI quality monitoring. Consider thumbs up/down icons as alternative.

**Screenshot reference:**
> `screenshots/datacamp/ai-feedback-buttons.png`

---

### 8. Curator Commentary

**Seen in:** Deepstash
**Category:** Content Cards
**Priority:** Medium

**What it is:**
> Brief personal introduction or commentary from the curator displayed above or alongside curated content. Includes curator avatar, name, and 1-2 lines of context.

**Why it works:**
> Builds trust through human attribution. Adds context for why content was selected. Differentiates curated content from algorithmic feeds. Creates connection between reader and curator. Enables following specific curators.

**Implementation notes:**
> Avatar (32-40px) + curator name + brief commentary (max 140 chars). Position above content card or in card header. Link to curator profile. "Follow curator" action. Curator badge/verification for quality signals.

**Screenshot reference:**
> `screenshots/deepstash/curator-commentary-card.png`

---

### 9. XP Preview on CTA

**Seen in:** Duolingo
**Category:** Engagement
**Priority:** Medium

**What it is:**
> Displaying the reward (XP, points, badges) directly on call-to-action buttons before the user takes action. Example: "START +10 XP" instead of just "START".

**Why it works:**
> Pre-commitment through visible reward preview. Provides clear value exchange ("do this, get that"). Motivates action by making reward concrete rather than abstract. Creates micro-anticipation before each action.

**Implementation notes:**
> Badge or inline text on CTA buttons showing points to be earned. Consistent styling (e.g., "+10 XP" in accent color). Variable rewards for different content difficulty/length. Consider animations when points are earned to reinforce the preview.

**Screenshot reference:**
> `screenshots/duolingo/xp-preview-button.png`

---

### 10. Dual Related Content

**Seen in:** Deepstash
**Category:** Discovery
**Priority:** Medium

**What it is:**
> Two distinct "related content" sections after a piece of content: (1) Different perspectives on the same source material, and (2) Similar topics from different sources.

**Why it works:**
> Maximizes engagement by offering multiple continuation paths. Respects user intent (stay with source vs. explore topic). Enables both depth (same source) and breadth (same topic). Creates serendipitous discovery opportunities.

**Implementation notes:**
> Section 1: "More from [Source Name]" - other curated takes on same article/book. Section 2: "Related Topics" - content on similar themes. Different visual treatment to distinguish sections. 3-4 items per section. Horizontal scroll or grid layout.

**Screenshot reference:**
> `screenshots/deepstash/dual-related-content.png`

---

## Anti-Patterns to Avoid

### 1. No Search

**Seen in:** Particle

**What it is:**
> Omitting search functionality entirely from the platform, forcing users to rely solely on algorithmic feeds or manual browsing to find content.

**Why it fails:**
> Users expect to find specific content on demand. Creates frustration when users remember seeing something but can't locate it. Reduces platform utility for goal-oriented use cases. Makes returning to saved/interesting content nearly impossible.

**Better alternative:**
> Implement at minimum a basic keyword search. Enhance with filters (date, topic, source). Consider semantic search for AI learning content. Add "recent searches" and search history.

---

### 2. Apple-only Auth

**Seen in:** Particle

**What it is:**
> Limiting authentication options to Apple Sign-In only, excluding Google, email/password, and other common authentication methods.

**Why it fails:**
> Significantly limits potential audience to Apple ecosystem users. Android/Windows users cannot access the platform at all. Creates unnecessary friction even for Apple users who prefer other methods. Poor accessibility from a business growth perspective.

**Better alternative:**
> Offer multiple auth options: Google, Apple, email/password at minimum. Consider social logins (GitHub for developer audiences). Magic link/passwordless as modern alternative. SSO for enterprise use cases.

---

### 3. Hidden Save Actions

**Seen in:** Particle

**What it is:**
> Save/bookmark actions that only appear on hover, hidden by default when viewing content cards or articles.

**Why it fails:**
> Mobile/touch users can't access hover states at all. Desktop users may not discover the feature exists. Adds friction to a high-value action (saving = engagement). Violates progressive disclosure - save is primary, not secondary.

**Better alternative:**
> Always-visible save button on content cards. Consistent position (bottom-right or top-right corner). Clear iconography (bookmark icon universally understood). State change on hover for additional options, but base action always visible.

---

### 4. No AI Toggle

**Seen in:** DataCamp

**What it is:**
> AI assistance that cannot be disabled or minimized by users who prefer to work without AI guidance.

**Why it fails:**
> Power users may find AI suggestions distracting or condescending. Creates one-size-fits-all experience that doesn't respect user autonomy. Some users want to struggle/figure things out independently. Can feel intrusive for experienced users.

**Better alternative:**
> Global AI toggle in settings (on/off). Per-session dismiss option. Adjustable AI verbosity levels (minimal hints vs. full explanations). "Don't show again" for specific suggestion types. Remember preferences across sessions.

---

### 5. Hearts as Pure Friction

**Seen in:** Duolingo

**What it is:**
> Limited "lives" or "hearts" system that blocks progress when depleted, with no alternative path except waiting or paying.

**Why it fails:**
> Creates frustration at worst possible moment (when user is struggling). Punishes exactly the users who need more practice. Can cause rage-quits and churn. Feels punitive rather than motivating. Poor learning design (errors are learning opportunities).

**Better alternative:**
> Always provide an alternative path like "Practice Mode" to earn hearts back through review. Offer heart refills as rewards for completed lessons. Consider removing hearts for paid users entirely. Use hearts as gentle pacing, not hard blocks.

---
