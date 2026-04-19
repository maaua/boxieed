## 2025-05-14 - [Password Visibility Toggle Pattern]
**Learning:** When implementing a password visibility toggle, wrapping the input and button in a relative container and using absolute positioning for the button is a robust pattern. It's critical to use `type="button"` for the toggle to prevent accidental form submission. Additionally, the input must have sufficient `padding-right` to prevent text from being obscured by the toggle button.
**Action:** Always use `type="button"` on toggles within forms and ensure input padding accounts for absolute-positioned overlays.
