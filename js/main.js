// Main JavaScript file for the NextGen School Management Platform

/**
 * Conceptual function to handle user login.
 * This function simulates the login process and outlines the steps involved.
 */
function handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    console.log(`Username: ${username}, Password: (hidden)`);

    // 2. Process of looking up the user
    // Example: "Query database for user with this username"
    // This would involve an API call to a backend service.
    // const user = getUserByUsername(username); // Conceptual function
    console.log(`Searching for user: ${username}...`);
    // Simulate finding a user (replace with actual backend logic)
    const simulatedUser = {
        username: "testuser",
        // IMPORTANT: Passwords should always be hashed and salted in a real system.
        // This is a conceptual placeholder only.
        passwordHash: "hashed_password_example", // Never store plain text passwords
        role: "Administrator", // Example role
        // Other user details...
    };
    console.log("User found (simulated):", simulatedUser);

    // 3. Process of verifying the password
    // Example: "Compare provided password with stored hashed password"
    // This would involve a secure password comparison function (e.g., bcrypt.compare)
    // const isPasswordValid = comparePassword(password, user.passwordHash); // Conceptual
    console.log("Verifying password...");
    const isPasswordValid = (password === "password123" && simulatedUser.username === "testuser");
    const errorEl = document.getElementById('login-error-message');
    if (errorEl) errorEl.textContent = "";

    if (isPasswordValid) {
        console.log("Password verified.");
        // 4. Retrieve the user's role after successful authentication.
        const userRole = simulatedUser.role;
        console.log(`User role: ${userRole}`);

        // 5. Conditional logic to determine the redirect path based on the user's role.
        switch (userRole) {
            case "Administrator":
                console.log("Redirecting to admin_dashboard.html");
                // window.location.href = "admin_dashboard.html";
                break;
            case "Teacher":
                console.log("Redirecting to teacher_dashboard.html");
                // window.location.href = "teacher_dashboard.html";
                break;
            case "Parent":
                console.log("Redirecting to parent_dashboard.html");
                // window.location.href = "parent_dashboard.html";
                break;
            case "Student":
                console.log("Redirecting to student_dashboard.html");
                // window.location.href = "student_dashboard.html";
                break;
            case "Admission Officer":
                console.log("Redirecting to admission_dashboard.html");
                // window.location.href = "admission_dashboard.html";
                break;
            case "Exams Officer":
                console.log("Redirecting to exams_dashboard.html");
                // window.location.href = "exams_dashboard.html";
                break;
            case "Bursar":
                console.log("Redirecting to bursar_dashboard.html");
                // window.location.href = "bursar_dashboard.html";
                break;
            default:
                console.log("Unknown role, redirecting to a generic dashboard or error page.");
                // window.location.href = "dashboard.html"; // Or an error page
        }
    } else {
        if (errorEl) errorEl.textContent = "Invalid username or password.";
    }
}

function togglePassword() {
    const input = document.getElementById('password');
    const btn = document.getElementById('toggle-password');
    const isPass = input.type === 'password';
    input.type = isPass ? 'text' : 'password';
    btn.textContent = isPass ? '🔒' : '👁️';
    btn.setAttribute('aria-label', isPass ? 'Hide password' : 'Show password');
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('login-form-element');
    form?.addEventListener('submit', (e) => { e.preventDefault(); handleLogin(); });
    document.getElementById('toggle-password')?.addEventListener('click', togglePassword);
    document.querySelectorAll('#login-form-element input').forEach(i => {
        i.addEventListener('input', () => {
            const el = document.getElementById('login-error-message');
            if (el) el.textContent = "";
        });
    });
});
