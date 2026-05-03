## 2025-05-14 - [Password Toggle Micro-UX]
**Learning:** Broad CSS selectors like `#login-form button` can cause layout regressions when new elements (like a password toggle) are added. Using higher-specificity ID selectors and flexbox wrappers ensures consistent UI. The choice of emoji for toggles can be subjective (Action vs. State); explicitly labeling with `aria-label` is critical for clarity.
**Action:** Always use ID-based selectors for component-specific styles and prioritize `aria-label` for any non-text or emoji-based interactive elements.
