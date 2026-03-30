## 2025-05-14 - Accessible Password Visibility Toggle
**Learning:** Implementing a password visibility toggle requires careful coordination between HTML (ARIA labels), CSS (absolute positioning within an input-group), and JS (type switching and label updates). Using 'padding-right' on the input prevents text overlap with the toggle button.
**Action:** Always use 'aria-label' and update it dynamically when toggling visibility; ensure the toggle button is reachable in the tab order immediately after the password input.
