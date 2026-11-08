// Quản lý phiên đăng nhập (localStorage.user_session) - dùng chung cho mọi trang
// cần biết đã đăng nhập chưa (guest.js, login.js, register.js, get-product.js,
// cart.js, order.js...)

vendorReady.then(() => {
  window.isLoggedIn = function isLoggedIn() {
    const session = JSON.parse(localStorage.getItem("user_session"));
    if (!session) return false;
    return session.expiry > Date.now();
  };

  // Lấy thông tin user đang đăng nhập - null nếu chưa đăng nhập
  window.getCurrentUser = function getCurrentUser() {
    if (!isLoggedIn()) return null;
    return JSON.parse(localStorage.getItem("user_session")).user;
  };

  // Gọi sau khi signInWithEmailAndPassword/createUserWithEmailAndPassword thành công
  window.saveUserSession = function saveUserSession(user) {
    localStorage.setItem(
      "user_session",
      JSON.stringify({
        user,
        expiry: Date.now() + 2 * 60 * 60 * 1000, // phiên đăng nhập 2 tiếng
      })
    );
  };

  window.logout = function logout() {
    return auth.signOut().then(() => {
      localStorage.removeItem("user_session");
    });
  };
});
