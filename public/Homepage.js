import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-auth.js";
import { getFirestore, getDoc, doc } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-firestore.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-database.js";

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
const auth = getAuth();
const db = getFirestore();
const rtdb = getDatabase(app); // Initialize Realtime Database

// Reference your Realtime Database
const contactFormDB = ref(rtdb, 'contact');

// Form submission
document.getElementById("contact").addEventListener("submit", submitForm);

function submitForm(e) {
    e.preventDefault();

    const name = getElementVal("name");
    const email = getElementVal("email");
    const phone = getElementVal("phone");
    const message = getElementVal("message");

    // Validate the form
    if (!name || !email || !phone || !message) {
        showAlert("Please fill out all fields.");
        return;
    }

    if (!validatePhoneNumber(phone)) {
        showAlert("Phone number must be exactly 10 digits.");
        return;
    }

    saveMessages(name, email, phone, message);

    // Show success alert
    showAlert(`Message sent successfully!`);

    // Reset the form
    document.getElementById("contact").reset();
}

const saveMessages = (name, email, phone, message) => {
    const newContactForm = ref(rtdb, 'contact/' + Date.now());

    set(newContactForm, {
        name: name,
        email: email, // Directly use the email passed to the function
        phone: phone,
        message: message,
    });
};

const getElementVal = (id) => {
    return document.getElementById(id).value;
};

const validatePhoneNumber = (phone) => {
    // Check if phone number is exactly 10 digits
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
};

const showAlert = (message) => {
    const alertElement = document.querySelector(".alert");
    alertElement.innerHTML = message;
    alertElement.style.display = "block";

    // Hide alert after 5 seconds
    setTimeout(() => {
        alertElement.style.display = "none";
    }, 5000);
};

// Populate email field on page load
window.addEventListener('load', () => {
    const emailField = document.getElementById('email');
    const storedEmail = localStorage.getItem('loggedInUserEmail');
    
    if (emailField && storedEmail) {
        emailField.value = storedEmail;
    }
});

// Listen for authentication state changes
onAuthStateChanged(auth, async (user) => {
    if (user) {
        // Store user login status in localStorage
        localStorage.setItem('loggedInUserId', user.uid);
        localStorage.setItem('loggedInUserEmail', user.email); // Store email

        // Fetch the user's Firestore data
        const userId = user.uid;
        const docRef = doc(db, "users", userId);

        try {
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                const userData = docSnap.data();
                console.log("User data:", userData); // Display this data in the UI
            } else {
                console.log("No such document!");
            }
        } catch (error) {
            console.error("Error getting document:", error);
        }

        // Handle logout functionality
        const logoutButton = document.getElementById('logout');
        if (logoutButton) {
            logoutButton.addEventListener('click', () => {
                localStorage.removeItem('loggedInUserId');
                localStorage.removeItem('loggedInUserEmail'); // Remove email from localStorage
                signOut(auth)
                    .then(() => {
                        window.location.href = 'index.html'; // Redirect to login page
                    })
                    .catch((error) => {
                        console.error('Error signing out:', error);
                    });
            });
        }

        // Prevent back navigation to the login page after login
        window.history.pushState(null, '', window.location.href);
        window.onpopstate = function() {
            window.history.pushState(null, '', window.location.href);
        };

    } else {
        // No user is signed in
        console.log("No user is signed in");
        const loggedInUserId = localStorage.getItem('loggedInUserId');

        // Redirect to the homepage if the user is already logged in
        if (loggedInUserId) {
            window.location.href = 'homepage.html'; // Redirect to homepage if user is logged in
        } else {
            window.location.href = 'index.html'; // Redirect to login page if no user is logged in
        }
    }
});
