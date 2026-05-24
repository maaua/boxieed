## 2025-05-14 - Accessible Password Visibility Toggle
**Learning:** Implementing a password visibility toggle requires careful coordination between HTML structure, CSS positioning, and JS state management. High-specificity selectors (e.g., `#login-form-element #toggle-password`) are necessary to override generic form styles without using `!important`.
**Action:** Always wrap password inputs in a relative container when adding toggles to ensure stable absolute positioning of the icon.
