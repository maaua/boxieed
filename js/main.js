// Main JavaScript file for the NextGen School Management Platform

/**
 * Conceptual function to handle user login.
 * This function simulates the login process and outlines the steps involved.
 */
function handleLogin() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessageElement = document.getElementById('login-error-message');

    if (!usernameInput || !passwordInput) return;

    const username = usernameInput.value;
    const password = passwordInput.value;

    const simulatedUser = {
        username: "testuser",
        passwordHash: "password123",
        role: "Administrator",
    };

    const isPasswordValid = (password === simulatedUser.passwordHash && username === simulatedUser.username);

    if (isPasswordValid) {
        if (errorMessageElement) {
            errorMessageElement.style.display = 'none';
        }

        const userRole = simulatedUser.role;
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
                window.location.href = "dashboards/admin_dashboard.html";
        }
    } else {
        if (errorMessageElement) {
            errorMessageElement.textContent = "Invalid username or password.";
            errorMessageElement.style.display = 'block';
        }
    }
}

// Event listener for login form submission would call handleLogin()
document.addEventListener('DOMContentLoaded', () => {
    // Ensure the form ID in index.html is 'login-form-element'
    const loginForm = document.getElementById('login-form-element'); 
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent actual form submission
            handleLogin();
        });

        // UX: Clear error message when user starts typing
        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');
        const errorMessageElement = document.getElementById('login-error-message');

        const clearError = () => {
            if (errorMessageElement) {
                errorMessageElement.style.display = 'none';
            }
        };

        if (usernameInput) usernameInput.addEventListener('input', clearError);
        if (passwordInput) passwordInput.addEventListener('input', clearError);
    } else {
        console.warn('Login form with ID "login-form-element" not found. Ensure it exists in index.html.');
    }
});
