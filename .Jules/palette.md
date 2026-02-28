## 2025-05-15 - [Accessible Login Feedback and Focus States]
**Learning:** For static vanilla JS projects, accessibility can be significantly improved with native HTML attributes (`required`, `autocomplete`) and CSS `:focus-visible`. Implementing `aria-live="polite"` on error containers ensures that dynamically added text is announced by screen readers.
**Action:** Always include `autocomplete` and `required` on login forms and use `:focus-visible` for high-contrast keyboard focus indicators.
