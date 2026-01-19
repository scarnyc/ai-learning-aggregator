---
name: validate-changes
enabled: true
event: stop
action: block
---

## Validation Required Before Completion

Before marking this work complete, verify the following:

### 1. Build & Lint (Required)
Run and confirm both commands pass:
```bash
pnpm build && pnpm lint
```

If either fails, fix the issues before completing.

### 2. Visual Testing (Recommended)
After build passes, run `/webapp-testing` with Claude Chrome Extension to capture:
- Screenshots of new/changed UI states
- Playwright tests for click interactions

### Phase-Specific Checklist
Refer to the current phase's Acceptance Criteria in CLAUDE.md and verify all items are complete.

---

**Block completion if build or lint has not been run or has failed.**
