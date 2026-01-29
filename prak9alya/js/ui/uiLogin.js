function renderLogin(container) {
  container.innerHTML = `
    <div class="card">
      <h2>Login</h2>
      <input type="email" id="email" placeholder="Email">
      <input type="password" id="password" placeholder="Password">
      <button class="primary" onclick="handleLogin()">Login</button>
      <p>Belum punya akun?
        <span class="link" onclick="navigate('register')">Register</span>
      </p>
    </div>
  `;
}

function handleLogin() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const user = state.users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    alert("Email atau password salah!");
    return;
  }

  state.user = user;
  updateHeader();
  navigate("home");
}
