// Main JavaScript file for the NextGen School Management Platform

/**
 * Conceptual function to handle user login.
 * This function simulates the login process and outlines the steps involved.
 */
function handleLogin() {
    // 1. Retrieve username and password from the login form in index.html
    // Example:
    // const usernameInput = document.getElementById('username');
    // const passwordInput = document.getElementById('password');
    // const username = usernameInput.value;
    // const password = passwordInput.value;
    console.log("Attempting to retrieve username and password from form...");
    // For demonstration, we'll use placeholder values
    const username = "testuser"; 
    const password = "password123";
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
    const isPasswordValid = (password === "password123" && simulatedUser.username === "testuser"); // Simplified for this example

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
        console.error("Login failed.");
        const msg = document.getElementById('login-error-message');
        if (msg) { msg.textContent = "Invalid credentials."; msg.style.display = 'block'; }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('toggle-password');
    const pwd = document.getElementById('password');
    if (btn && pwd) {
        btn.addEventListener('click', () => {
            const isPwd = pwd.type === 'password';
            pwd.type = isPwd ? 'text' : 'password';
            btn.textContent = isPwd ? '🙈' : '👁️';
            btn.setAttribute('aria-label', isPwd ? 'Hide password' : 'Show password');
        });
    }
    const form = document.getElementById('login-form-element');
    if (form) form.addEventListener('submit', (e) => { e.preventDefault(); handleLogin(); });
});
