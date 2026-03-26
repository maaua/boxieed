## 2024-05-24 - [Login Form Selector Consistency]
**Learning:** In projects with multiple nested IDs (e.g., `#login-form` on a section and `#login-form-element` on the form itself), CSS specificity and selector accuracy are critical. Using the wrong ID can lead to non-functional styling even if the JS works correctly.
**Action:** Always verify the specific ID of the element being styled versus its container. Use Playwright debug scripts to check computed styles if visual verification shows standard browser defaults.

## 2024-05-24 - [Password Toggle Visual Pattern]
**Learning:** A common UX pattern for password toggles involves absolute positioning inside an `.input-group`. This requires the input to have sufficient right padding to prevent text overlap with the toggle button.
**Action:** When adding a toggle button inside an input, ensure the input has `padding-right` equivalent to the button's width plus its right offset.
