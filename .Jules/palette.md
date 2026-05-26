## 2025-05-14 - [Specific Selectors for Overlay UI]
**Learning:** High-specificity ID selectors like `#login-form-element #toggle-password` are essential in this codebase to override broad container styles (e.g., `#login-form button`) that otherwise apply unwanted background colors and padding to absolute-positioned icon buttons.
**Action:** Always audit parent container child selectors when adding overlay UI elements to ensure visual stability and avoid `!important` where possible.
