## 2026-04-29 - [Specificity Collisions in Form Styling]
**Learning:** Broad CSS selectors in the base style (like `#login-form button`) can inadvertently apply styles (like `width: 100%`) to micro-UX elements like password toggles. ID-only selectors may not be enough to override these due to lower specificity than ID+Tag combinations.
**Action:** Use high-specificity selectors (e.g., `#login-form-element #toggle-password`) and explicit property resets (`width: auto`, `background: none`) to ensure micro-interactions remain visually isolated from global form styles.
