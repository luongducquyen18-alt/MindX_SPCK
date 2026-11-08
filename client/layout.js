document.addEventListener("DOMContentLoaded", function () {
    fetch("./layout.html")
        .then((res) => {
            if (!res.ok) throw new Error("Không tải được file layout.html");
            return res.text();
        })
        .then((data) => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(data, "text/html");

            const headerEl = doc.querySelector("header");
            const navEl = doc.querySelector("nav");
            const footerEl = doc.querySelector("footer");

            const headerPlaceholder = document.getElementById("header-placeholder");
            const footerPlaceholder = document.getElementById("footer-placeholder");

            if (headerPlaceholder) {
                headerPlaceholder.innerHTML = "";
                if (headerEl) headerPlaceholder.appendChild(headerEl);
                if (navEl) headerPlaceholder.appendChild(navEl);
            }

            if (footerPlaceholder && footerEl) {
                footerPlaceholder.innerHTML = "";
                footerPlaceholder.appendChild(footerEl);
            }

            // Highlight trang hiện tại
            const currentPage = document.body.getAttribute("data-page");
            if (currentPage) {
                const activeItem = document.querySelector(`.nav-item[data-page="${currentPage}"]`);
                if (activeItem) activeItem.classList.add("active-page");
            }

            checkUserLoginState();
        })
        .catch((err) => console.error("Lỗi nhúng Layout:", err));
});

// Hàm kiểm tra trạng thái đăng nhập từ localStorage
function checkUserLoginState() {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const guestBtn = document.getElementById("btn-guest-login");
    const userMenu = document.getElementById("dropdown-user-menu");

    if (!guestBtn || !userMenu) return;

    if (user) {
        guestBtn.style.display = "none";
        userMenu.style.setProperty("display", "block", "important");

        const nameElem = document.getElementById("nav-user-name");
        const emailElem = document.getElementById("nav-user-email");
        const badgeElem = document.getElementById("nav-user-badge");
        const avatarImg = document.getElementById("nav-user-avatar");

        if (nameElem) nameElem.textContent = user.fullName || "Người dùng";
        if (emailElem) emailElem.textContent = user.email || "";
        if (badgeElem) badgeElem.textContent = user.badgeTitle || "⚔️ Tướng Quân";
        if (avatarImg && user.avatar) avatarImg.src = user.avatar;

        const logoutBtn = document.getElementById("nav-logout-btn");
        if (logoutBtn) {
            logoutBtn.onclick = function (e) {
                e.preventDefault();
                localStorage.removeItem("currentUser");
                window.location.href = "index.html";
            };
        }
    } else {
        guestBtn.style.display = "inline-flex";
        userMenu.style.setProperty("display", "none", "important");
    }
}


document.addEventListener("DOMContentLoaded", function () {
    fetch("./layout.html")
        .then((res) => {
            if (!res.ok) throw new Error("Không tải được file layout.html");
            return res.text();
        })
        .then((data) => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(data, "text/html");

            const headerEl = doc.querySelector("header");
            const navEl = doc.querySelector("nav");
            const footerEl = doc.querySelector("footer");

            const headerPlaceholder = document.getElementById("header-placeholder");
            const footerPlaceholder = document.getElementById("footer-placeholder");

            if (headerPlaceholder) {
                headerPlaceholder.innerHTML = "";
                if (headerEl) headerPlaceholder.appendChild(headerEl);
                if (navEl) headerPlaceholder.appendChild(navEl);
            }

            if (footerPlaceholder && footerEl) {
                footerPlaceholder.innerHTML = "";
                footerPlaceholder.appendChild(footerEl);
            }

            // Highlight trang hiện tại
            const currentPage = document.body.getAttribute("data-page");
            if (currentPage) {
                const activeItem = document.querySelector(`.nav-item[data-page="${currentPage}"]`);
                if (activeItem) activeItem.classList.add("active-page");
            }

            checkUserLoginState();
        })
        .catch((err) => console.error("Lỗi nhúng Layout:", err));

    // ========================================================
    // TỰ ĐỘNG BƠM KHUNG CHAT AI NỔI GÓC DƯỚI BÊN PHẢI VÀO MỌI TRANG
    // ========================================================
    if (!document.getElementById("aiChatWidget")) {
        const aiWidgetHTML = `
        <div id="aiChatWidget" style="position: fixed; bottom: 30px; right: 30px; z-index: 99999; font-family: 'Poppins', sans-serif;">
            <!-- Nút tròn mở chat -->
            <button id="aiToggleBtn" onclick="toggleAIChat()" style="background: linear-gradient(135deg, #3a070d, #8b0000); color: #ffc107; border: 2px solid #d4af37; width: 65px; height: 65px; border-radius: 50%; box-shadow: 0 8px 25px rgba(0,0,0,0.45); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 28px; transition: 0.3s;" title="Trò chuyện cùng Trợ Lý AI">
                <i class="bi bi-robot"></i>
            </button>

            <!-- Khung Chat thu nhỏ -->
            <div id="aiChatBox" style="display: none; position: absolute; bottom: 80px; right: 0; width: 370px; background: #fdfbf7; border: 2px solid #d4af37; border-radius: 20px; box-shadow: 0 20px 50px rgba(0,0,0,0.35); overflow: hidden;">
                <!-- Header Chat -->
                <div style="background: linear-gradient(135deg, #3a070d, #5c0b15); color: #ffc107; padding: 12px 18px; display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #d4af37;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <i class="bi bi-robot text-warning" style="font-size: 18px;"></i>
                        <h6 style="margin: 0; font-family: 'Playfair Display', serif; font-weight: 700; font-size: 15px;">Trợ Lý AI Sử Học</h6>
                    </div>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <a href="./ai.html" title="Phóng to toàn trang" style="color: #ffc107; font-size: 15px; text-decoration: none;"><i class="bi bi-arrows-fullscreen"></i></a>
                        <button onclick="toggleAIChat()" style="background: none; border: none; color: #ffc107; font-size: 20px; cursor: pointer; font-weight: bold; line-height: 1;">×</button>
                    </div>
                </div>
                
                <!-- Nội dung tin nhắn -->
                <div id="aiChatMessages" style="height: 280px; overflow-y: auto; padding: 14px; font-size: 13.5px; background: #faf8f5; display: flex; flex-direction: column; gap: 10px;">
                    <div style="background: #f0eae1; padding: 10px 14px; border-radius: 12px; color: #3a070d; align-self: flex-start; max-width: 90%; line-height: 1.5; border-left: 4px solid #d4af37;">
                        <strong>Trợ Lý AI:</strong> Chào bạn! Mình ở đây để hỗ trợ tra cứu sử sách. Bạn muốn tìm hiểu về vị anh hùng nào (như <em>Trần Hưng Đạo, Bác Hồ, Võ Nguyên Giáp</em>...) hay cần hướng dẫn cách chơi?
                    </div>
                </div>

                <!-- Gợi ý nhanh -->
                <div style="padding: 6px 14px; background: #f5f0e6; border-top: 1px solid #e8e2d5; display: flex; gap: 6px; overflow-x: auto;">
                    <span onclick="quickAsk('Hi bạn ơi')" style="background: #fff; border: 1px solid #d4af37; color: #3a070d; padding: 3px 8px; border-radius: 10px; font-size: 11px; cursor: pointer; white-space: nowrap; font-weight: 600;">👋 Chào hỏi</span>
                    <span onclick="quickAsk('Trần Hưng Đạo')" style="background: #fff; border: 1px solid #d4af37; color: #3a070d; padding: 3px 8px; border-radius: 10px; font-size: 11px; cursor: pointer; white-space: nowrap; font-weight: 600;">⚔️ Trần Hưng Đạo</span>
                    <span onclick="quickAsk('Hồ Chí Minh')" style="background: #fff; border: 1px solid #d4af37; color: #3a070d; padding: 3px 8px; border-radius: 10px; font-size: 11px; cursor: pointer; white-space: nowrap; font-weight: 600;">⭐ Bác Hồ</span>
                    <span onclick="quickAsk('Võ Nguyên Giáp')" style="background: #fff; border: 1px solid #d4af37; color: #3a070d; padding: 3px 8px; border-radius: 10px; font-size: 11px; cursor: pointer; white-space: nowrap; font-weight: 600;">🎖️ Võ Nguyên Giáp</span>
                </div>

                <!-- Ô nhập câu hỏi -->
                <div style="padding: 10px 12px; background: #ffffff; border-top: 1px solid #e8e2d5; display: flex; gap: 6px;">
                    <input type="text" id="aiUserInput" placeholder="Nhập tên anh hùng, câu hỏi..." onkeypress="handleAIKeyPress(event)" style="flex: 1; border: 1px solid #d8cebc; border-radius: 10px; padding: 8px 12px; font-size: 13px; outline: none; background: #fdfbf7;">
                    <button onclick="sendAIQuery()" style="background: linear-gradient(135deg, #3a070d, #8b0000); color: #ffc107; border: 1px solid #d4af37; border-radius: 10px; padding: 0 14px; cursor: pointer; font-weight: bold;"><i class="bi bi-send-fill"></i></button>
                </div>
            </div>
        </div>`;

        const div = document.createElement("div");
        div.innerHTML = aiWidgetHTML;
        document.body.appendChild(div);
    }
});

// Hàm kiểm tra trạng thái đăng nhập từ localStorage
function checkUserLoginState() {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const guestBtn = document.getElementById("btn-guest-login");
    const userMenu = document.getElementById("dropdown-user-menu");

    if (!guestBtn || !userMenu) return;

    if (user) {
        guestBtn.style.display = "none";
        userMenu.style.setProperty("display", "block", "important");

        const nameElem = document.getElementById("nav-user-name");
        const emailElem = document.getElementById("nav-user-email");
        const badgeElem = document.getElementById("nav-user-badge");
        const avatarImg = document.getElementById("nav-user-avatar");

        if (nameElem) nameElem.textContent = user.fullName || "Người dùng";
        if (emailElem) emailElem.textContent = user.email || "";
        if (badgeElem) badgeElem.textContent = user.badgeTitle || "⚔️ Tướng Quân";
        if (avatarImg && user.avatar) avatarImg.src = user.avatar;

        const logoutBtn = document.getElementById("nav-logout-btn");
        if (logoutBtn) {
            logoutBtn.onclick = function (e) {
                e.preventDefault();
                localStorage.removeItem("currentUser");
                window.location.href = "index.html";
            };
        }
    } else {
        guestBtn.style.display = "inline-flex";
        userMenu.style.setProperty("display", "none", "important");
    }
}

// ========================================================
// XỬ LÝ SỰ KIỆN CHO KHUNG CHAT AI NỔI
// ========================================================
function toggleAIChat() {
    const box = document.getElementById('aiChatBox');
    if (box) {
        box.style.display = box.style.display === 'none' ? 'block' : 'none';
    }
}

function handleAIKeyPress(event) {
    if (event.key === 'Enter') {
        sendAIQuery();
    }
}

function quickAsk(text) {
    const input = document.getElementById('aiUserInput');
    if (input) {
        input.value = text;
        sendAIQuery();
    }
}

function sendAIQuery() {
    const input = document.getElementById('aiUserInput');
    const msgContainer = document.getElementById('aiChatMessages');
    if (!input || !msgContainer) return;
    
    const query = input.value.trim();
    if(!query) return;

    // Hiển thị tin nhắn người dùng
    msgContainer.innerHTML += `<div style="text-align: right;"><span style="background: #3a070d; color: #ffc107; padding: 8px 12px; border-radius: 10px; display: inline-block; max-width: 85%; text-align: left; word-break: break-word;">${query}</span></div>`;
    input.value = '';
    msgContainer.scrollTop = msgContainer.scrollHeight;

    setTimeout(() => {
        let reply = "";
        const q = query.toLowerCase();

        if (q.includes('hi') || q.includes('chào') || q.includes('hello') || q.includes('alo') || q.includes('hey')) {
            reply = "Chào bạn! Mình rất sẵn sàng trò chuyện cùng bạn. Bạn muốn tìm hiểu về vị anh hùng nào hôm nay?";
        }
        else if (q.includes('trần hưng đạo') || q.includes('trần quốc tuấn') || q.includes('3thd')) {
            reply = "⚔️ <strong>Hưng Đạo Đại Vương Trần Quốc Tuấn</strong> là tổng tư lệnh 3 lần đánh tan quân Nguyên - Mông. Tác phẩm 'Hịch tướng sĩ' của ngài mãi vang vọng ngàn đời.<br><a href='3THD.html' style='color:#8b0000; font-weight:600; display:inline-block; margin-top:4px;'>Xem chi tiết file 3THD.html</a>";
        }
        else if (q.includes('hồ chí minh') || q.includes('bác hồ') || q.includes('4hcm')) {
            reply = "⭐ <strong>Chủ tịch Hồ Chí Minh</strong> - Vị lãnh tụ thiên tài, anh hùng giải phóng dân tộc, danh nhân văn hóa thế giới.<br><a href='4HCM.html' style='color:#8b0000; font-weight:600; display:inline-block; margin-top:4px;'>Xem chi tiết file 4HCM.html</a>";
        }
        else if (q.includes('võ nguyên giáp') || q.includes('5vng') || q.includes('đại tướng')) {
            reply = "🎖️ <strong>Đại tướng Võ Nguyên Giáp</strong> - Người anh cả của Quân đội nhân dân Việt Nam với chiến thắng lịch sử Điện Biên Phủ.<br><a href='5VNG.html' style='color:#8b0000; font-weight:600; display:inline-block; margin-top:4px;'>Xem chi tiết file 5VNG.html</a>";
        }
        else if (q.includes('cách chơi') || q.includes('hướng dẫn') || q.includes('thăng cấp')) {
            reply = "📜 <strong>Hướng dẫn:</strong> Vào trang <em>Hồ Sơ cá nhân</em>, tham gia Thử Thách Lịch Sử để trả lời câu hỏi, thăng cấp và mở khóa khung viền hoàng gia!";
        }
        else {
            reply = `Mìh đã ghi nhận câu hỏi về <em>"${query}"</em>. Bạn có thể hỏi về Trần Hưng Đạo, Bác Hồ, Đại tướng Võ Nguyên Giáp hoặc bấm nút phóng to góc trên để vào trang AI toàn màn hình nhé!`;
        }

        msgContainer.innerHTML += `<div style="background: #f0eae1; padding: 10px 14px; border-radius: 12px; color: #3a070d; align-self: flex-start; max-width: 90%; line-height: 1.5; border-left: 4px solid #d4af37;"><strong>Trợ Lý AI:</strong> ${reply}</div>`;
        msgContainer.scrollTop = msgContainer.scrollHeight;
    }, 500);
}