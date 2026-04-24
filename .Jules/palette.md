## 2025-05-14 - Password Visibility Toggle Implementation
**Learning:** Combining multiple UI enhancements (toggle + focus indicators + form validation) in a single PR can lead to exceeding line-count constraints and bundling concerns. It is better to focus on a single, well-executed feature.
**Action:** In future Palette tasks, prioritize one specific micro-UX feature and ensure it remains under the 50-line diff limit before adding secondary improvements.

**Learning:** Using `!important` on global focus indicators can be seen as poor maintainability. High-specificity ID selectors like `#login-form-element` are preferred for overriding parent styles without breaking future overrides.
**Action:** Use specific ID selectors for styling form elements instead of broad global selectors with `!important`.
