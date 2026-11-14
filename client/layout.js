/* ==========================================================
   SỬ VIỆT ANH HÙNG - LAYOUT HOÀNG GIA & TRỢ LÝ AI THÔNG MINH
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
    // 1. TỰ ĐỘNG BƠM TOÀN BỘ HEADER, NAVBAR, FOOTER VÀ AI CHAT
    injectRoyalLayoutHTML();

    // 2. KÍCH HOẠT THÍCH ỨNG (RESPONSIVE) CHO MỌI THIẾT BỊ
    initResponsiveAdaptation();

    // 3. KIỂM TRA TRẠNG THÁI ĐĂNG NHẬP CỦA TÀI KHOẢN
    checkUserLoginState();
});

// ========================================================
// 1. HỆ THỐNG TIÊM LAYOUT
// ========================================================
function injectRoyalLayoutHTML() {
    // A. Chèn Header 
    const headerPlaceholder = document.getElementById("header-placeholder");
    if (headerPlaceholder && !headerPlaceholder.innerHTML.trim()) {
        headerPlaceholder.innerHTML = `
        <header style="background-color: #120305 !important; border-bottom: 3px solid #d4af37; padding: 14px 30px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 4px 15px rgba(0,0,0,0.5); font-family: 'Poppins', sans-serif;">
            <a href="index.html" style="display: flex; align-items: center; gap: 15px; text-decoration: none !important;">
                <img src="./src/assets/img/logo.png" alt="SVAH Logo" onerror="this.src='./logo.png'" style="width: 58px; height: 58px; object-fit: contain; filter: drop-shadow(0 0 6px rgba(212,175,55,0.6));">
                <div>
                    <h1 style="font-family: 'Cinzel', serif; font-size: 22px; font-weight: 800; color: #f3c623 !important; margin: 0; letter-spacing: 1.5px; text-shadow: 0 2px 4px rgba(0,0,0,0.8);">SỬ VIỆT ANH HÙNG</h1>
                    <p style="font-family: 'Playfair Display', serif; color: #d1c7bd !important; font-size: 11.5px; margin: 0; font-style: italic; letter-spacing: 0.5px;">Khơi dậy niềm tự hào lịch sử dân tộc</p>
                </div>
            </a>
        </header>`;
    }

    // B. Chèn Navbar Sơn Son Dát Vàng
    const navInsertionTarget = headerPlaceholder || document.body;
    if (navInsertionTarget && !document.querySelector("nav.navbar")) {
        const navbarHTML = `
        <nav class="navbar navbar-expand-lg" style="background: linear-gradient(180deg, #3a070d 0%, #200306 100%) !important; border-bottom: 2px solid #b8860b; box-shadow: 0 5px 15px rgba(0,0,0,0.4); padding: 4px 20px; position: sticky; top: 0; z-index: 1000; font-family: 'Poppins', sans-serif;">
            <div class="container-fluid">
                <button class="navbar-toggler border-1 my-1" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavMenu" style="border-color: #d4af37 !important; color: #d4af37 !important;">
                    <i class="bi bi-list" style="font-size: 26px; color: #d4af37;"></i>
                </button>

                <div class="collapse navbar-collapse" id="mainNavMenu">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0" style="gap: 6px; align-items: center;">
                        <li class="nav-item" data-page="index">
                            <a class="nav-link" href="index.html" style="color: #f7f4ed !important; font-weight: 600; font-size: 14.5px; padding: 8px 16px; border-radius: 6px; text-decoration: none !important; display: inline-flex; align-items: center; gap: 6px;">
                                <i class="bi bi-house-door-fill" style="color: #d4af37;"></i> Trang chủ
                            </a>
                        </li>
                        <li class="nav-item" data-page="gioithieu">
                            <a class="nav-link" href="./gioithieu.html" style="color: #f7f4ed !important; font-weight: 600; font-size: 14.5px; padding: 8px 16px; border-radius: 6px; text-decoration: none !important; display: inline-flex; align-items: center; gap: 6px;">
                                <i class="bi bi-journal-text" style="color: #d4af37;"></i> Giới thiệu
                            </a>
                        </li>
                        <li class="nav-item dropdown" data-page="main">
                            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" style="color: #f7f4ed !important; font-weight: 600; font-size: 14.5px; padding: 8px 16px; border-radius: 6px; text-decoration: none !important; display: inline-flex; align-items: center; gap: 6px;">
                                <i class="bi bi-hourglass-split" style="color: #d4af37;"></i> Thời Kỳ Lịch Sử
                            </a>
                            <ul class="dropdown-menu shadow-lg" style="background-color: #200306 !important; border: 1px solid #d4af37; border-radius: 8px; margin-top: 6px;">
                                <li><a class="dropdown-item" href="./main.html" style="color: #f7f4ed !important; font-size: 14px; padding: 9px 18px;">Thời Dựng Nước</a></li>
                                <li><a class="dropdown-item" href="./main.html" style="color: #f7f4ed !important; font-size: 14px; padding: 9px 18px;">Thời Bắc Thuộc</a></li>
                                <li><a class="dropdown-item" href="./main.html" style="color: #f7f4ed !important; font-size: 14px; padding: 9px 18px;">Thời Phong Kiến</a></li>
                                <li><a class="dropdown-item" href="./main.html" style="color: #f7f4ed !important; font-size: 14px; padding: 9px 18px;">Thời Hiện Đại</a></li>
                            </ul>
                        </li>
                        <li class="nav-item" data-page="ai">
                            <a class="nav-link" href="./ai.html" style="color: #f7f4ed !important; font-weight: 600; font-size: 14.5px; padding: 8px 16px; border-radius: 6px; text-decoration: none !important; display: inline-flex; align-items: center; gap: 6px;">
                                <i class="bi bi-robot" style="color: #d4af37;"></i> Trợ Lý AI (Toàn trang)
                            </a>
                        </li>
                        <li class="nav-item" data-page="book">
                            <a class="nav-link" href="./book.html" style="color: #f7f4ed !important; font-weight: 600; font-size: 14.5px; padding: 8px 16px; border-radius: 6px; text-decoration: none !important; display: inline-flex; align-items: center; gap: 6px;">
                                <i class="bi bi-book-half" style="color: #d4af37;"></i> Tủ Sách Sử
                            </a>
                        </li>
                        <li class="nav-item" data-page="lienhe">
                            <a class="nav-link" href="./lienhe.html" style="color: #f7f4ed !important; font-weight: 600; font-size: 14.5px; padding: 8px 16px; border-radius: 6px; text-decoration: none !important; display: inline-flex; align-items: center; gap: 6px;">
                                <i class="bi bi-envelope-paper-fill" style="color: #d4af37;"></i> Liên hệ & Góp ý
                            </a>
                        </li>
                    </ul>

                    <!-- KHU VỰC TÀI KHOẢN -->
                    <div class="d-flex align-items-center mt-2 mt-lg-0" id="nav-account-container">
                        <a id="btn-guest-login" href="./login.html" style="background: linear-gradient(135deg, #f3c623 0%, #b8860b 100%) !important; color: #1a0203 !important; font-weight: 700; font-size: 14px; padding: 8px 22px; border-radius: 20px; text-decoration: none !important; display: inline-flex; align-items: center; gap: 8px; border: 1px solid #ffe699; box-shadow: 0 4px 12px rgba(184, 134, 11, 0.4);">
                            <i class="bi bi-person-circle" style="font-size: 16px; color: #1a0203;"></i> Tài khoản
                        </a>

                        <div id="dropdown-user-menu" class="dropdown" style="display: none !important;">
                            <button class="btn dropdown-toggle d-flex align-items-center gap-2 p-1 pe-3" type="button" id="userMenuBtn" data-bs-toggle="dropdown" aria-expanded="false" style="background: rgba(255, 255, 255, 0.08); border: 1px solid #d4af37; border-radius: 30px; color: #f7f4ed;">
                                <img id="nav-user-avatar" src="./src/assets/img/logo.png" alt="User Avatar" style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover; border: 2px solid #ffc107;" onerror="this.src='./src/assets/img/logo.png'">
                                <div class="text-start d-none d-sm-block" style="line-height: 1.2;">
                                    <span id="nav-user-name" class="fw-bold d-block text-warning" style="font-size: 13.5px;">Người dùng</span>
                                    <small id="nav-user-badge" class="badge bg-danger text-light" style="font-size: 10px; font-weight: 600; padding: 2px 6px;">⚔️ Tướng Quân</small>
                                </div>
                            </button>
                            <ul class="dropdown-menu dropdown-menu-end shadow-lg" aria-labelledby="userMenuBtn" style="background-color: #200306 !important; border: 1px solid #d4af37; border-radius: 12px; margin-top: 8px; min-width: 210px; padding: 8px 0;">
                                <li class="px-3 py-2 border-bottom border-secondary border-opacity-25 mb-1">
                                    <span class="d-block text-light fw-semibold" style="font-size: 13px;">Tài khoản hào khí</span>
                                    <small id="nav-user-email" class="text-muted" style="font-size: 11px;">user@gmail.com</small>
                                </li>
                                <li><a class="dropdown-item d-flex align-items-center gap-2 py-2" href="./profile.html" style="color: #f7f4ed !important; font-size: 13.5px;"><i class="bi bi-person-vcard text-warning"></i> Hồ sơ cá nhân</a></li>
                                <li><hr class="dropdown-divider" style="border-color: rgba(212,175,55,0.3);"></li>
                                <li><a class="dropdown-item d-flex align-items-center gap-2 py-2 text-danger fw-semibold" href="#" id="nav-logout-btn" style="font-size: 13.5px;"><i class="bi bi-box-arrow-right"></i> Đăng xuất</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </nav>`;
        if (headerPlaceholder) {
            headerPlaceholder.insertAdjacentHTML("afterend", navbarHTML);
        } else {
            document.body.insertAdjacentHTML("afterbegin", navbarHTML);
        }
    }

    // C. Chèn Footer 
    const footerPlaceholder = document.getElementById("footer-placeholder");
    if (footerPlaceholder && !footerPlaceholder.innerHTML.trim()) {
        footerPlaceholder.innerHTML = `
        <footer style="background-color: #120305 !important; color: #a39992 !important; padding: 50px 0 20px 0; border-top: 4px solid #8b0000; font-size: 14px; font-family: 'Poppins', sans-serif;">
            <div class="container">
                <div class="row g-4">
                    <div class="col-lg-5 col-md-12">
                        <h3 style="font-family: 'Cinzel', serif; color: #f3c623 !important; font-size: 20px; margin-bottom: 12px; font-weight: 700;">SỬ VIỆT ANH HÙNG</h3>
                        <p style="color: #a39992 !important; line-height: 1.6; font-size: 13.5px; max-width: 90%; margin: 0;">Nền tảng số hóa dữ liệu lịch sử nước nhà, cầu nối thế hệ trẻ khám phá cội nguồn ngàn năm văn hiến bất khuất.</p>
                    </div>
                    <div class="col-lg-3 col-md-6">
                        <h5 style="font-family: 'Playfair Display', serif; color: #ffffff !important; font-size: 16px; margin-bottom: 16px; border-bottom: 2px solid #8b0000; display: inline-block; padding-bottom: 4px;">Hệ Thống Triều Đại</h5>
                        <ul style="list-style: none; padding: 0; margin: 0;">
                            <li style="margin-bottom: 8px;"><a href="./main.html" style="color: #a39992 !important; text-decoration: none;">Thời Kỳ Dựng Nước Văn Lang</a></li>
                            <li style="margin-bottom: 8px;"><a href="./main.html" style="color: #a39992 !important; text-decoration: none;">Kỷ Nguyên Độc Lập Phong Kiến</a></li>
                            <li style="margin-bottom: 8px;"><a href="./main.html" style="color: #a39992 !important; text-decoration: none;">Lịch Sử Cận Đại & Hiện Đại</a></li>
                        </ul>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <h5 style="font-family: 'Playfair Display', serif; color: #ffffff !important; font-size: 16px; margin-bottom: 16px; border-bottom: 2px solid #8b0000; display: inline-block; padding-bottom: 4px;">Liên kết nhanh</h5>
                        <ul style="list-style: none; padding: 0; margin: 0;">
                            <li style="margin-bottom: 8px;"><a href="index.html" style="color: #a39992 !important; text-decoration: none;">Trang chủ</a></li>
                            <li style="margin-bottom: 8px;"><a href="./gioithieu.html" style="color: #a39992 !important; text-decoration: none;">Giới thiệu</a></li>
                            <li style="margin-bottom: 8px;"><a href="./lienhe.html" style="color: #a39992 !important; text-decoration: none;">Liên hệ & Góp ý</a></li>
                        </ul>
                    </div>
                </div>
                <div style="margin-top: 35px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,0.08); text-align: center; font-size: 12.5px; color: #7a7069 !important;">
                    © 2026 Sử Việt Anh Hùng | Bảo lưu mọi quyền bản quyền tư liệu số.
                </div>
            </div>
        </footer>`;
    }

    // D. Chèn Widget Trợ Lý AI nổi góc dưới bên phải (chỉ chèn nếu chưa có trên trang)
    if (!document.getElementById("aiChatWidget") && !window.location.pathname.includes("ai.html")) {
        const aiWidgetHTML = `
        <div id="aiChatWidget" style="position: fixed; bottom: 30px; right: 30px; z-index: 99999; font-family: 'Poppins', sans-serif;">
            <button id="aiToggleBtn" onclick="toggleAIChat()" style="background: linear-gradient(135deg, #3a070d, #8b0000); color: #ffc107; border: 2px solid #d4af37; width: 65px; height: 65px; border-radius: 50%; box-shadow: 0 8px 25px rgba(0,0,0,0.45); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 28px; transition: 0.3s;" title="Trò chuyện cùng Trợ Lý AI">
                <i class="bi bi-robot"></i>
            </button>

            <div id="aiChatBox" style="display: none; position: absolute; bottom: 80px; right: 0; width: 370px; max-width: 90vw; background: #fdfbf7; border: 2px solid #d4af37; border-radius: 20px; box-shadow: 0 20px 50px rgba(0,0,0,0.35); overflow: hidden;">
                <div style="background: linear-gradient(135deg, #3a070d, #5c0b15); color: #ffc107; padding: 12px 18px; display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #d4af37;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <i class="bi bi-robot text-warning" style="font-size: 18px;"></i>
                        <h6 style="margin: 0; font-family: 'Playfair Display', serif; font-weight: 700; font-size: 15px;">Trợ Lý AI Sử Học</h6>
                    </div>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <a href="./ai.html" title="Phóng to toàn trang" style="color: #ffc107; font-size: 15px; text-decoration: none;"><i class="bi bi-arrows-fullscreen"></i></a>
                        <button onclick="toggleAIChat()" style="background: none; border: none; color: #ffc107; font-size: 20px; cursor: pointer; font-weight: bold;">×</button>
                    </div>
                </div>
                
                <div id="aiChatMessages" style="height: 280px; overflow-y: auto; padding: 14px; font-size: 13.5px; background: #faf8f5; display: flex; flex-direction: column; gap: 10px;">
                    <div style="background: #f0eae1; padding: 10px 14px; border-radius: 12px; color: #3a070d; align-self: flex-start; max-width: 90%; line-height: 1.5; border-left: 4px solid #d4af37;">
                        <strong>Trợ Lý AI:</strong> Chào bạn! Mình ở đây để hỗ trợ tra cứu sử sách, thông thạo tất cả nhân vật lịch sử, hướng dẫn đăng ký/đăng nhập/chơi game và giới thiệu sách. Bạn muốn tìm hiểu gì nào?
                    </div>
                </div>

                <div style="padding: 6px 14px; background: #f5f0e6; border-top: 1px solid #e8e2d5; display: flex; gap: 6px; overflow-x: auto;">
                    <span onclick="quickAsk('Hướng dẫn cách chơi game')" style="background: #fff; border: 1px solid #d4af37; color: #3a070d; padding: 3px 8px; border-radius: 10px; font-size: 11px; cursor: pointer; white-space: nowrap; font-weight: 600;">🎮 Hướng dẫn chơi</span>
                    <span onclick="quickAsk('Trần Hưng Đạo')" style="background: #fff; border: 1px solid #d4af37; color: #3a070d; padding: 3px 8px; border-radius: 10px; font-size: 11px; cursor: pointer; white-space: nowrap; font-weight: 600;">⚔️ Trần Hưng Đạo</span>
                    <span onclick="quickAsk('Bác Hồ')" style="background: #fff; border: 1px solid #d4af37; color: #3a070d; padding: 3px 8px; border-radius: 10px; font-size: 11px; cursor: pointer; white-space: nowrap; font-weight: 600;">⭐ Bác Hồ</span>
                    <span onclick="quickAsk('Sách lịch sử')" style="background: #fff; border: 1px solid #d4af37; color: #3a070d; padding: 3px 8px; border-radius: 10px; font-size: 11px; cursor: pointer; white-space: nowrap; font-weight: 600;">📚 Sách hay</span>
                </div>

                <div style="padding: 10px 12px; background: #ffffff; border-top: 1px solid #e8e2d5; display: flex; gap: 6px;">
                    <input type="text" id="aiUserInput" placeholder="Nhập câu hỏi..." onkeypress="handleAIKeyPress(event)" style="flex: 1; border: 1px solid #d8cebc; border-radius: 10px; padding: 8px 12px; font-size: 13px; outline: none; background: #fdfbf7;">
                    <button onclick="sendAIQuery()" style="background: linear-gradient(135deg, #3a070d, #8b0000); color: #ffc107; border: 1px solid #d4af37; border-radius: 10px; padding: 0 14px; cursor: pointer; font-weight: bold;"><i class="bi bi-send-fill"></i></button>
                </div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML("beforeend", aiWidgetHTML);
    }

    // Highlight trang hiện tại
    const currentPage = document.body.getAttribute("data-page");
    if (currentPage) {
        const activeItem = document.querySelector(`.nav-item[data-page="${currentPage}"] a.nav-link`);
        if (activeItem) {
            activeItem.style.backgroundColor = "rgba(212, 175, 55, 0.2)";
            activeItem.style.color = "#ffc107 !important";
        }
    }
}

// ========================================================
// 2. TÍNH NĂNG THÍCH HỨNG (RESPONSIVE)
// ========================================================
function initResponsiveAdaptation() {
    const responsiveCSS = document.createElement("style");
    responsiveCSS.innerHTML = `
        img, video, canvas, table { max-width: 100% !important; height: auto !important; }
        @media (max-width: 992px) {
            header { padding: 10px 15px !important; }
            header h1 { font-size: 17px !important; }
            header img { width: 42px !important; height: 42px !important; }
            .navbar-collapse { background: #200306; padding: 15px; border-radius: 10px; margin-top: 10px; border: 1px solid #d4af37; }
        }
    `;
    document.head.appendChild(responsiveCSS);
}

// ========================================================
// 3. KIỂM TRA TRẠNG THÁI ĐĂNG NHẬP
// ========================================================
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
// ========================================================
// 4. BỘ NÃO TRỢ LÝ AI (ĐỒNG BỘ TOÀN CỤC CHO CẢ WIDGET VÀ TRANG AI)
// ========================================================

window.toggleAIChat = function() {
    const box = document.getElementById('aiChatBox');
    if (box) {
        box.style.display = box.style.display === 'none' ? 'block' : 'none';
    }
}

window.handleAIKeyPress = function(event) {
    if (event.key === 'Enter') {
        window.sendAIQuery();
    }
}

window.quickAsk = function(text) {
    const input = document.getElementById('aiUserInput');
    if (input) {
        input.value = text;
        window.sendAIQuery();
    }
}

window.sendAIQuery = function() {
    const input = document.getElementById('aiUserInput');
    const msgContainer = document.getElementById('aiChatMessages');
    if (!input || !msgContainer) return;
    
    const query = input.value.trim();
    if(!query) return;

    // Hiển thị tin nhắn người dùng
    msgContainer.innerHTML += `<div style="text-align: right;"><span style="background: #3a070d; color: #ffc107; padding: 8px 12px; border-radius: 10px; display: inline-block; max-width: 85%; text-align: left; word-break: break-word;">${query}</span></div>`;
    input.value = '';
    msgContainer.scrollTop = msgContainer.scrollHeight;

    // Phản hồi từ AI
    setTimeout(() => {
        let reply = analyzeAIResponse(query);
        msgContainer.innerHTML += `<div style="background: #f0eae1; padding: 10px 14px; border-radius: 12px; color: #3a070d; align-self: flex-start; max-width: 90%; line-height: 1.5; border-left: 4px solid #d4af37;"><strong>Trợ Lý AI:</strong> ${reply}</div>`;
        msgContainer.scrollTop = msgContainer.scrollHeight;
    }, 400);
}

// Bộ não xử lý thông tin và đường dẫn file chuẩn xác trong thư mục COTLOI/
function analyzeAIResponse(inputStr) {
    const q = inputStr.toLowerCase();

    // 1. Chào hỏi thông thường
    if (q.includes('hi') || q.includes('chào') || q.includes('hello') || q.includes('alo')) {
        return "Chào bạn! Mình là Trợ lý AI của <strong>Sử Việt Anh Hùng</strong>. Mình nắm rõ mọi nhân vật lịch sử, hướng dẫn cách chơi game, đăng nhập/đăng ký và giới thiệu sách sử. Bạn muốn tìm hiểu vị anh hùng nào?";
    }

    // 2. Phạm vi lịch sử của web
    if (q.includes('phạm vi') || q.includes('web có gì') || q.includes('nội dung gì') || q.includes('trang web')) {
        return "📜 <strong>Phạm vi lịch sử trên Web:</strong> Website tập trung số hóa toàn bộ lịch sử Việt Nam qua các thời kỳ lớn:<br>- Thời kỳ Dựng nước[cite: 15]<br>- Thời kỳ Bắc thuộc[cite: 17]<br>- Thời kỳ Phong kiến[cite: 16]<br>- Thời kỳ Cận & Hiện đại[cite: 18]<br>Kèm theo minigame tích điểm Hào Khí và Tủ sách sử phong phú!";
    }

    // 3. Hướng dẫn đăng nhập, đăng ký và chơi game
    if (q.includes('đăng nhập') || q.includes('đăng ký') || q.includes('tài khoản') || q.includes('chơi game') || q.includes('cách chơi') || q.includes('thăng cấp')) {
        return "🎮 <strong>Hướng dẫn sử dụng & Chơi game:</strong><br>1. <strong>Đăng ký/Đăng nhập:</strong> Bấm vào nút 'Tài khoản' góc trên bên phải để tạo tài khoản hoặc đăng nhập.<br>2. <strong>Tích điểm Hào Khí & Thăng cấp:</strong> Truy cập vào trang <em>Hồ sơ cá nhân</em> hoặc mục <em>Tủ sách sử</em> để làm trắc nghiệm lịch sử và viết đánh giá (nhận ngay +50 XP Hào Khí) để mở khóa các khung vương miện hoàng gia từ Sĩ Tử đến Đại Tướng Quân!";
    }

    // ==========================================
    // 4. TOÀN BỘ NHÂN VẬT LỊCH SỬ (ĐÚNG ĐƯỜNG DẪN THƯ MỤC COTLOI/)
    // ==========================================
    
    // --- Thời kỳ Dựng Nước ---
    if (q.includes('kinh dương vương')) {
        return `👑 <strong>Kinh Dương Vương:</strong> Thủy tổ của dân tộc Việt Nam, mở ra thời kỳ dựng nước ban sơ[cite: 15].<br><a href="./COTLOI/1kinhduongvuong.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }
    if (q.includes('vua hùng')) {
        return `👑 <strong>Vua Hùng:</strong> Các vị vua có công dựng nước Văn Lang, gây dựng cội nguồn nền văn minh lúa nước[cite: 15].<br><a href="./COTLOI/1vuahung.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }
    if (q.includes('an dương vương')) {
        return `👑 <strong>An Dương Vương (Thục Phán):</strong> Người thống nhất Âu Lạc, xây dựng Thành Cổ Loa kiên cố và gắn liền với truyền thuyết nỏ thần bắn một phát trăm tên[cite: 15].<br><a href="./COTLOI/1ADV.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }
    if (q.includes('triệu đà')) {
        return `👑 <strong>Triệu Đà:</strong> Sáng lập nước Nam Việt, có vai trò lớn trong giai đoạn giao thời Âu Lạc[cite: 15].<br><a href="./COTLOI/1TD.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }

    // --- Thời kỳ Bắc Thuộc ---
    if (q.includes('hai bà trưng') || q.includes('trưng trắc') || q.includes('trưng nhị')) {
        return `⚔️ <strong>Hai Bà Trưng:</strong> Lãnh đạo cuộc khởi nghĩa năm 40 CN, giành lại độc lập sau hơn 200 năm Bắc thuộc[cite: 17].<br><a href="./COTLOI/2HBT.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }
    if (q.includes('bà triệu') || q.includes('triệu thị trinh')) {
        return `⚔️ <strong>Bà Triệu (Triệu Thị Trinh):</strong> Nữ anh hùng phất cờ khởi nghĩa chống quân Đông Ngô năm 248[cite: 17].<br><a href="./COTLOI/2BT.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }
    if (q.includes('lý nam đế')) {
        return `⚔️ <strong>Lý Nam Đế:</strong> Sáng lập nước Vạn Xuân năm 544, khẳng định chủ quyền độc lập tự chủ[cite: 17].<br><a href="./COTLOI/2LND.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }
    if (q.includes('triệu quang phục')) {
        return `⚔️ <strong>Triệu Quang Phục:</strong> Triệu Việt Vương lừng danh với chiến thuật du kích tài tình tại đầm Dạ Trạch[cite: 17].<br><a href="./COTLOI/2TQP.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }

    // --- Thời kỳ Phong Kiến ---
    if (q.includes('ngô quyền')) {
        return `🗡️ <strong>Ngô Quyền:</strong> Chiến thắng Bạch Đằng năm 938, mở ra kỷ nguyên độc lập lâu dài cho dân tộc[cite: 16].<br><a href="./COTLOI/2NQ.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }
    if (q.includes('trần hưng đạo') || q.includes('trần quốc tuấn')) {
        return `🗡️ <strong>Trần Hưng Đạo:</strong> Vị anh hùng kiệt xuất ba lần lãnh đạo đánh bại quân Nguyên - Mông bảo vệ vẹn toàn bờ cõi[cite: 16].<br><a href="./COTLOI/3THD.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }
    if (q.includes('lê lợi')) {
        return `🗡️ <strong>Lê Lợi:</strong> Lãnh đạo khởi nghĩa Lam Sơn đánh đuổi quân Minh, lập ra nhà Hậu Lê[cite: 16].<br><a href="./COTLOI/3LL.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }
    if (q.includes('quang trung') || q.includes('nguyễn huệ')) {
        return `🗡️ <strong>Vua Quang Trung (Nguyễn Huệ):</strong> Hoàng đế áo vải thần tốc đại phá 29 vạn quân Thanh mùa xuân Kỷ Dậu 1789[cite: 16].<br><a href="./COTLOI/3QT.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }

    // --- Thời kỳ Cận & Hiện đại ---
    if (q.includes('hồ chí minh') || q.includes('bác hồ')) {
        return `⭐ <strong>Chủ tịch Hồ Chí Minh:</strong> Lãnh tụ vĩ đại khai sinh ra nước Việt Nam Dân chủ Cộng hòa năm 1945[cite: 18].<br><a href="./COTLOI/4HCM.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }
    if (q.includes('võ nguyên giáp')) {
        return `⭐ <strong>Đại tướng Võ Nguyên Giáp:</strong> Đại tướng huyền thoại trực tiếp chỉ huy chiến thắng Điện Biên Phủ lừng lẫy năm 1954[cite: 18].<br><a href="./COTLOI/5VNG.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }
    if (q.includes('nguyễn thị định')) {
        return `⭐ <strong>Nguyễn Thị Định:</strong> Nữ tướng anh hùng lãnh đạo phong trào Đồng Khởi Bến Tre vang dội[cite: 18].<br><a href="./COTLOI/5.NTD.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }
    if (q.includes('nguyễn văn trỗi')) {
        return `⭐ <strong>Liệt sĩ Nguyễn Văn Trỗi:</strong> Anh hùng liệt sĩ tuổi trẻ kiên trung, biểu tượng của lòng yêu nước bất khuất[cite: 18].<br><a href="./COTLOI/5NVT.html" style="background: #3a070d; color: #ffc107; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;"><i class="bi bi-book"></i> Xem chi tiết</a>`;
    }

    // 5. Giới thiệu sách lịch sử nổi tiếng
    if (q.includes('sách') || q.includes('đọc sách') || q.includes('tài liệu') || q.includes('tủ sách')) {
        return "📚 <strong>Một số cuốn sách lịch sử nổi tiếng:</strong><br>- <em>Đại Việt Sử Ký Toàn Thư</em> (Bộ chính sử kinh điển từ thời khởi thủy đến nhà Lê).<br>- <em>Lược Khảo Lịch Sử Việt Nam</em>.<br>- <em>Việt Nam Sử Lược</em> của tác giả Trần Trọng Kim.<br>👉 Bạn có thể ghé mục <strong>Tủ Sách Sử</strong> trên website để đọc thêm và viết đánh giá nhận điểm Hào Khí nhé!";
    }

    // 6. Những câu hỏi ngoài phạm vi -> Báo chưa nâng cấp
    if (q.includes('thời tiết') || q.includes('bóng đá') || q.includes('toán học') || q.includes('lập trình') || q.includes('code') || q.includes('nhạc') || q.includes('phim') || q.includes('bitcoin') || q.includes('ai')) {
        return "🤖 Tính năng này <strong>chưa được nâng cấp</strong> trong phiên bản hiện tại! Mình hiện chỉ hỗ trợ giải đáp về lịch sử Việt Nam, giới thiệu nhân vật, sách sử và hướng dẫn sử dụng web <em>Sử Việt Anh Hùng</em> thôi nhé.";
    }

    // Phản hồi mặc định khi không khớp từ khóa
    return "Cảm ơn câu hỏi của bạn! Mình là Trợ lý AI chuyên về lịch sử Việt Nam trong web <strong>Sử Việt Anh Hùng</strong>. Bạn có thể hỏi về các nhân vật như <em>Vua Hùng, An Dương Vương, Hai Bà Trưng, Ngô Quyền, Trần Hưng Đạo, Bác Hồ, Võ Nguyên Giáp</em>... hoặc hỏi cách chơi game, đăng nhập và tìm sách sử nhé!";
}