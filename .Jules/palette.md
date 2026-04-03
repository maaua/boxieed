## 2026-04-03 - Enhanced Login Form Accessibility and Usability
**Learning:** In a vanilla HTML/JS environment, wrapping an input and a button in an '.input-group' with absolute positioning for the toggle button provides a clean micro-UX enhancement for password visibility without breaking the layout. Ensuring the toggle button is in the tab order (default for <button>) but has a clear 'aria-label' is critical for accessibility.
**Action:** Always include a password visibility toggle in login forms, ensuring it's accessible via keyboard and screen readers with dynamic ARIA label updates.
