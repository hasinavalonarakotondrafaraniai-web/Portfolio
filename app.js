document.getElementById("loginBtn").addEventListener("click", function () {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  const msg = document.getElementById("loginMessage");

  if (user === "Admin" && pass === "12345") {
    msg.textContent = "Connexion réussie ! Redirection...";
    msg.style.color = "green";
    setTimeout(() => window.location.href = "home.html", 1500);
  } else {
    msg.textContent = "Identifiants incorrects";
    msg.style.color = "red";
  }
});