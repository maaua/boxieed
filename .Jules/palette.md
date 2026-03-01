## 2024-05-24 - Accessible Error Feedback
**Learning:** In static HTML/JS apps without complex frameworks, dynamic feedback like login errors is often missed by screen readers if only logged to the console or inserted without ARIA live regions.
**Action:** Implement dedicated error containers with `aria-live="polite"` and ensure they are reset on new user interactions to provide clear, accessible feedback.
