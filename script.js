const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");
const eyeIcon = document.getElementById("eyeIcon");
const eyeOffIcon = document.getElementById("eyeOffIcon");

toggleBtn.addEventListener("click", () => {
 const isPassword = passwordInput.type === "Password";

 //Ternary operator to toggle input type and icons.
 passwordInput.type = isPassword ? "text" : "password";

 eyeIcon.classList.toggle("hidden");
 eyeOffIcon.classList.toggle("hidden");
});

document.getElementById("loginForm").addEventListener("submit", (e) => {
 e.preventDefault(); //This will prevent the form from submitting and refreshing the page.
 alert("Form Submitted!"); //You will replace this with your actual form submission logic, such as sending data to a server.
})