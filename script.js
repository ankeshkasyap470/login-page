document.getElementById("MyForm").addEventListener("submit", function (e) {
e.preventDefault();

const username = document.getElementById("username").value.trim();
const password = document.getElementById("password").value.trim();

if(!username || !password) {
alert("Please enter both username and password.");
return;}

else if (password.length < 6) {
alert("Password must be at least 6 characters long.");
}

//check in database
    alert("Login again");
});