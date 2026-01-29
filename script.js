// Get form and input elements
const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

// Regular expressions for validation
const nameRegex = /^[a-zA-Z\s]{2,50}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// Validation functions
function validateName() {
    const value = nameInput.value.trim();
    const errorElement = document.getElementById('nameError');
    const successElement = document.getElementById('nameSuccess');

    if (value === '') {
        showError(nameInput, errorElement, 'Name is required');
        hideSuccess(successElement);
        return false;
    } else if (!nameRegex.test(value)) {
        showError(nameInput, errorElement, 'Name must contain only letters and spaces (2-50 characters)');
        hideSuccess(successElement);
        return false;
    } else {
        hideError(nameInput, errorElement);
        showSuccess(nameInput, successElement, 'Valid name');
        return true;
    }
}

function validateEmail() {
    const value = emailInput.value.trim();
    const errorElement = document.getElementById('emailError');
    const successElement = document.getElementById('emailSuccess');

    if (value === '') {
        showError(emailInput, errorElement, 'Email is required');
        hideSuccess(successElement);
        return false;
    } else if (!emailRegex.test(value)) {
        showError(emailInput, errorElement, 'Please enter a valid email address');
        hideSuccess(successElement);
        return false;
    } else {
        hideError(emailInput, errorElement);
        showSuccess(emailInput, successElement, 'Valid email');
        return true;
    }
}

function validatePassword() {
    const value = passwordInput.value;
    const errorElement = document.getElementById('passwordError');
    const successElement = document.getElementById('passwordSuccess');

    if (value === '') {
        showError(passwordInput, errorElement, 'Password is required');
        hideSuccess(successElement);
        return false;
    } else if (value.length < 8) {
        showError(passwordInput, errorElement, 'Password must be at least 8 characters long');
        hideSuccess(successElement);
        return false;
    } else if (!passwordRegex.test(value)) {
        showError(passwordInput, errorElement, 'Password must contain uppercase, lowercase, number, and special character');
        hideSuccess(successElement);
        return false;
    } else {
        hideError(passwordInput, errorElement);
        showSuccess(passwordInput, successElement, 'Strong password');
        return true;
    }
}

function validateConfirmPassword() {
    const value = confirmPasswordInput.value;
    const passwordValue = passwordInput.value;
    const errorElement = document.getElementById('confirmPasswordError');
    const successElement = document.getElementById('confirmPasswordSuccess');

    if (value === '') {
        showError(confirmPasswordInput, errorElement, 'Please confirm your password');
        hideSuccess(successElement);
        return false;
    } else if (value !== passwordValue) {
        showError(confirmPasswordInput, errorElement, 'Passwords do not match');
        hideSuccess(successElement);
        return false;
    } else {
        hideError(confirmPasswordInput, errorElement);
        showSuccess(confirmPasswordInput, successElement, 'Passwords match');
        return true;
    }
}

// Helper functions to show/hide error and success messages
function showError(input, errorElement, message) {
    input.classList.add('error');
    input.classList.remove('success');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function hideError(input, errorElement) {
    input.classList.remove('error');
    errorElement.classList.remove('show');
}

function showSuccess(input, successElement, message) {
    input.classList.add('success');
    input.classList.remove('error');
    successElement.textContent = message;
    successElement.classList.add('show');
}

function hideSuccess(successElement) {
    successElement.classList.remove('show');
}

// Real-time validation on keyup
nameInput.addEventListener('keyup', validateName);
emailInput.addEventListener('keyup', validateEmail);
passwordInput.addEventListener('keyup', validatePassword);
confirmPasswordInput.addEventListener('keyup', validateConfirmPassword);

// Additional validation on blur (when user leaves the field)
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
passwordInput.addEventListener('blur', validatePassword);
confirmPasswordInput.addEventListener('blur', validateConfirmPassword);

// Validate confirm password when password changes
passwordInput.addEventListener('keyup', function() {
    if (confirmPasswordInput.value !== '') {
        validateConfirmPassword();
    }
});

// Form submission
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();

    // Check if all validations pass
    if (isNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
        // Show success popup
        document.getElementById('overlay').classList.add('show');
        document.getElementById('successPopup').classList.add('show');

        // Reset form after 2 seconds
        setTimeout(function() {
            form.reset();
            document.getElementById('overlay').classList.remove('show');
            document.getElementById('successPopup').classList.remove('show');
            
            // Remove all success/error states
            const inputs = form.querySelectorAll('input');
            inputs.forEach(input => {
                input.classList.remove('success', 'error');
            });
            
            const messages = form.querySelectorAll('.error-message, .success-message');
            messages.forEach(msg => {
                msg.classList.remove('show');
            });
        }, 2000);
    }
});
