## 2025-05-15 - [CSS Specificity vs !important in Micro-UX]
**Learning:** In a codebase with broad, generic selectors (like `#login-form button`), using high-specificity ID selectors (e.g., `#login-form-element #toggle-password`) is a cleaner way to override styles than relying on `!important`. It preserves CSS maintainability while ensuring the micro-UX component is styled correctly.
**Action:** Always inspect parent container IDs and use them to increase selector specificity for new UI utilities before reaching for `!important`.

## 2025-05-15 - [Stable Locators for State-Changing Elements]
**Learning:** When using Playwright to verify elements that undergo state changes (like a password toggle changing its `aria-label`), using `page.get_by_role` with a name can lead to flaky tests if the name changes during the interaction. Using a stable ID locator (e.g., `page.locator("#toggle-password")`) is more reliable for asserting state transitions.
**Action:** Prefer stable ID locators for elements whose accessible name or role might change during a user journey verification script.
