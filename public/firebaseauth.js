// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-auth.js";
import { getFirestore, setDoc, doc } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyALOSxmmuDYIQkqrWahX30XZ4FpWHqcPeU",
    authDomain: "food-meal-7ee75.firebaseapp.com",
    databaseURL: "https://food-meal-7ee75-default-rtdb.firebaseio.com",
    projectId: "food-meal-7ee75",
    storageBucket: "food-meal-7ee75.appspot.com",
    messagingSenderId: "883295063777",
    appId: "1:883295063777:web:e8e791a29530819664b1a0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Utility function to show messages
function showMessage(message, divId) {
    var messageDiv = document.getElementById(divId);
    messageDiv.style.display = "block";
    messageDiv.innerHTML = message;
    messageDiv.style.opacity = 1;
    setTimeout(function () {
        messageDiv.style.opacity = 0;
    }, 5000);
}

// Google Sign-In Functionality for Sign Up Page
const googleSignInBtnSignup = document.getElementById('googleSignInSignup');
googleSignInBtnSignup.addEventListener('click', (event) => {
    event.preventDefault();
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
        .then((result) => {
            const user = result.user;
            const userData = {
                email: user.email,
                displayName: user.displayName,
                provider: "google"
            };
            const docRef = doc(db, "users", user.uid);
            setDoc(docRef, userData)
                .then(() => {
                    showMessage('Google Login successful', 'signInMessage');
                    localStorage.setItem('loggedInUserId', user.uid);
                    window.location.href = 'Homepage.html'; // Redirect to homepage
                });
        })
        .catch((error) => {
            console.error("Error during Google sign-in", error);
            showMessage('Error during Google sign-in', 'signInMessage');
        });
});

// Google Sign-In Functionality for Sign In Page
const googleSignInBtnSignin = document.getElementById('googleSignInSignin');
googleSignInBtnSignin.addEventListener('click', (event) => {
    event.preventDefault();
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
        .then((result) => {
            const user = result.user;
            const userData = {
                email: user.email,
                displayName: user.displayName,
                provider: "google"
            };
            const docRef = doc(db, "users", user.uid);
            setDoc(docRef, userData)
                .then(() => {
                    showMessage('Google Login successful', 'signInMessage');
                    localStorage.setItem('loggedInUserId', user.uid);
                    window.location.href = 'Homepage.html'; // Redirect to homepage
                });
        })
        .catch((error) => {
            console.error("Error during Google sign-in", error);
            showMessage('Error during Google sign-in', 'signInMessage');
        });
});



// // Anonymous Sign-In Functionality
// const anonymousSignInBtn = document.getElementById('anonymousSignIn');

// anonymousSignInBtn.addEventListener('click', (event) => {
//     event.preventDefault();

//     signInAnonymously(auth)
//         .then((result) => {
//             const user = result.user;
//             // Store anonymous user info in Firestore
//             const userData = {
//                 uid: user.uid,
//                 provider: "anonymous"
//             };
//             const docRef = doc(db, "users", user.uid);
//             setDoc(docRef, userData)
//                 .then(() => {
//                     showMessage('Anonymous login successful', 'signInMessage');
//                     localStorage.setItem('loggedInUserId', user.uid);
//                     window.location.href = 'Homepage.html'; // Redirect to homepage
//                 });
//         })
//         .catch((error) => {
//             console.error("Error during anonymous sign-in", error);
//             showMessage('Error during anonymous sign-in', 'signInMessage');
//         });
// });

// Sign Up Functionality with Email Verification

const signUp = document.getElementById('submitSignUp');
signUp.addEventListener('click', (event) => {
    event.preventDefault();
    const email = document.getElementById('rEmail').value;
    const password = document.getElementById('rPassword').value;
    const firstName = document.getElementById('fName').value;
    const lastName = document.getElementById('lName').value;

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            const userData = {
                email: email,
                password: password,
                firstName: firstName,
                lastName: lastName,
                provider: "email"  // This should be set manually here, not as a parameter
            };
            // Send verification email
            sendEmailVerification(user)
                .then(() => {
                    showMessage('Verification email sent! Please check your inbox.', 'signUpMessage');
                })
                .catch((error) => {
                    console.error("Error sending verification email", error);
                });

            // Store user data in Firestore
            const docRef = doc(db, "users", user.uid);
            setDoc(docRef, userData)
                .then(() => {
                    showMessage('Account Created Successfully. Please verify your email.', 'signUpMessage');
                })
                .catch((error) => {
                    console.error("Error writing document", error);
                });
        })
        .catch((error) => {
            const errorCode = error.code;
            if (errorCode === 'auth/email-already-in-use') {
                showMessage('Email Address Already Exists !!!', 'signUpMessage');
            } else {
                showMessage('Unable to create User', 'signUpMessage');
            }
        });
});

// Password Recovery Functionality
const recoverPasswordBtn2 = document.getElementById('recoverPasswordBtn2');
recoverPasswordBtn2.addEventListener('click', (event) => {
    event.preventDefault(); // Prevent default form submission
    const email = document.getElementById('recoverEmail').value;
    sendPasswordResetEmail(auth, email)
        .then(() => {
            console.log('Password reset email sent! Please check your inbox.', 'recoverMessage');
            showMessage('Password reset email sent! Please check your inbox.','top');
            // document.getElementById("top").innerHTML= "Password reset email sent! Please check your inbox.";
        })
        .catch((error) => {
            const errorCode = error.code;
            if (errorCode === 'auth/user-not-found') {
                console.log('Email address not found!', 'recoverMessage');
                 showMessage('Email address not found!','top');
                //   document.getElementById("top").innerHTML= "Email address not found!";
            } 
            else {
                console.log('Error sending password reset email', 'recoverMessage');
                showMessage('Error sending password reset email', 'top');
                //   document.getElementById("top").innerHTML= "Error sending password reset email";
            }
        });
});


// Sign In Functionality with Email Verification Check
const signIn = document.getElementById('submitSignIn');
signIn.addEventListener('click', (event) => {
event.preventDefault();
const email = document.getElementById('email').value;
const password = document.getElementById('password').value;

signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
        const user = userCredential.user;

        // Check if email is verified
        if (user.emailVerified) {
            showMessage('Login successful', 'signInMessage');
            localStorage.setItem('loggedInUserId', user.uid);
            window.location.href = 'Homepage.html';
        } else {
            showMessage('Please verify your email before logging in.', 'signInMessage');
        }
    })
    .catch((error) => {
        const errorCode = error.code;
        if (errorCode === 'auth/invalid-credential') {
            showMessage('Incorrect Email or Password', 'signInMessage');
        } else {
            showMessage('Account does not exist or verification pending', 'signInMessage');
        }
    });
});




