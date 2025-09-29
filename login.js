
const loginForm = document.querySelector("form");


loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

   
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    if (email === "" || password === "") {
        alert("Please fill in both email and password!");
        return;
    }
    if (email === "user@example.com" && password === "123456") {
        alert("Login successful!");
        window.location.href = "products.html"; 
    } else {
        alert("Invalid email or password.");
    }
});
