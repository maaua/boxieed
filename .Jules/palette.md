## 2025-05-15 - [Accessible Error Feedback]
**Learning:** For optimal accessibility, form error messages should not only be announced via `aria-live` but also explicitly associated with the relevant input fields using `aria-describedby`. This ensures that screen reader users are aware of the error context when navigating back to the input.
**Action:** Always include `aria-describedby` pointing to error message containers on associated form inputs.

## 2025-05-15 - [Avoid Scope Creep in UX Tasks]
**Learning:** Even when legacy application logic (like redirection paths) appears broken, a UX agent should avoid fixing it unless it directly interferes with the intended micro-UX enhancement. Focus strictly on the interface and accessibility.
**Action:** Audit PRs to ensure changes are confined to the UI/UX layer and do not modify core application or business logic.
