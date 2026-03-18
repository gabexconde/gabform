// --- 1. SELECT ELEMENTS ---
const form = document.getElementById("registrationForm");
const firstName = document.getElementById("firstName");
const middleName = document.getElementById("middleName");
const lastName = document.getElementById("lastName");
const course = document.getElementById("course");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

// Toggles
const togglePassword = document.getElementById("togglePassword");
const toggleConfirm = document.getElementById("toggleConfirm");

// Modal Elements
const confirmModal = document.getElementById("confirmModal");
const cancelBtn = document.getElementById("cancelBtn");
const proceedBtn = document.getElementById("proceedBtn");

// --- 2. LIVE NAME VALIDATION & AUTO-FORMAT ---
[firstName, middleName, lastName].forEach(field => {
    // Instant feedback: No numbers allowed while typing
    field.addEventListener("input", function() {
        const errorElement = this.closest(".form-group").querySelector(".error");
        if (/\d/.test(this.value)) {
            errorElement.textContent = "Numbers are not allowed in names";
            this.style.borderColor = "#dc3545"; // Red for error
        } else {
            errorElement.textContent = "";
            this.style.borderColor = this.value.trim() ? "#2ecc71" : ""; // Green if valid text
        }
    });

    // Format names (Capitalize First Letters) on blur
    field.addEventListener("blur", function() {
        if (this.value.trim()) {
            this.value = this.value
                .toLowerCase()
                .split(' ')
                .filter(word => word.length > 0)
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');
        }
    });
});

// --- 3. REUSABLE PASSWORD TOGGLE (SVG VERSION) ---
function setupToggle(toggleBtn, inputField) {
    if (!toggleBtn || !inputField) return;

    toggleBtn.addEventListener("click", function() {
        const isPassword = inputField.getAttribute("type") === "password";
        inputField.setAttribute("type", isPassword ? "text" : "password");

        // Toggle SVG visibility within this specific wrapper
        const eyeOpen = this.querySelector(".eyeOpen") || this.querySelector("#eyeOpen");
        const eyeClosed = this.querySelector(".eyeClosed") || this.querySelector("#eyeClosed");

        if (isPassword) {
            eyeOpen.classList.add("hidden");
            eyeClosed.classList.remove("hidden");
        } else {
            eyeOpen.classList.remove("hidden");
            eyeClosed.classList.add("hidden");
        }
    });
}
setupToggle(togglePassword, password);
setupToggle(toggleConfirm, confirmPassword);

// --- 4. PASSWORD STRENGTH METER ---
password.addEventListener("input", function() {
    const val = password.value;
    let strength = 0;
    
    if (val.length >= 8) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[@$!%*?&]/.test(val)) strength++;

    const configs = [
        { width: "0%", color: "#ddd", label: "" },
        { width: "25%", color: "#ff4d4d", label: "WEAK" },
        { width: "50%", color: "#ffa500", label: "FAIR" },
        { width: "75%", color: "#2ecc71", label: "GOOD" },
        { width: "100%", color: "#27ae60", label: "STRONG!" }
    ];

    strengthBar.style.width = configs[strength].width;
    strengthBar.style.backgroundColor = configs[strength].color;
    strengthText.textContent = configs[strength].label;
    strengthText.style.color = configs[strength].color;
});

// --- 5. MODAL FLOW ---
form.addEventListener("submit", function(e) {
    e.preventDefault();
    confirmModal.classList.remove("hidden"); // Show custom CSS modal
});

cancelBtn.addEventListener("click", () => {
    confirmModal.classList.add("hidden");
});

proceedBtn.addEventListener("click", () => {
    confirmModal.classList.add("hidden");
    validateAndSubmit();
});

// --- 6. FINAL VALIDATION & SUBMISSION ---
function validateAndSubmit() {
    let isValid = true;
    const hasNumber = /\d/;

    // Clear all previous error text
    document.querySelectorAll(".error").forEach(err => err.textContent = "");

    // Name Checks
    if (hasNumber.test(firstName.value)) { showError(firstName, "Numbers not allowed"); isValid = false; }
    if (middleName.value.trim() && hasNumber.test(middleName.value)) { showError(middleName, "Numbers not allowed"); isValid = false; }
    if (hasNumber.test(lastName.value)) { showError(lastName, "Numbers not allowed"); isValid = false; }

    // Password Complexity Check
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    if (!passwordRegex.test(password.value)) {
        showError(password, "Requires: 8+ chars, Uppercase, Number, & Special Char");
        isValid = false;
    }

    // Confirmation Check
    if (confirmPassword.value !== password.value) {
        showError(confirmPassword, "Passwords do not match!");
        isValid = false;
    }

    if (isValid) {
        // Here you would usually send data to a database
        alert("Success! Registration has been submitted.");
        
        // Final Reset
        form.reset();
        strengthBar.style.width = "0%";
        strengthText.textContent = "";
        
        // Reset Inputs and Eye Icons
        document.querySelectorAll("input").forEach(input => input.style.borderColor = "");
        document.querySelectorAll(".eyeOpen").forEach(el => el.classList.remove("hidden"));
        document.querySelectorAll(".eyeClosed").forEach(el => el.classList.add("hidden"));
        password.type = "password";
        confirmPassword.type = "password";
    }
}

// --- 7. HELPER: SHOW ERROR ---
function showError(input, message) {
    const errorDisplay = input.closest(".form-group").querySelector(".error");
    if (errorDisplay) errorDisplay.textContent = message;
    input.style.borderColor = "#dc3545";
}