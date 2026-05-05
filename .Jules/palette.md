# Palette's Journal - Critical UX/Accessibility Learnings

## 2025-05-14 - Initial Setup
**Learning:** Initializing the journal for the NextGen School Management Platform.
**Action:** Follow Palette's philosophy and process for all UX enhancements.

## 2025-05-14 - Enhancing Login UX and Accessibility
**Learning:** Broad CSS selectors like `#login-form button` can cause layout issues for specialized buttons (like password toggles) when they set `width: 100%`. Using high-specificity ID selectors and `width: auto` ensures secondary actions don't break the layout. Additionally, `:focus-visible` with an `!important` outline is essential for clear keyboard navigation feedback.
**Action:** Always audit parent styles when adding absolute-positioned interactive elements within form fields.
