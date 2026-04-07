## 2025-05-14 - Add password visibility toggle and improve focus accessibility

**Learning:** Implementing a password visibility toggle improves usability by allowing users to verify their input, while high-contrast focus indicators specifically for keyboard users (using `:focus-visible`) enhance accessibility without affecting mouse users. Wrapping the input and toggle in a relative-positioned container and using absolute positioning for the toggle button prevents layout shifts when the input type changes.

**Action:** For all future form implementations, prioritize adding visibility toggles for password fields and ensure interactive elements have clear, high-contrast focus indicators using the established codebase style (`outline: 3px solid #007bff; outline-offset: 2px`). Always use ARIA labels to ensure icon-only buttons are accessible to screen readers.
