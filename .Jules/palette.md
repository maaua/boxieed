## 2025-05-14 - [Password Toggle Accessibility]
**Learning:** When implementing a password visibility toggle, updating the 'aria-label' attribute dynamically alongside the visual icon/emoji is crucial for screen reader users to understand the current state of the input.
**Action:** Always pair visual state changes with 'aria-label' updates on toggle buttons.

## 2025-05-14 - [Error Message UX]
**Learning:** For a smoother user experience, form-level error messages should be cleared immediately as the user begins to correct their input (via 'input' event), rather than waiting for another submission attempt.
**Action:** Implement 'input' event listeners to clear 'aria-live' error containers as soon as the user starts typing.
