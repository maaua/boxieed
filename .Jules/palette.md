## 2024-05-15 - [Password Visibility Toggle Pattern]
**Learning:** When implementing a password visibility toggle, using an absolute-positioned button within a relative-positioned container prevents layout shifts. It's crucial to update the `aria-label` dynamically alongside the visual icon (emoji) to maintain accessibility. Additionally, using `type="button"` for the toggle is essential to prevent accidental form submission.
**Action:** Always wrap password inputs in a `.input-group` container, use `type="button"` for toggles, and ensure `aria-label` syncs with the visibility state.
