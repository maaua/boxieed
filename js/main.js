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

    const errorMessageElement = document.getElementById('login-error-message');
    if (errorMessageElement) {
        errorMessageElement.textContent = ""; // Clear previous error
    }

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
        // 6. Improved error handling with DOM display
        console.error("Login failed: User not found or password incorrect.");
        if (errorMessageElement) {
            errorMessageElement.textContent = "Invalid username or password.";
        }
    }
}

// Event listener for login form submission would call handleLogin()
document.addEventListener('DOMContentLoaded', () => {
    // Ensure the form ID in index.html is 'login-form-element'
    const loginForm = document.getElementById('login-form-element'); 
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent actual form submission for this conceptual example
            console.log('Login form submission intercepted (conceptual)...');
            handleLogin(); // Call the conceptual login handler
        });

        // Clear error message when user starts typing
        loginForm.querySelectorAll('input').forEach(input => {
            input.addEventListener('input', () => {
                const errorMessageElement = document.getElementById('login-error-message');
                if (errorMessageElement) {
                    errorMessageElement.textContent = "";
                }
            });
        });
    } else {
        console.warn('Login form with ID "login-form-element" not found. Ensure it exists in index.html.');
    }

    // Password visibility toggle logic
    const togglePasswordButton = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');

    if (togglePasswordButton && passwordInput) {
        togglePasswordButton.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            // Update button text and ARIA label
            if (type === 'text') {
                togglePasswordButton.textContent = '🔒';
                togglePasswordButton.setAttribute('aria-label', 'Hide password');
            } else {
                togglePasswordButton.textContent = '👁️';
                togglePasswordButton.setAttribute('aria-label', 'Show password');
            }
        });
    }
});
