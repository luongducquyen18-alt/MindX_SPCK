// ===============================
// REGISTER.JS
// ===============================

// Hàm kiểm tra email
function checkEmail(email) {

    // Regex kiểm tra email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(email);

}

// Hàm kiểm tra mật khẩu
function checkPassword(password) {

    // Ít nhất 8 ký tự
    if (password.length < 8) {
        return false;
    }

    let hasUpper = false;
    let hasLower = false;
    let hasNumber = false;
    let hasSpecial = false;

    const special = "!@#$%^&*()_+-=[]{}|;:',.<>?/`~";

    for (let i = 0; i < password.length; i++) {

        let char = password[i];

        // Chữ hoa
        if (char >= "A" && char <= "Z") {
            hasUpper = true;
        }

        // Chữ thường
        else if (char >= "a" && char <= "z") {
            hasLower = true;
        }

        // Số
        else if (char >= "0" && char <= "9") {
            hasNumber = true;
        }

        // Ký tự đặc biệt
        else if (special.includes(char)) {
            hasSpecial = true;
        }

    }

    return hasUpper && hasLower && hasNumber && hasSpecial;

}

// ===============================
// NÚT ĐĂNG KÝ
// ===============================

const registerBtn = document.getElementById("registerBtn");

registerBtn.addEventListener("click", function () {

    // Lấy dữ liệu

    const fullName = document.getElementById("fullName").value.trim();

    const age = document.getElementById("age").value.trim();

    const email = document.getElementById("registerEmail").value.trim();

    const password = document.getElementById("registerPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    const phone = document.getElementById("phone").value.trim();

    // Giới tính

    let gender = "";

    const genderList = document.getElementsByName("gender");

    for (let i = 0; i < genderList.length; i++) {

        if (genderList[i].checked) {

            gender = genderList[i].value;

            break;

        }

    }

    // ===============================
    // KIỂM TRA RỖNG
    // ===============================

    if (
        fullName === "" ||
        age === "" ||
        gender === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ) {

        alert("Vui lòng nhập đầy đủ thông tin!");

        return;

    }

    // ===============================
    // KIỂM TRA EMAIL
    // ===============================

    if (!checkEmail(email)) {

        alert("Email không đúng định dạng!\nVí dụ: abc@gmail.com");

        return;

    }

    // ===============================
    // KIỂM TRA MẬT KHẨU
    // ===============================

    if (!checkPassword(password)) {

        alert(
            "Mật khẩu phải:\n\n" +
            "- Có ít nhất 8 ký tự\n" +
            "- Có chữ hoa\n" +
            "- Có chữ thường\n" +
            "- Có số\n" +
            "- Có ký tự đặc biệt"
        );

        return;

    }

    // ===============================
    // KIỂM TRA XÁC NHẬN MẬT KHẨU
    // ===============================

    if (password !== confirmPassword) {

        alert("Mật khẩu xác nhận không khớp!");

        return;

    }

    // ===============================
    // LẤY DANH SÁCH USER
    // ===============================

    let users = JSON.parse(localStorage.getItem("users"));

    if (users === null) {

        users = [];

    }

    // ===============================
    // KIỂM TRA EMAIL ĐÃ TỒN TẠI
    // ===============================

    for (let i = 0; i < users.length; i++) {

        if (users[i].email === email) {

            alert("Email này đã được đăng ký!");

            return;

        }

    }

    // ===============================
    // TẠO USER MỚI
    // ===============================

    const newUser = {

        fullName: fullName,

        age: age,

        gender: gender,

        email: email,

        password: password,

        phone: phone

    };

    // Thêm vào mảng

    users.push(newUser);

    // Lưu localStorage

    localStorage.setItem("users", JSON.stringify(users));

    // Thành công

    alert("Đăng ký thành công!");

    // Chuyển trang

    window.location.href = "login.html";

});
