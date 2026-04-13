## 2025-05-15 - Password Visibility Toggle and Enhanced Focus Indicators
**Learning:** Implementing a password visibility toggle requires careful CSS positioning (relative container, absolute button) and explicit right padding on the input to prevent text overlap. Using ':focus-visible' ensures accessibility for keyboard users while maintaining a clean UI for mouse users.
**Action:** Always use a '.input-group' wrapper for password fields and ensure 'aria-label' and emojis are updated dynamically during the toggle event. Use high-contrast ':focus-visible' styles as a project standard.
