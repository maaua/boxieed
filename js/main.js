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

    const simulatedUser = {
        username: "testuser",
        password: "password123",
        role: "Administrator",
    };

    const isPasswordValid = (username === simulatedUser.username && password === simulatedUser.password);

    if (isPasswordValid) {
        errorElement.hidden = true;
        const rolePaths = {
            "Administrator": "dashboards/admin_dashboard.html",
            "Teacher": "dashboards/teacher_dashboard.html",
            "Parent": "dashboards/parent_dashboard.html",
            "Student": "dashboards/student_dashboard.html",
            "Admission Officer": "dashboards/admission_officer_dashboard.html",
            "Exams Officer": "dashboards/exams_officer_dashboard.html",
            "Bursar": "dashboards/bursar_dashboard.html"
        };
        window.location.href = rolePaths[simulatedUser.role] || "dashboards/admin_dashboard.html";
    } else {
        errorElement.textContent = "Invalid username or password. Please try again.";
        errorElement.hidden = false;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form-element'); 
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorElement = document.getElementById('login-error');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleLogin();
        });
    }

    [usernameInput, passwordInput].forEach(input => {
        if (input) {
            input.addEventListener('input', () => {
                errorElement.hidden = true;
            });
        }
    });
});
