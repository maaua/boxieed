## 2025-05-14 - [Password Toggle and Global Focus Indicators]
**Learning:** In a legacy static codebase without a design system, a global `:focus-visible` rule with `!important` is an effective way to enforce accessibility across all interactive elements without requiring per-component overrides. Using emoji icons (`👁️`, `🙈`) provides immediate visual delight and cross-platform recognition for micro-features like password visibility.
**Action:** Apply `:focus-visible` globally for accessibility and use `aria-label` + `title` for dual-purpose (screen reader + tooltip) feedback on icon buttons.
