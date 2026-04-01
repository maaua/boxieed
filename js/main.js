// Main JavaScript file for the NextGen School Management Platform

/**
 * Conceptual function to handle user login.
 * This function simulates the login process and outlines the steps involved.
 */
function handleLogin() {
    // Clear previous error message
    const errorMessageElement = document.getElementById('login-error-message');
    if (errorMessageElement) {
        errorMessageElement.textContent = "";
    }

    // 1. Retrieve username and password from the login form in index.html
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const username = usernameInput ? usernameInput.value : "";
    const password = passwordInput ? passwordInput.value : "";

    console.log("Attempting to retrieve username and password from form...");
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
                window.location.href = "dashboards/admin_dashboard.html";
                break;
            case "Teacher":
                console.log("Redirecting to teacher_dashboard.html");
                window.location.href = "dashboards/teacher_dashboard.html";
                break;
            case "Parent":
                console.log("Redirecting to parent_dashboard.html");
                window.location.href = "dashboards/parent_dashboard.html";
                break;
            case "Student":
                console.log("Redirecting to student_dashboard.html");
                window.location.href = "dashboards/student_dashboard.html";
                break;
            case "Admission Officer":
                console.log("Redirecting to admission_officer_dashboard.html");
                window.location.href = "dashboards/admission_officer_dashboard.html";
                break;
            case "Exams Officer":
                console.log("Redirecting to exams_officer_dashboard.html");
                window.location.href = "dashboards/exams_officer_dashboard.html";
                break;
            case "Bursar":
                console.log("Redirecting to bursar_dashboard.html");
                window.location.href = "dashboards/bursar_dashboard.html";
                break;
            default:
                console.log("Unknown role, redirecting to a generic dashboard or error page.");
                if (errorMessageElement) {
                    errorMessageElement.textContent = "Unknown user role.";
                }
        }
    } else {
        // 6. Basic error handling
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
    }

    // Password visibility toggle
    const togglePasswordButton = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');

    if (togglePasswordButton && passwordInput) {
        togglePasswordButton.addEventListener('click', () => {
            const isPassword = passwordInput.getAttribute('type') === 'password';
            passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
            togglePasswordButton.textContent = isPassword ? '🔒' : '👁️';
            togglePasswordButton.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
        });
    }

    // Clear error on input
    const inputs = document.querySelectorAll('#login-form-element input');
    const errorMessageElement = document.getElementById('login-error-message');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (errorMessageElement) {
                errorMessageElement.textContent = "";
            }
        });
    });
});
