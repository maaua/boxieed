## 2025-05-14 - Password Visibility Toggle with Specificity Guardrails
**Learning:** Broad CSS selectors (e.g., `#login-form button`) can cause layout regressions when new elements with higher specificity are added. Using combined ID selectors (e.g., `#login-form-element #toggle-password`) ensures stable positioning for absolute elements like password toggles without needing `!important`.
**Action:** Always audit existing container selectors and use high-specificity IDs for new micro-UX elements to prevent layout shifts.
