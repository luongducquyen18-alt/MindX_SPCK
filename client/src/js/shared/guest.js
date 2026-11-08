// Chỉ lo phần UI của nav: ẩn/hiện nút "Đăng nhập"/"Đăng xuất" tuỳ đã đăng nhập
// chưa, và xử lý bấm đăng xuất. Cần auth.js load trước file này.

vendorReady.then(() => {
  const nav_loginLink = document.getElementById("id_nav_loginLink");
  const nav_logoutBtn = document.getElementById("id_nav_logoutBtn");

  if (isLoggedIn()) {
    if (nav_loginLink) nav_loginLink.classList.add("d-none");
    if (nav_logoutBtn) nav_logoutBtn.classList.remove("d-none");
  } else {
    if (nav_loginLink) nav_loginLink.classList.remove("d-none");
    if (nav_logoutBtn) nav_logoutBtn.classList.add("d-none");
  }

  if (nav_logoutBtn) {
    nav_logoutBtn.addEventListener("click", () => {
      logout()
        .then(() => {
          window.location.href = "./login.html";
        })
        .catch((error) => console.error(error));
    });
  }
});
