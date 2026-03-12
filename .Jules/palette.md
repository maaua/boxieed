## 2026-03-12 - Improving Login Feedback and Accessibility
**Learning:** For static prototypes with placeholder logic, small updates to link UI elements to real DOM values and adding accessible error states significantly improves the developer/user testability. Using `aria-live` for error messages and `:focus-visible` for high-contrast focus indicators are essential micro-UX wins.
**Action:** Always check if placeholder logic can be easily connected to the DOM and ensure any newly added dynamic feedback is accessible to screen readers via ARIA attributes.
