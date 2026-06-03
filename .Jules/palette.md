## 2025-05-14 - Password Visibility Toggle & Focus States
**Learning:** Using high-specificity selectors (#login-form-element #password) prevents style leakage and ensures UX enhancements remain stable even when parent containers have broad styles. Accessibility is improved by combining 'autocomplete', 'required', and visible focus indicators.
**Action:** Always pair password toggles with 'aria-label' updates and ensure ':focus-visible' is used for keyboard-only focus indicators.
