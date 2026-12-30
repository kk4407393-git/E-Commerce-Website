// ==========================================
// ShopEase Authentication
// ==========================================


// Get users from localStorage
function getUsers() {

    return JSON.parse(
        localStorage.getItem("users")
    ) || [];

}


// Save users
function saveUsers(users) {

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

}


// ==========================================
// REGISTER
// ==========================================

const registerForm =
    document.getElementById("register-form");


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const password =
                document.getElementById("password").value;

            const confirmPassword =
                document.getElementById("confirm-password").value;


            // Check password
            if (password !== confirmPassword) {

                alert("Passwords do not match.");

                return;

            }


            // Get users
            const users = getUsers();


            // Check existing email
            const existingUser =
                users.find(
                    user =>
                        user.email.toLowerCase() ===
                        email.toLowerCase()
                );


            if (existingUser) {

                alert(
                    "An account with this email already exists."
                );

                return;

            }


            // Create user
            const newUser = {

                id: Date.now(),

                name: name,

                email: email,

                password: password,

                role: "user"

            };


            users.push(newUser);

            saveUsers(users);


            alert(
                "Registration successful! Please login."
            );


            window.location.href =
                "login.html";

        }
    );

}


// ==========================================
// LOGIN
// ==========================================

const loginForm =
    document.getElementById("login-form");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const email =
                document.getElementById("email").value.trim();

            const password =
                document.getElementById("password").value;


            const users = getUsers();


            // Find user
            const user =
                users.find(
                    item =>
                        item.email.toLowerCase() ===
                            email.toLowerCase() &&
                        item.password === password
                );


            if (!user) {

                alert(
                    "Invalid email or password."
                );

                return;

            }


            // Store logged-in user
            localStorage.setItem(
                "currentUser",
                JSON.stringify(user)
            );


            alert(
                `Welcome ${user.name}!`
            );


            // Admin → Admin Dashboard
            if (user.role === "admin") {

                window.location.href =
                    "admin/dashboard.html";

            }

            // Normal user → Store
            else {

                window.location.href =
                    "index.html";

            }

        }
    );

}


// ==========================================
// LOGOUT
// ==========================================

function logout() {

    localStorage.removeItem(
        "currentUser"
    );

    window.location.href =
        "login.html";

}


// ==========================================
// GET CURRENT USER
// ==========================================

function getCurrentUser() {

    return JSON.parse(
        localStorage.getItem("currentUser")
    );

}


// ==========================================
// CHECK LOGIN
// ==========================================

function isLoggedIn() {

    return !!getCurrentUser();

}


// ==========================================
// CHECK ADMIN
// ==========================================

function isAdmin() {

    const user =
        getCurrentUser();

    return user &&
        user.role === "admin";

}