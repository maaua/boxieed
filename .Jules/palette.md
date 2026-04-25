# Palette's Journal - Critical UX Learnings

## 2024-05-23 - Reusable Password Visibility Toggle Pattern
**Learning:** In a vanilla HTML/CSS/JS environment, a robust password toggle requires:
1. A relative-positioned wrapper.
2. An absolute-positioned button inside the wrapper.
3. Padding-right on the input to prevent text overlap.
4. `type="button"` on the toggle to avoid form submission.
5. Dynamic updates to `aria-label` and `title` for accessibility.
**Action:** Use the `.password-wrapper` and `#toggle-password` pattern for all password fields in this platform.
