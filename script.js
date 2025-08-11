// Get the form element
const form = document.getElementById('validation-form');

// Get all input elements
const username = document.getElementById('username');
const password = document.getElementById('password');
const mobile = document.getElementById('mobile');
const email = document.getElementById('email');
const dob = document.getElementById('dob');

// Get all error display elements
const usernameError = document.getElementById('username-error');
const passwordError = document.getElementById('password-error');
const mobileError = document.getElementById('mobile-error');
const emailError = document.getElementById('email-error');
const genderError = document.getElementById('gender-error');
const dobError = document.getElementById('dob-error');


form.addEventListener('submit', (event) => {
   
    event.preventDefault();

    let isValid = true;

    
    usernameError.textContent = '';
    passwordError.textContent = '';
    mobileError.textContent = '';
    emailError.textContent = '';
    genderError.textContent = '';
    dobError.textContent = '';

  

    // Username: Must not be empty
    if (username.value.trim() === '') {
        usernameError.textContent = 'Username is required.';
        isValid = false;
    }

    // Password: Must be at least 8 characters
    if (password.value.length < 8) {
        passwordError.textContent = 'Password must be at least 8 characters.';
        isValid = false;
    }

    // Mobile Number: Must be exactly 10 digits
    // The /^\d{10}$/ is a regular expression for 10 digits
    if (!/^\d{10}$/.test(mobile.value.trim())) {
        mobileError.textContent = 'Please enter a valid 10-digit mobile number.';
        isValid = false;
    }

    // Email: Must be a valid format
    // A simple check for "@" and "."
    if (email.value.trim() === '' || !email.value.includes('@') || !email.value.includes('.')) {
        emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
    }

    // Gender: One option must be selected
    const selectedGender = document.querySelector('input[name="gender"]:checked');
    if (!selectedGender) {
        genderError.textContent = 'Please select your gender.';
        isValid = false;
    }

    // Date of Birth: Must not be empty
    if (dob.value === '') {
        dobError.textContent = 'Please enter your date of birth.';
        isValid = false;
    }

    // --- 3. Submit the form if valid ---
    if (isValid) {
        alert('Sign up successful!');
        // You can uncomment the line below to actually submit the form
        form.submit();
    }
});