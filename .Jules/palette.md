## 2025-05-14 - Scoped Specificity for Micro-UX Elements
**Learning:** In projects with broad container-level CSS (e.g., #login-form button { width: 100% }), micro-UX enhancements like absolute-positioned toggles require high-specificity ID selectors and explicit resets (e.g., width: auto) to avoid layout regressions.
**Action:** Always audit parent container styles for "greedy" layout properties (width, padding) before implementing sibling UI overlays.
