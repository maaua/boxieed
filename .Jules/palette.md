## 2025-05-11 - Stable Login Form Styling
**Learning:** Broad CSS selectors like `#login-form button` can cause layout regressions when specific elements are upgraded or have their attributes dynamically changed. Using high-specificity ID selectors (e.g., `#login-form-element #toggle-password`) ensures that styling remains stable and atomic.
**Action:** Always prefer ID-based selectors for interactive elements within complex forms to prevent side effects from generic container styles.
