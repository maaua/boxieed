## 2024-04-26 - [Password Toggle & Focus Visibility]
**Learning:** Broad CSS selectors (e.g., #login-form button) targeting container children can cause layout regressions for absolute-positioned micro-UX elements like password toggles. High-specificity ID selectors (e.g., #login-form-element #toggle-password) are necessary to safely override parent styles and ensure proper layout.
**Action:** Always use high-specificity ID selectors for interactive micro-UX components and audit parent selectors for potential conflicts with absolute positioning.
