// ============================================
// PASSWORD TOGGLE FUNCTIONALITY
// ============================================
const togglePassword = document.querySelector('.toggle-password');
const passwordInput = document.querySelector('#password');

if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
    });
}

// ============================================
// FORM VALIDATION
// ============================================
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInputField = document.getElementById('password');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        let isValid = true;
        
        // Validate username
        if (usernameInput.value.trim() === '') {
            showError('username', 'Username or email is required');
            isValid = false;
        } else if (!isValidEmail(usernameInput.value) && !isValidUsername(usernameInput.value)) {
            showError('username', 'Please enter a valid username or email');
            isValid = false;
        }
        
        // Validate password
        if (passwordInputField.value.trim() === '') {
            showError('password', 'Password is required');
            isValid = false;
        } else if (passwordInputField.value.length < 6) {
            showError('password', 'Password must be at least 6 characters');
            isValid = false;
        }
        
        // If valid, simulate login
        if (isValid) {
            submitLogin();
        }
    });
}

// ============================================
// VALIDATION HELPER FUNCTIONS
// ============================================
function showError(field, message) {
    const input = document.getElementById(field);
    const errorElement = document.getElementById(field + '-error');
    
    if (input && errorElement) {
        input.classList.add('error');
        input.setAttribute('aria-invalid', 'true');
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function clearErrors() {
    document.querySelectorAll('.form-control').forEach(input => {
        input.classList.remove('error');
        input.setAttribute('aria-invalid', 'false');
    });
    document.querySelectorAll('.error-message').forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidUsername(username) {
    // Username: 3-20 characters, alphanumeric and underscore
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
}

function sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
}

function submitLogin() {
    const submitButton = document.querySelector('.btn-login');
    submitButton.classList.add('loading');
    
    // Simulate API call
    setTimeout(() => {
        // In a real application, you would make an API call here
        console.log('Login submitted for:', sanitizeInput(usernameInput.value));
        
        submitButton.classList.remove('loading');
        
        // Show success message or redirect
        alert('Login successful! This is a demo.');
        // In production: window.location.href = '/dashboard';
    }, 2000);
}

// ============================================
// REAL-TIME VALIDATION
// ============================================
if (usernameInput) {
    usernameInput.addEventListener('blur', function() {
        if (this.value.trim() === '') {
            showError('username', 'Username or email is required');
        } else if (!isValidEmail(this.value) && !isValidUsername(this.value)) {
            showError('username', 'Please enter a valid username or email');
        } else {
            this.classList.remove('error');
            this.setAttribute('aria-invalid', 'false');
            const errorElement = document.getElementById('username-error');
            if (errorElement) {
                errorElement.classList.remove('show');
                errorElement.textContent = '';
            }
        }
    });
}

if (passwordInputField) {
    passwordInputField.addEventListener('blur', function() {
        if (this.value.trim() === '') {
            showError('password', 'Password is required');
        } else if (this.value.length < 6) {
            showError('password', 'Password must be at least 6 characters');
        } else {
            this.classList.remove('error');
            this.setAttribute('aria-invalid', 'false');
            const errorElement = document.getElementById('password-error');
            if (errorElement) {
                errorElement.classList.remove('show');
                errorElement.textContent = '';
            }
        }
    });
}

// ============================================
// REMEMBER ME FUNCTIONALITY
// ============================================
const rememberCheckbox = document.getElementById('remember');
const usernameStorage = 'madeview_username';

// Load saved username if it exists
if (rememberCheckbox && usernameInput) {
    const savedUsername = localStorage.getItem(usernameStorage);
    if (savedUsername) {
        usernameInput.value = sanitizeInput(savedUsername);
        rememberCheckbox.checked = true;
    }
}

// Save username on form submit if remember me is checked
if (rememberCheckbox) {
    rememberCheckbox.addEventListener('change', function() {
        if (this.checked && usernameInput.value) {
            localStorage.setItem(usernameStorage, sanitizeInput(usernameInput.value));
        } else {
            localStorage.removeItem(usernameStorage);
        }
    });
}

// ============================================
// SOCIAL LOGIN BUTTONS
// ============================================
const googleButton = document.querySelector('.btn-google');
const microsoftButton = document.querySelector('.btn-microsoft');

if (googleButton) {
    googleButton.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Google Sign-in would be implemented here');
    });
}

if (microsoftButton) {
    microsoftButton.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Microsoft Sign-in would be implemented here');
    });
}

// ============================================
// KEYBOARD ACCESSIBILITY
// ============================================
document.addEventListener('keydown', function(e) {
    // Press Enter to submit form
    if (e.key === 'Enter' && e.target.classList.contains('form-control')) {
        loginForm.dispatchEvent(new Event('submit'));
    }
});

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('Teslimview Login Page Loaded Successfully');
