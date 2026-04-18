## 2024-05-23 - [Password Toggle Accessibility & Layout]
**Learning:** Broad CSS selectors like `#login-form button` can unintentionally style absolute-positioned elements (like a password toggle) as full-width blocks, breaking the layout. Using high-specificity ID selectors (e.g., `#login-form-element #toggle-password`) and setting `width: auto` ensures the toggle remains correctly sized and positioned.
**Action:** Always use high-specificity selectors for micro-UX components that reside within containers with broad styles to prevent layout regressions.
