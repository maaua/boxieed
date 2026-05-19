## 2025-05-15 - Password Visibility Toggle Implementation
**Learning:** Broad CSS selectors like `#login-form button` can cause layout regressions for absolute-positioned buttons by forcing `width: 100%`. Using high-specificity selectors (e.g., `#login-form-element #toggle-password`) with `width: auto` is essential to preserve the toggle's intended size and position.
**Action:** Always audit form container styles for generic child selectors when adding new interactive elements to existing forms.
