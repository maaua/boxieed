## 2024-05-24 - Login Accessibility and Functional Feedback
**Learning:** For static school management platforms, users benefit from immediate, accessible feedback during login. High-contrast focus states (using `:focus-visible`) and clearing errors on input are critical for both usability and accessibility.
**Action:** Always implement `:focus-visible` with the standard 'outline: 3px solid #007bff; outline-offset: 2px' and use `aria-live="polite"` for dynamic error messages.
