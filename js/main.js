// Main JavaScript file for the NextGen School Management Platform

/**
 * Conceptual function to handle user login.
 * This function simulates the login process and outlines the steps involved.
 */
function handleLogin() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const username = usernameInput.value;
    const password = passwordInput.value;
    const errorMessageElement = document.getElementById('login-error-message');

    console.log(`Attempting login for: ${username}`);

    const simulatedUser = {
        username: "testuser",
        password: "password123",
        role: "Administrator"
    };

    const isPasswordValid = (username === simulatedUser.username && password === simulatedUser.password);

    if (isPasswordValid) {
        console.log("Login successful.");
        const userRole = simulatedUser.role;
        let redirectPath = '';

        switch (userRole) {
            case "Administrator":
                redirectPath = "dashboards/admin_dashboard.html";
                break;
            case "Teacher":
                redirectPath = "dashboards/teacher_dashboard.html";
                break;
            case "Parent":
                redirectPath = "dashboards/parent_dashboard.html";
                break;
            case "Student":
                redirectPath = "dashboards/student_dashboard.html";
                break;
            case "Admission Officer":
                redirectPath = "dashboards/admission_officer_dashboard.html";
                break;
            case "Exams Officer":
                redirectPath = "dashboards/exams_officer_dashboard.html";
                break;
            case "Bursar":
                redirectPath = "dashboards/bursar_dashboard.html";
                break;
            default:
                redirectPath = "index.html";
        }

        if (redirectPath) {
            window.location.href = redirectPath;
        }
    } else {
        console.error("Login failed.");
        if (errorMessageElement) {
            errorMessageElement.textContent = "Invalid username or password. Please try again.";
            errorMessageElement.style.display = 'block';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form-element'); 
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessageElement = document.getElementById('login-error-message');

    const clearError = () => {
        if (errorMessageElement) {
            errorMessageElement.style.display = 'none';
        }
    };

    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            handleLogin();
        });
    }

    if (usernameInput) usernameInput.addEventListener('input', clearError);
    if (passwordInput) passwordInput.addEventListener('input', clearError);
});
