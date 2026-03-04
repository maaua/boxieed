// Main JavaScript file for the NextGen School Management Platform

/**
 * Functional function to handle user login.
 * This function handles the login process and provides user feedback.
 */
function handleLogin() {
    // 1. Retrieve username and password from the login form in index.html
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const username = usernameInput.value;
    const password = passwordInput.value;

    console.log("Attempting to retrieve username and password from form...");
    console.log(`Username: ${username}, Password: (hidden)`);

    // 2. Process of looking up the user
    console.log(`Searching for user: ${username}...`);
    // Simulate finding a user (replace with actual backend logic)
    const simulatedUser = {
        username: "testuser",
        // IMPORTANT: Passwords should always be hashed and salted in a real system.
        passwordHash: "hashed_password_example",
        role: "Administrator",
    };

    const userFound = (username === simulatedUser.username);
    console.log("User found (simulated):", userFound ? simulatedUser : "None");

    // 3. Process of verifying the password
    console.log("Verifying password...");
    const isPasswordValid = (password === "password123" && userFound);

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
                console.log("Redirecting to admission_dashboard.html");
                window.location.href = "dashboards/admission_officer_dashboard.html";
                break;
            case "Exams Officer":
                console.log("Redirecting to exams_dashboard.html");
                window.location.href = "dashboards/exams_officer_dashboard.html";
                break;
            case "Bursar":
                console.log("Redirecting to bursar_dashboard.html");
                window.location.href = "dashboards/bursar_dashboard.html";
                break;
            default:
                console.log("Unknown role, redirecting to a generic dashboard or error page.");
                window.location.href = "index.html";
        }
    } else {
        // 6. Basic error handling
        console.error("Login failed: User not found or password incorrect.");
        const errorMessageElement = document.getElementById('login-error-message');
        if (errorMessageElement) {
            errorMessageElement.textContent = "Invalid username or password.";
            errorMessageElement.style.display = 'block';
        }
    }
}

// Event listener for login form submission would call handleLogin()
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form-element'); 
    const errorMessageElement = document.getElementById('login-error-message');

    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            console.log('Login form submission intercepted...');
            handleLogin();
        });

        // Clear error message when user starts typing
        loginForm.addEventListener('input', () => {
            if (errorMessageElement) {
                errorMessageElement.style.display = 'none';
            }
        });
    } else {
        console.warn('Login form with ID "login-form-element" not found. Ensure it exists in index.html.');
    }
});
