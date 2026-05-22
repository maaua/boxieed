## 2026-05-22 - [Password Visibility and Form Accessibility]
**Learning:** Using high-specificity ID selectors like #login-form-element instead of parent container IDs ensures layout stability for absolutely positioned micro-UX elements (like password toggles). Additionally, pairing password toggles with browser-standard 'autocomplete' and 'required' attributes significantly improves both accessibility and user convenience.
**Action:** Always audit form child elements to ensure consistent ID usage and leverage semantic HTML attributes (autocomplete, required) when adding UI enhancements.
