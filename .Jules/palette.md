## 2025-05-15 - [Password visibility toggle constraints]
**Learning:** Implementing a password visibility toggle requires careful coordination between HTML (for structure), CSS (for positioning to avoid layout shifts), and JS (for logic). In micro-UX tasks, bundling additional improvements like global focus indicators or extra validation can easily exceed line-count limits and dilute the PR's focus.
**Action:** Prioritize the core feature and only include essential styles and attributes (like `autocomplete`) that directly support it.

## 2025-05-15 - [Specificity in CSS overrides]
**Learning:** In projects with simple CSS, ID selectors combined with tag selectors (e.g., `#login-form-element #password`) are necessary to reliably override generic container styles without resorting to `!important`, especially when positioning absolute elements within flex wrappers.
**Action:** Use high-specificity selectors for layout-critical micro-UX components.
