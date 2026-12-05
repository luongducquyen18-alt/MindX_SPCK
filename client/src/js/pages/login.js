import { db } from '../config/firebase-config.js';
import { collection, query, where, getDocs, updateDoc, doc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.querySelector("form") || document.getElementById("loginForm");
    const loginBtn = document.getElementById("loginBtn");

    // ==========================================
    // 1. ĐĂNG NHẬP (KIỂM TRA EMAIL + MẬT KHẨU TRÊN FIRESTORE)
    // ==========================================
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

                const q = query(collection(db, "users"), where("email", "==", email));
                const snapshot = await getDocs(q);

                if (snapshot.empty) {
                    alert("Email hoặc mật khẩu không chính xác!");
                    if (loginBtn) {
                        loginBtn.disabled = false;
                        loginBtn.innerHTML = '<i class="bi bi-box-arrow-in-right me-1"></i> ĐĂNG NHẬP';
                    }
                    return;
                }

                let matchedDoc = null;
                snapshot.forEach((docSnap) => {
                    const data = docSnap.data();
                    if (data.password === password) {
                        matchedDoc = { id: docSnap.id, ...data };
                    }
                });

                if (!matchedDoc) {
                    alert("Email hoặc mật khẩu không chính xác!");
                    if (loginBtn) {
                        loginBtn.disabled = false;
                        loginBtn.innerHTML = '<i class="bi bi-box-arrow-in-right me-1"></i> ĐĂNG NHẬP';
                    }
                    return;
                }

                const existingUser = JSON.parse(localStorage.getItem("currentUser"));
                const userData = {
                    uid: matchedDoc.uid || matchedDoc.id,
                    fullName: matchedDoc.fullName || email.split('@')[0],
                    email: matchedDoc.email,
                    phone: matchedDoc.phone || "Chưa cập nhật",
                    age: matchedDoc.age || "",
                    gender: matchedDoc.gender || "Nam",
                    intro: matchedDoc.intro || "",
                    xp: matchedDoc.xp !== undefined ? matchedDoc.xp : (existingUser?.xp || 0),
                    badgeTitle: matchedDoc.badgeTitle || existingUser?.badgeTitle || "📜 Sĩ Tử",
                    avatar: matchedDoc.avatar || existingUser?.avatar || "./src/assets/img/logo.png"
                };

                localStorage.setItem("currentUser", JSON.stringify(userData));
                alert(`Đăng nhập thành công! Chào mừng ${userData.fullName}`);

                const targetUrl = new URL('index.html', window.location.href).href;
                window.location.assign(targetUrl);

            } catch (error) {
                console.error("Lỗi đăng nhập:", error);
                if (loginBtn) {
                    loginBtn.disabled = false;
                    loginBtn.innerHTML = '<i class="bi bi-box-arrow-in-right me-1"></i> ĐĂNG NHẬP';
                }
                alert("Đăng nhập thất bại: " + error.message);
            }
        });
    }

    // ==========================================
    // 2. QUÊN MẬT KHẨU -> ĐỔI LUÔN KHÔNG CẦN XÁC NHẬN -> ĐỒNG BỘ ADMIN
    // ==========================================
    const forgotForm = document.getElementById("forgotPasswordForm");
    if (forgotForm) {
        forgotForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const email = document.getElementById("forgotEmail").value.trim();
            const newPassword = document.getElementById("forgotNewPassword").value.trim();
            const submitForgotBtn = document.getElementById("submitForgotBtn");

            if (!email || !newPassword) {
                alert("Vui lòng nhập đầy đủ Email và Mật khẩu mới!");
                return;
            }

            try {
                if (submitForgotBtn) {
                    submitForgotBtn.disabled = true;
                    submitForgotBtn.innerText = "⏳ Đang đổi mật khẩu...";
                }

                const q = query(collection(db, "users"), where("email", "==", email));
                const querySnapshot = await getDocs(q);

                if (querySnapshot.empty) {
                    alert("❌ Email này chưa đăng ký trên hệ thống!");
                    return;
                }

                const updates = [];
                querySnapshot.forEach((docSnap) => {
                    updates.push(
                        updateDoc(doc(db, "users", docSnap.id), {
                            password: newPassword,
                            lastPasswordReset: newPassword,
                            updatedAt: new Date().toISOString()
                        })
                    );
                });
                await Promise.all(updates);

                // Tự điền sẵn email và mật khẩu mới ra ngoài form đăng nhập cho tiện test
                const loginEmailEl = document.getElementById("loginEmail");
                const loginPassEl = document.getElementById("loginPassword");
                if (loginEmailEl) loginEmailEl.value = email;
                if (loginPassEl) loginPassEl.value = newPassword;

                forgotForm.reset();

                const modalEl = document.getElementById('forgotPasswordModal');
                const modalInstance = window.bootstrap?.Modal?.getInstance(modalEl);
                if (modalInstance) modalInstance.hide();

                alert("🎉 Đổi mật khẩu thành công! Admin đã thấy mật khẩu mới, bạn có thể đăng nhập ngay.");

            } catch (error) {
                console.error("Lỗi đổi mật khẩu:", error);
                alert("❌ Có lỗi xảy ra: " + error.message);
            } finally {
                if (submitForgotBtn) {
                    submitForgotBtn.disabled = false;
                    submitForgotBtn.innerText = "Cập Nhật Mật Khẩu";
                }
            }
        });
    }
});

