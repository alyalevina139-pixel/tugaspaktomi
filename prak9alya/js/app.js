function navigate(page) {
  if (page === "home") renderHome(app);
  if (page === "login") renderLogin(app);
  if (page === "register") renderRegister(app); // ⬅️
  if (page === "logout") logout(app);
}


navigate("home");
updateHeader();
