// =============================
// ĐĂNG NHẬP
// =============================

// Lấy nút đăng nhập
const loginBtn = document.getElementById("loginBtn");

// Lắng nghe sự kiện click
loginBtn.addEventListener("click", function () {

    // Lấy dữ liệu người dùng nhập
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    // Kiểm tra nhập đủ thông tin
    if (email === "" || password === "") {
        alert("Vui lòng nhập đầy đủ Email và Mật khẩu!");
        return;
    }

    // Lấy danh sách tài khoản trong localStorage
    let users = JSON.parse(localStorage.getItem("users"));

    // Nếu chưa có tài khoản nào
    if (users === null) {
        alert("Chưa có tài khoản nào. Vui lòng đăng ký!");
        return;
    }

    // Biến kiểm tra đăng nhập
    let isLogin = false;

    // Duyệt từng tài khoản
    for (let i = 0; i < users.length; i++) {

        if (
            users[i].email === email &&
            users[i].password === password
        ) {

            isLogin = true;

            // Lưu tài khoản đang đăng nhập
            localStorage.setItem(
                "currentUser",
                JSON.stringify(users[i])
            );

            break;
        }

    }

    // Nếu đúng tài khoản
    if (isLogin) {

        alert("Đăng nhập thành công!");

        window.location.href = "index.html";

    } else {

        alert("Email hoặc mật khẩu không đúng!");

    }

});