## 2024-05-24 - [Password Visibility Toggle Specificity]
**Learning:** Broad selectors like `#login-form input` in this codebase can override more specific ID-only selectors (like `#password`) because the combined selector has higher specificity. This often leads to needing `!important` or even more specific selectors to apply layout changes like padding.
**Action:** When overriding styles for elements within a container, use a combined selector (e.g., `#login-form-element #password`) to match or exceed the specificity of the container's general rules, avoiding the need for `!important`.
