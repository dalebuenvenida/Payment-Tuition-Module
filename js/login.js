
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. GET HTML ELEMENTS
    // ==========================================

    const loginForm = document.getElementById("login-form");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const message = document.getElementById("form-message");
    const roleHint = document.getElementById("role-hint");
    const rememberCheckbox = document.getElementById("remember");
    const togglePassword = document.getElementById("toggle-password");
    const forgotLink = document.getElementById("forgot-link");


    // ==========================================
    // 2. CHECK REQUIRED ELEMENTS AND DATA
    // ==========================================

    if (!loginForm || !emailInput || !passwordInput || !message) {
        console.error("Login form elements could not be found.");
        return;
    }

    if (!window.PORTAL_DATA) {
        message.textContent = "Error: Sample data was not loaded.";
        console.error("Sample data was not loaded.");
        return;
    }

    const students = window.PORTAL_DATA.students || [];
    const personnel = window.PORTAL_DATA.treasuryPersonnel || [];


    // ==========================================
    // 3. HELPER FUNCTIONS
    // ==========================================

    function showError(errorMessage) {
        message.textContent = errorMessage;
        message.style.color = "#C1121F";
    }

    function clearError() {
        message.textContent = "";
    }

    function findAccount(accountList, enteredID) {

        return accountList.find(function (user) {

            return (
                String(user.email).toLowerCase() === enteredID ||
                String(user.id).toLowerCase() === enteredID
            );

        });

    }


    // ==========================================
    // 4. DETECT ACCOUNT WHILE TYPING
    // ==========================================

    emailInput.addEventListener("input", function () {

        const enteredID = emailInput.value.trim().toLowerCase();

        const student = findAccount(students, enteredID);
        const staff = findAccount(personnel, enteredID);

        if (student && roleHint) {
            roleHint.textContent = "Student account detected.";
        } else if (staff && roleHint) {
            roleHint.textContent = staff.role + " account detected.";
        } else if (roleHint) {
            roleHint.textContent =
                "Use your registered student or treasury account.";
        }

        clearError();

    });


    // ==========================================
    // 5. PASSWORD VISIBILITY
    // ==========================================

    passwordInput.addEventListener("input", clearError);

    if (togglePassword) {

        togglePassword.addEventListener("click", function () {

            const isHidden = passwordInput.type === "password";

            passwordInput.type = isHidden ? "text" : "password";

            togglePassword.setAttribute(
                "aria-label",
                isHidden ? "Hide password" : "Show password"
            );

            togglePassword.setAttribute(
                "aria-pressed",
                String(isHidden)
            );

        });

    }


    // ==========================================
    // 6. LOGIN SUBMISSION
    // ==========================================

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();
        clearError();

        const enteredID = emailInput.value.trim().toLowerCase();
        const enteredPassword = passwordInput.value;

        // Validate empty fields.
        if (!enteredID && !enteredPassword) {
            showError("Please enter your school email/ID and password.");
            return;
        }

        if (!enteredID) {
            showError("Please enter your school email or ID.");
            return;
        }

        if (!enteredPassword) {
            showError("Please enter your password.");
            return;
        }


        // Find matching accounts.
        const student = findAccount(students, enteredID);
        const staff = findAccount(personnel, enteredID);

        // Check passwords.
        const validStudent =
            student && student.password === enteredPassword;

        const validStaff =
            staff && staff.password === enteredPassword;


        // Identify the account.
        let loggedInUser = null;
        let destination = "";

        if (validStudent) {

            loggedInUser = student;
            destination = "student/student-dashboard.html";

        } else if (validStaff) {

            loggedInUser = staff;
            destination = "admin/admin-dashboard.html";

        } else {

            showError("Invalid school email/ID or password.");
            return;

        }


        // ==========================================
        // 7. SAVE LOGIN SESSION
        // ==========================================

        const sessionUser = {

            id: loggedInUser.id,
            email: loggedInUser.email,

            fullName: loggedInUser.fullName ||
                [
                    loggedInUser.firstName,
                    loggedInUser.middleName,
                    loggedInUser.lastName
                ].filter(Boolean).join(" "),

            role: String(loggedInUser.role).toLowerCase()

        };


        try {

            // Clear old sessions.
            sessionStorage.removeItem("currentUser");
            localStorage.removeItem("currentUser");

            // Save the new session.
            if (rememberCheckbox && rememberCheckbox.checked) {

                localStorage.setItem(
                    "currentUser",
                    JSON.stringify(sessionUser)
                );

            } else {

                sessionStorage.setItem(
                    "currentUser",
                    JSON.stringify(sessionUser)
                );

            }

        } catch (error) {

            console.error("Session storage error:", error);
            showError("Unable to save your login session.");
            return;

        }


        // Redirect to the correct dashboard.
        window.location.href = destination;

    });


    // ==========================================
    // 8. FORGOT PASSWORD PLACEHOLDER
    // ==========================================

    if (forgotLink) {

        forgotLink.addEventListener("click", function (event) {

            event.preventDefault();
            showError("Password recovery is not available yet.");

        });

    }

});
