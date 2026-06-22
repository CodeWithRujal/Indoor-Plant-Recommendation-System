
// Multiple users with different redirect pages
const users = [
    {
        username: "sumesh@gmail.com",
        password: "1357",
        redirect: "user-sign-in.html"
    },
    {
        username: "rujal@gmail.com",
        password: "12345",
        redirect: "user-sign-in.html"
    },
    {
        username: "admin@gmail.com",
        password: "admin123",
        redirect: "adminpanel.html"
    }
];

const form = document.querySelector(".signin-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document
        .querySelector("input[type='email']")
        .value
        .trim();

    const password = document
        .querySelector("input[type='password']")
        .value
        .trim();

    // Find matching user
    const user = users.find(
        u => u.username === username && u.password === password
    );

    if (user) {
        // alert("Login Successful!");

        // // Redirect based on user
        window.location.href = user.redirect;
    } else {
        alert("Invalid Username or Password");
    }
});