## 2024-04-11 - [Password Toggle & Form Accessibility]
**Learning:** Broad CSS selectors like `#login-form button` can cause layout regressions for absolute-positioned elements (like password toggles) if they set `width: 100%`. Additionally, using `padding-right` on password inputs is critical to prevent overlapping text with the toggle button, especially when the input type changes.

**Action:** Always use high-specificity ID selectors or attribute selectors (e.g., `button[type="submit"]`) to isolate styles for form buttons, and ensure inputs have sufficient padding when hosting internal controls.
