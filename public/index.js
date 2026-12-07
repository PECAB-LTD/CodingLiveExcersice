const email = document.getElementById("userName");
const password = document.getElementById("passWord");
const loginBtn = document.getElementById("loginBtn");
const loginMessageSection = document.getElementById("loginMessage");


loginBtn.addEventListener("click", async () => {
    loginMessageSection.innerHTML = ""; // Clear previous messages
    const emailValue = email.value;

    const passwordValue = password.value;

    const res = await fetch("/api/login?email=" + emailValue + "&passW=" + passwordValue);

    const loginResponse = await res.json();

    let row = document.createElement("p");

    row.innerHTML = `<p>${loginResponse.message || loginResponse.error}</p>`;

    loginMessageSection.appendChild(row);

});