import { 
    auth, 
    db, 
    createUserWithEmailAndPassword, 
    updateProfile, 
    doc, 
    setDoc 
} from '../config/firebase-config.js';

function checkEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function checkPassword(password) {
    if (password.length < 8) return false;
    let hasUpper = false, hasLower = false, hasNumber = false, hasSpecial = false;
    const special = "!@#$%^&*()_+-=[]{}|;:',.<>?/`~";

    for (let char of password) {
        if (char >= "A" && char <= "Z") hasUpper = true;
        else if (char >= "a" && char <= "z") hasLower = true;
        else if (char >= "0" && char <= "9") hasNumber = true;
        else if (special.includes(char)) hasSpecial = true;
    }
    return hasUpper && hasLower && hasNumber && hasSpecial;
}

function showStatusModal(type, title, message) {
    const modalElement = document.getElementById('statusModal');
    const bootstrapModal = window.bootstrap ? window.bootstrap.Modal : null;
    
    if (!modalElement || !bootstrapModal) {
        alert(`${title}: ${message}`);
        return;
    }

    const statusModal = bootstrapModal.getInstance(modalElement) || new bootstrapModal(modalElement);
    const modalIcon = document.getElementById('modalIcon');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const modalCloseBtn = document.getElementById('modalCloseBtn');

    if (type === 'loading') {
        modalIcon.innerHTML = `<div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div>`;
        modalTitle.innerText = title;
        modalTitle.className = "fw-bold mb-2 text-primary";
        modalMessage.innerText = message;
        modalCloseBtn.style.display = 'none';
    } else if (type === 'success') {
        modalIcon.innerHTML = `<i class="bi bi-check-circle-fill text-success"></i>`;
        modalTitle.innerText = title;
        modalTitle.className = "fw-bold mb-2 text-success";
        modalMessage.innerText = message;
        modalCloseBtn.style.display = 'inline-block';
    } else if (type === 'error') {
        modalIcon.innerHTML = `<i class="bi bi-x-circle-fill text-danger"></i>`;
        modalTitle.innerText = title;
        modalTitle.className = "fw-bold mb-2 text-danger";
        modalMessage.innerText = message;
        modalCloseBtn.style.display = 'inline-block';
    }

    statusModal.show();
}

document.addEventListener("DOMContentLoaded", () => {
    const registerForm = document.getElementById("registerForm");
    const registerBtn = document.getElementById("registerBtn");

    if (!registerForm) return;

    registerForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const fullName = document.getElementById("fullName")?.value.trim() || "";
        const age = document.getElementById("age")?.value.trim() || "";
        const email = document.getElementById("registerEmail")?.value.trim() || "";
        const password = document.getElementById("registerPassword")?.value || "";
        const confirmPassword = document.getElementById("confirmPassword")?.value || "";
        const phone = document.getElementById("phone")?.value.trim() || "";
        const intro = document.getElementById("intro")?.value.trim() || `Xin chào, mình là ${fullName}. Mình có niềm đam mê sâu sắc với lịch sử dân tộc.`;

        let gender = "";
        const genderList = document.getElementsByName("gender");
        for (let item of genderList) {
            if (item.checked) {
                gender = item.value;
                break;
            }
        }

        if (!fullName || !age || !gender || !email || !password || !confirmPassword) {
            showStatusModal('error', 'Chưa hoàn tất', 'Vui lòng nhập đầy đủ thông tin bắt buộc!');
            return;
        }

        if (!checkEmail(email)) {
            showStatusModal('error', 'Email không hợp lệ', 'Vui lòng nhập đúng định dạng email (VD: abc@gmail.com)');
            return;
        }

        if (!checkPassword(password)) {
            showStatusModal('error', 'Mật khẩu yếu', 'Mật khẩu phải từ 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt!');
            return;
        }

        if (password !== confirmPassword) {
            showStatusModal('error', 'Mật khẩu không khớp', 'Xác nhận mật khẩu chưa trùng khớp với mật khẩu đã nhập!');
            return;
        }

        showStatusModal('loading', 'Đang xử lý...', 'Đang gửi thông tin tạo tài khoản lên hệ thống...');

        try {
            if (registerBtn) registerBtn.disabled = true;

            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await updateProfile(user, { displayName: fullName });

            const initialUserData = {
                uid: user.uid,
                fullName: fullName,
                age: Number(age),
                gender: gender,
                email: email,
                password: password,
                phone: phone,
                intro: intro,
                xp: 0,
                badgeTitle: "📜 Sĩ Tử",
                avatar: "./src/assets/img/logo.png",
                role: "user",
                createdAt: new Date().toISOString()
            };

            await setDoc(doc(db, "users", user.uid), initialUserData);
            localStorage.setItem("currentUser", JSON.stringify(initialUserData));

            showStatusModal('success', 'Đăng ký thành công!', 'Tài khoản của bạn đã được khởi tạo. Đang chuyển hướng sang trang đăng nhập...');

            setTimeout(() => {
                const loginUrl = new URL('login.html', window.location.href).href;
                window.location.assign(loginUrl);
            }, 2000);

        } catch (error) {
            console.error("Lỗi đăng ký Firebase:", error);
            if (registerBtn) registerBtn.disabled = false;

            let errorMsg = "Có lỗi xảy ra, vui lòng thử lại!";
            if (error.code === "auth/email-already-in-use") {
                errorMsg = "Email này đã được đăng ký trên hệ thống!";
            } else if (error.code === "auth/invalid-email") {
                errorMsg = "Địa chỉ Email không đúng định dạng!";
            }

            showStatusModal('error', 'Đăng ký thất bại', errorMsg);
        }
    });
});
  