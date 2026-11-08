import { auth, signInWithEmailAndPassword } from '../config/firebase-config.js';

document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.querySelector("form") || document.getElementById("loginForm");
    const loginBtn = document.getElementById("loginBtn");

    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const emailInput = document.getElementById("loginEmail");
            const passwordInput = document.getElementById("loginPassword");

            if (!emailInput || !passwordInput) {
                alert("Không tìm thấy ô nhập Email hoặc Mật khẩu!");
                return;
            }

            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();

            if (!email || !password) {
                alert("Vui lòng nhập đầy đủ Email và Mật khẩu!");
                return;
            }

            try {
                if (loginBtn) {
                    loginBtn.disabled = true;
                    loginBtn.innerText = "⏳ Đang xử lý...";
                }

                // 1. Đăng nhập qua Firebase Auth
                const userCredential = await signInWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;

                // 2. LẤY HOẶC KHỞI TẠO DỮ LIỆU TÀI KHOẢN (MẶC ĐỊNH: 0 XP, SĨ TỬ)
                let existingUser = JSON.parse(localStorage.getItem("currentUser"));
                
                const userData = {
                    fullName: (existingUser && existingUser.email === user.email && existingUser.fullName) 
                              ? existingUser.fullName 
                              : (user.displayName || email.split('@')[0]),
                    email: user.email,
                    phone: (existingUser && existingUser.email === user.email && existingUser.phone) 
                           ? existingUser.phone 
                           : (user.phoneNumber || "Chưa cập nhật"),
                    age: (existingUser && existingUser.email === user.email) ? existingUser.age : "",
                    gender: (existingUser && existingUser.email === user.email) ? existingUser.gender : "Nam",
                    intro: (existingUser && existingUser.email === user.email) ? existingUser.intro : "",
                    xp: (existingUser && existingUser.email === user.email && existingUser.xp !== undefined) 
                        ? existingUser.xp 
                        : 0,
                    badgeTitle: (existingUser && existingUser.email === user.email && existingUser.badgeTitle) 
                                ? existingUser.badgeTitle 
                                : "📜 Sĩ Tử",
                    avatar: (existingUser && existingUser.email === user.email && existingUser.avatar) 
                            ? existingUser.avatar 
                            : (user.photoURL || "./src/assets/img/logo.png")
                };

                localStorage.setItem("currentUser", JSON.stringify(userData));

                alert(`Đăng nhập thành công! Chào mừng ${userData.fullName}`);

                // 3. CHUYỂN HƯỚNG VỀ TRANG CHỦ INDEX.HTML
                const targetUrl = new URL('index.html', window.location.href).href;
                window.location.assign(targetUrl);

            } catch (error) {
                console.error("Lỗi đăng nhập:", error);
                
                if (loginBtn) {
                    loginBtn.disabled = false;
                    loginBtn.innerText = "🔓 ĐĂNG NHẬP";
                }

                switch (error.code) {
                    case "auth/invalid-credential":
                    case "auth/user-not-found":
                    case "auth/wrong-password":
                        alert("Email hoặc mật khẩu không chính xác!");
                        break;
                    case "auth/invalid-email":
                        alert("Định dạng email không hợp lệ!");
                        break;
                    case "auth/too-many-requests":
                        alert("Tài khoản bị tạm khóa do nhập sai nhiều lần. Hãy thử lại sau!");
                        break;
                    default:
                        alert("Đăng nhập thất bại: " + error.message);
                }
            }
        });
    }
});
