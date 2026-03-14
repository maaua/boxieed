// Main JavaScript file for the NextGen School Management Platform

/**
 * Conceptual function to handle user login.
 * This function simulates the login process and outlines the steps involved.
 */
function handleLogin() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorElement = document.getElementById('login-error');

    const username = usernameInput.value;
    const password = passwordInput.value;

    if (errorElement) {
        errorElement.textContent = "";
        errorElement.style.display = 'none';
    }

    const simulatedUser = {
        username: "testuser",
        role: "Administrator",
    };

    const isPasswordValid = (password === "password123" && username === simulatedUser.username);

    if (isPasswordValid) {
        const userRole = simulatedUser.role;
        let redirectPath = "";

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
        window.location.href = redirectPath;
    } else {
        if (errorElement) {
            errorElement.textContent = "Invalid username or password.";
            errorElement.style.display = 'block';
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
            console.log('Login form submission intercepted...');
            handleLogin(); // Call the login handler
        });
    } else {
        console.warn('Login form with ID "login-form-element" not found. Ensure it exists in index.html.');
    }

    const togglePassword = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
            togglePassword.setAttribute('aria-label', type === 'password' ? 'Show password' : 'Hide password');
        });
    }

    const usernameInput = document.getElementById('username');
    const errorElement = document.getElementById('login-error');
    if (usernameInput && passwordInput && errorElement) {
        const clearError = () => {
            errorElement.textContent = "";
            errorElement.style.display = 'none';
        };
        usernameInput.addEventListener('input', clearError);
        passwordInput.addEventListener('input', clearError);
    }
});
