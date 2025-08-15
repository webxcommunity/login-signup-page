const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const showLoginBtn = document.getElementById('showLogin');
const showSignupBtn = document.getElementById('showSignup');
const switchToSignupLink = document.getElementById('switchToSignup');
const switchToLoginLink = document.getElementById('switchToLogin');

function showLogin() {
    loginForm.classList.add('active');
    signupForm.classList.remove('active');
    showLoginBtn.classList.add('active');
    showSignupBtn.classList.remove('active');
}

function showSignup() {
    signupForm.classList.add('active');
    loginForm.classList.remove('active');
    showSignupBtn.classList.add('active');
    showLoginBtn.classList.remove('active');
}

showLoginBtn.addEventListener('click', showLogin);
showSignupBtn.addEventListener('click', showSignup);
switchToSignupLink.addEventListener('click', (e) => { e.preventDefault(); showSignup(); });
switchToLoginLink.addEventListener('click', (e) => { e.preventDefault(); showLogin(); });


document.querySelectorAll('.toggle-password').forEach(icon => {
    icon.addEventListener('click', () => {
        const targetId = icon.getAttribute('data-target');
        const input = document.getElementById(targetId);
        if(input.type === 'password') {
            input.type = 'text';
            icon.textContent = '🙈';
        } else {
            input.type = 'password';
            icon.textContent = '👁️';
        }
    });
});


const passwordInput = document.getElementById('signupPassword');
const strengthBar = document.getElementById('password-strength');

passwordInput.addEventListener('input', () => {
    const val = passwordInput.value;
    let strength = 0;
    if(val.length >= 6) strength++;
    if(/[A-Z]/.test(val)) strength++;
    if(/[0-9]/.test(val)) strength++;
    if(/[^A-Za-z0-9]/.test(val)) strength++;

    strengthBar.className = 'password-strength';
    if(strength === 0) strengthBar.style.width = '0';
    else if(strength <= 2) { strengthBar.classList.add('weak'); strengthBar.style.width = '33%'; }
    else if(strength === 3) { strengthBar.classList.add('medium'); strengthBar.style.width = '66%'; }
    else { strengthBar.classList.add('strong'); strengthBar.style.width = '100%'; }
});



signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const pass = document.getElementById('signupPassword').value;
    const confirmPass = document.getElementById('confirmPassword').value;
    if(pass !== confirmPass) {
        alert('Passwords do not match!');
        return;
    }
    alert('Sign Up successful!');
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login successful!');
});
