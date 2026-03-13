// Main JavaScript file for the NextGen School Management Platform

/**
 * Conceptual function to handle user login.
 * This function simulates the login process and outlines the steps involved.
 */
function handleLogin() {
    // 1. Retrieve username and password from the login form in index.html
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const username = usernameInput.value;
    const password = passwordInput.value;
    console.log("Attempting to retrieve username and password from form...");

    // 2. Process of looking up the user
    console.log(`Searching for user: ${username}...`);
    // Simulate finding a user (replace with actual backend logic)
    const simulatedUser = {
        username: "testuser",
        // IMPORTANT: Passwords should always be hashed and salted in a real system.
        passwordHash: "hashed_password_example",
        role: "Administrator", // Example role
    };

    // 3. Process of verifying the password
    console.log("Verifying password...");
    const isPasswordValid = (password === "password123" && username === simulatedUser.username);

    if (isPasswordValid) {
        console.log("Password verified.");
        // 4. Retrieve the user's role after successful authentication.
        const userRole = simulatedUser.role;
        console.log(`User role: ${userRole}`);

        // 5. Conditional logic to determine the redirect path based on the user's role.
        switch (userRole) {
            case "Administrator":
                window.location.href = "dashboards/admin_dashboard.html";
                break;
            case "Teacher":
                window.location.href = "dashboards/teacher_dashboard.html";
                break;
            case "Parent":
                window.location.href = "dashboards/parent_dashboard.html";
                break;
            case "Student":
                window.location.href = "dashboards/student_dashboard.html";
                break;
            case "Admission Officer":
                window.location.href = "dashboards/admission_officer_dashboard.html";
                break;
            case "Exams Officer":
                window.location.href = "dashboards/exams_officer_dashboard.html";
                break;
            case "Bursar":
                window.location.href = "dashboards/bursar_dashboard.html";
                break;
            default:
                console.log("Unknown role, redirecting to a generic dashboard or error page.");
                window.location.href = "dashboards/admin_dashboard.html";
        }
    } else {
        // 6. Basic error handling
        console.error("Login failed: User not found or password incorrect.");
        const errorMessageElement = document.getElementById('login-error-message');
        if (errorMessageElement) {
            errorMessageElement.textContent = "Invalid username or password. Please try again.";
            errorMessageElement.style.display = 'block';
        }
    }
}

// Event listener for login form submission would call handleLogin()
document.addEventListener('DOMContentLoaded', () => {
    // Ensure the form ID in index.html is 'login-form-element'
    const loginForm = document.getElementById('login-form-element'); 
    const errorMessageElement = document.getElementById('login-error-message');
    const inputs = document.querySelectorAll('#login-form-element input');

    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent actual form submission for this conceptual example
            handleLogin();
        });

        // Clear error message when user starts typing
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (errorMessageElement) {
                    errorMessageElement.style.display = 'none';
                }
            });
        });
    } else {
        console.warn('Login form with ID "login-form-element" not found. Ensure it exists in index.html.');
    }
});
