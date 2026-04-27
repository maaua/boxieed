## 2025-04-27 - [Consistent parent IDs for CSS and JS]
**Learning:** Using inconsistent parent IDs (e.g., `#login-form` vs `#login-form-element`) between pre-existing CSS and newly added JS logic can lead to functional failures and styling regressions if not audited carefully.
**Action:** Always audit both CSS and JS files for existing parent container selectors before adding new interactive elements to ensure consistent targeting and avoid specificity or connectivity issues.
