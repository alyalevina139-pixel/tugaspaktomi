function renderRegister(container) {
  container.innerHTML = `
    <div class="card">
      <h2>Register</h2>
      <input type="text" id="name" placeholder="Nama">
      <input type="email" id="email" placeholder="Email">
      <input type="password" id="password" placeholder="Password">
      <button class="primary" onclick="handleRegister()">Daftar</button>
      <p>Sudah punya akun?
        <span class="link" onclick="navigate('login')">Login</span>
      </p>
    </div>
  `;
}

function handleRegister() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!name || !email || !password) {
    alert("Semua field wajib diisi!");
    return;
  }

  const exists = state.users.find(u => u.email === email);
  if (exists) {
    alert("Email sudah terdaftar!");
    return;
  }

  state.users.push({ name, email, password });
  alert("Register berhasil!");
  navigate("login");
}
