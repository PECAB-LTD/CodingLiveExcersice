const email = document.getElementById("email");
const password = document.getElementById("passWord");
const loginBtn = document.getElementById("loginBtn");
const loginMessage = document.getElementById("loginMessage");
const insertMessage = document.createElement("p");
const success = inserMessage.innerText = "Login Successful";
const fail = inserMessage.innerText = "Login Failed";

loginBtn.addEventListener("click", () => {
    const emailValue = email.value;
    const passwordValue = password.value;

    const res = await fetch("/api/logs?page=" + currentPage + "&limit=" + pageLimit);