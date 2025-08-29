const signUpButton = document.getElementById('signUpButton');
const signInButton = document.getElementById('signInButton');
const signInForm = document.getElementById('signIn');
const signUpForm = document.getElementById('signup');
const recoverPasswordBtn = document.getElementById('recoverPasswordBtn');
const recoverForm = document.getElementById('Recoverpass');

// Show Sign Up Form
signUpButton.addEventListener('click', function() {
    signInForm.style.display = "none";
    signUpForm.style.display = "block";
    recoverForm.style.display = "none";
});

// Show Sign In Form
signInButton.addEventListener('click', function() {
    signInForm.style.display = "block";
    signUpForm.style.display = "none";
    recoverForm.style.display = "none";
});

// Show Recover Password Form
recoverPasswordBtn.addEventListener('click', function() {
    signInForm.style.display = "none";
    signUpForm.style.display = "none";
    recoverForm.style.display = "block";
});
