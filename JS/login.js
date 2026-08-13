// =============================
// ĐĂNG NHẬP + QUẢN LÝ TÀI KHOẢN
// =============================


// ==================================================
// 1. XỬ LÝ ĐĂNG NHẬP
// ==================================================

const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {

    loginBtn.addEventListener("click", function () {

        // Lấy dữ liệu người dùng nhập
        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value.trim();

        // Kiểm tra nhập đủ thông tin
        if (email === "" || password === "") {
            alert("Vui lòng nhập đầy đủ Email và Mật khẩu!");
            return;
        }

        // Lấy danh sách tài khoản
        let users = JSON.parse(localStorage.getItem("users"));

        // Nếu chưa có tài khoản
        if (users === null) {
            alert("Chưa có tài khoản nào. Vui lòng đăng ký!");
            return;
        }

        // Kiểm tra tài khoản
        let isLogin = false;

        for (let i = 0; i < users.length; i++) {

            if (
                users[i].email === email &&
                users[i].password === password
            ) {

                isLogin = true;

                // Lưu người đang đăng nhập
                localStorage.setItem(
                    "currentUser",
                    JSON.stringify(users[i])
                );

                break;
            }
        }

        // Đăng nhập thành công
        if (isLogin) {

            alert("Đăng nhập thành công!");

            window.location.href = "index.html";

        } else {

            alert("Email hoặc mật khẩu không đúng!");

        }

    });

}


// ==================================================
// 2. XỬ LÝ NAVBAR
// ==================================================

function updateNavbar() {

    // Lấy người dùng hiện tại
    const currentUser = JSON.parse(
        localStorage.getItem("currentUser")
    );

    // Tìm Navbar
    const navbar = document.querySelector(".navbar-nav");

    // Nếu trang hiện tại không có Navbar thì bỏ qua
    if (!navbar) {
        return;
    }


    // ----------------------------------------------
    // TÌM NÚT ĐĂNG NHẬP + ĐĂNG KÝ
    // ----------------------------------------------

    const navLinks = navbar.querySelectorAll("a");

    let loginItem = null;
    let registerItem = null;

    navLinks.forEach(function (link) {

        const href = link.getAttribute("href");

        if (href === "login.html") {
            loginItem = link.closest(".nav-item");
        }

        if (href === "register.html") {
            registerItem = link.closest(".nav-item");
        }

    });


    // ----------------------------------------------
    // NẾU ĐÃ ĐĂNG NHẬP
    // ----------------------------------------------

    if (currentUser) {

        // Ẩn Đăng nhập
        if (loginItem) {
            loginItem.style.display = "none";
        }

        // Ẩn Đăng ký
        if (registerItem) {
            registerItem.style.display = "none";
        }


        // Kiểm tra xem nút tài khoản đã tồn tại chưa
        let accountItem = document.getElementById("accountNavItem");


        // Nếu chưa có thì tạo
        if (!accountItem) {

            accountItem = document.createElement("li");

            accountItem.className = "nav-item";

            accountItem.id = "accountNavItem";

            accountItem.innerHTML = `
                <a class="nav-link" href="profile.html">
                    <span class="nav-icon">👤</span>Tài khoản
                </a>
            `;


            // Đưa nút tài khoản vào cuối Navbar
            navbar.appendChild(accountItem);

        }

    }


    // ----------------------------------------------
    // NẾU CHƯA ĐĂNG NHẬP
    // ----------------------------------------------

    else {

        // Hiện lại Đăng nhập
        if (loginItem) {
            loginItem.style.display = "";
        }

        // Hiện lại Đăng ký
        if (registerItem) {
            registerItem.style.display = "";
        }


        // Nếu có tài khoản thì xóa
        const accountItem =
            document.getElementById("accountNavItem");

        if (accountItem) {
            accountItem.remove();
        }

    }

}


// ==================================================
// 3. CHẠY KHI TRANG ĐƯỢC MỞ
// ==================================================

document.addEventListener("DOMContentLoaded", function () {

    updateNavbar();

});