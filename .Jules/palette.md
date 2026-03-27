## 2025-05-14 - [Login Form Accessibility and Feedback]
**Learning:** For password visibility toggles, using absolute positioning within a relative container allows the toggle to be visually inside the input without breaking the layout of other form elements. Synchronizing `aria-label` with the visual emoji state is crucial for screen reader accuracy.
**Action:** Always use a relative container for password inputs and absolute positioning for the toggle, ensuring both visual and ARIA states are updated in the click handler.
