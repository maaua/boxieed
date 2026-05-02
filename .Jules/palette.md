## 2025-05-14 - Password visibility toggle implementation
**Learning:** Broad CSS selectors like `#login-form button` can interfere with absolute positioning of siblings (like a password toggle) if they enforce 100% width.
**Action:** Use higher specificity ID selectors for layout-critical form elements and avoid broad container-child selectors for positioning.
