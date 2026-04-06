## 2025-04-06 - [Password Visibility Toggle & Form UX]
**Learning:** Adding a password visibility toggle significantly improves UX for mobile and keyboard users, but must be accompanied by proper ARIA label updates to ensure screen reader accessibility. High-contrast focus indicators specifically targeting `:focus-visible` ensure accessibility for keyboard users without adding visual noise for mouse users.
**Action:** Always pair visual state changes (like emoji toggles) with dynamic `aria-label` updates and use `:focus-visible` for accessibility-compliant focus states.
