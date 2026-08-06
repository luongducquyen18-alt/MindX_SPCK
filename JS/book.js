

function timKiem() {
    // 1. Lấy chữ người dùng nhập vào ô tìm kiếm
    var tuKhoa = document.getElementById("inputSearch").value.toLowerCase();

    // 2. Lấy tất cả các cuốn sách
    var danhSachSach = document.getElementsByClassName("book-item");

    // 3. Duyệt qua từng cuốn sách để kiểm tra
    for (var i = 0; i < danhSachSach.length; i++) {
        var tenSach = danhSachSach[i].querySelector(".book-title").innerText.toLowerCase();
        var tacGia = danhSachSach[i].querySelector(".book-author").innerText.toLowerCase();

        // Nếu tên sách hoặc tác giả có chứa từ khóa thì hiện, không thì ẩn
        if (tenSach.includes(tuKhoa) || tacGia.includes(tuKhoa)) {
            danhSachSach[i].style.display = "";
        } else {
            danhSachSach[i].style.display = "none";
        }
    }
}

// Gắn sự kiện khi bấm nút Tìm Kiếm
document.getElementById("btnSearch").onclick = timKiem;

// Gắn sự kiện khi gõ phím vào ô input (gõ đến đâu tìm đến đó)
document.getElementById("inputSearch").oninput = timKiem;



// =========================================================
// 1. KHO DỮ LIỆU THÔNG TIN CHÍNH XÁC CHO 20 CUỐN SÁCH
// =========================================================
const booksData = {
    1: { nxb: "NXB Khoa Học Xã Hội", namXB: "2018", desc: "Đại Việt Sử Ký Toàn Thư do Ngô Sĩ Liên biên soạn. Tác phẩm ghi lại trọn vẹn tiến trình lịch sử nước Việt từ truyền thuyết Hồng Bàng đến triều nhà Hậu Lê." },
    2: { nxb: "NXB Kim Đồng", namXB: "2021", desc: "Tác phẩm văn học lịch sử khắc họa hình tượng Trần Quốc Toản căm thù giặc bóp nát quả cam, chiêu binh mãi mã giương cờ 'Phá cường địch báo hoàng ân'." },
    3: { nxb: "NXB Trẻ", namXB: "2023", desc: "Bộ tranh truyện màu sinh động tái hiện các mốc lịch sử lớn của dân tộc từ thuở lập quốc của vua Hùng tới thời kỳ hiện đại." },
    4: { nxb: "NXB Văn Học", namXB: "2020", desc: "Tác phẩm đặt nền móng cho phương pháp viết lịch sử hiện đại bằng chữ quốc ngữ của Trần Trọng Kim từ thượng cổ đến cận đại." },
    5: { nxb: "NXB Thế Giới", namXB: "2016", desc: "Công trình nghiên cứu toàn diện của GS. Lê Thành Khôi viết về lịch sử nước nhà từ buổi đầu khai nguyên đến giữa thế kỷ XX." },
    6: { nxb: "NXB Giáo Dục Việt Nam", namXB: "2019", desc: "Tập hợp những câu chuyện truyền khẩu dân gian đầy tự hào về thời kỳ dựng nước vương triều Văn Lang và 18 đời Hùng Vương." },
    7: { nxb: "NXB Nhã Nam", namXB: "2022", desc: "Công trình khảo cứu tư liệu cổ chuyên sâu khám phá quá trình sinh thành, phát triển và chuẩn hóa của chữ Quốc ngữ qua hơn 3 thế kỷ." },
    8: { nxb: "NXB Trẻ", namXB: "2019", desc: "Hồi ký vô cùng xúc động của Vũ Kỳ - Thư ký riêng của Bác Hồ ghi lại những ngày Bác cẩn trọng viết bản Di chúc lịch sử." },
    9: { nxb: "NXB Tổng Hợp TP.HCM", namXB: "2017", desc: "Tài liệu ghi chép chi tiết về cuộc hành trình mở đất phương Nam kiên cường, vượt qua gian khổ của thế hệ lưu dân Việt." },
    10: { nxb: "NXB Giáo Dục Việt Nam", namXB: "2015", desc: "Tập hợp chân dung, chiến tích mưu lược kiệt xuất của các danh tướng, nhà quân sự kiệt xuất Việt Nam qua các triều đại phong kiến." },
    11: { nxb: "NXB Hà Nội", namXB: "2021", desc: "Tập nhật ký, ghi chép điều tra địa lý nhân văn rộng lớn vùng Thuận Hóa, Quảng Nam thời chúa Nguyễn do Lê Quý Đôn soạn thảo." },
    12: { nxb: "NXB Giáo Dục Việt Nam", namXB: "2008", desc: "Bộ sách sử đồ sộ biên soạn dưới chỉ đạo trực tiếp của triều đình nhà Nguyễn, phản ánh khách quan toàn diện dòng chảy lịch sử." },
    13: { nxb: "NXB Văn Học", namXB: "2018", desc: "Tiểu thuyết dã sử bi tráng tái hiện sự trỗi dậy lẫy lừng của anh em Tây Sơn và vương triều Quang Trung đại phá 29 vạn quân Thanh." },
    14: { nxb: "NXB Kim Đồng", namXB: "2022", desc: "Kể chuyện cuộc đời vị Thái úy Lý Thường Kiệt lừng danh cùng bài thơ thần Nam Quốc Sơn Hà bằng các khung tranh minh họa nghệ thuật." },
    15: { nxb: "NXB Văn Học", namXB: "2018", desc: "Cuốn tiểu thuyết lịch sử dựng lại cuộc khởi nghĩa Lam Sơn rực lửa kéo dài suốt 10 năm gian khổ chống quân Minh của Lê Lợi." },
    16: { nxb: "NXB Quân Đội Nhân Dân", namXB: "2014", desc: "Hồi ký chi tiết của Đại tướng Võ Nguyên Giáp về chiến dịch Điện Biên Phủ lừng lẫy năm châu, chấn động địa cầu." },
    17: { nxb: "NXB Chính Trị Quốc Gia", namXB: "2020", desc: "Công trình phân tích chuyên sâu về tổ chức hành chính, quân sự huy hoàng cùng Hào khí Đông A ba lần đại thắng Mông - Nguyên thời nhà Trần." },
    18: { nxb: "NXB Văn Hóa Thông Tin", namXB: "2016", desc: "Sách khảo luận rộng lớn về các phong tục, lễ hội, tín ngưỡng và tinh hoa nghệ thuật dân gian lâu đời thấm đẫm trong cộng đồng làng xã." },
    19: { nxb: "NXB Kim Đồng", namXB: "2023", desc: "Tác phẩm tiểu thuyết lịch sử xuất sắc của Sơn Tùng khắc họa tuổi thơ và thời thanh xuân của Bác Hồ trước khi ra đi tìm đường cứu nước." },
    20: { nxb: "NXB Giáo Dục Việt Nam", namXB: "2007", desc: "Bộ biên niên sử chính thức đồ sộ nhất của triều đình nhà Nguyễn ghi chép lịch sử các đời chúa, vua và khẳng định chủ quyền lãnh thổ." }
};

// =========================================================
// 2. QUẢN LÝ MẢNG GIỎ HÀNG VÀ MODAL
// =========================================================
let gioHang = [];
let currentPrice = 0;
let checkoutModal, cartModal;

document.addEventListener("DOMContentLoaded", function () {
    const modalElement = document.getElementById('checkoutModal');
    if (modalElement) checkoutModal = new bootstrap.Modal(modalElement);

    const cartModalElement = document.getElementById('cartModal');
    if (cartModalElement) cartModal = new bootstrap.Modal(cartModalElement);

    // A. TÌM KIẾM SÁCH
    const inputSearch = document.getElementById("inputSearch");
    const btnSearch = document.getElementById("btnSearch");

    function timKiem() {
        const tuKhoa = inputSearch.value.toLowerCase().trim();
        document.querySelectorAll(".book-item").forEach(item => {
            const tenSach = item.querySelector(".book-title").innerText.toLowerCase();
            const tacGia = item.querySelector(".book-author").innerText.toLowerCase();
            item.style.display = (tenSach.includes(tuKhoa) || tacGia.includes(tuKhoa)) ? "" : "none";
        });
    }

    if (inputSearch) inputSearch.addEventListener("input", timKiem);
    if (btnSearch) btnSearch.addEventListener("click", timKiem);

    // B. MỞ MODAL CHI TIẾT SÁCH KHI BẤM "MUA NGAY"
    document.querySelectorAll('.btn-buy').forEach(button => {
        button.addEventListener('click', function () {
            const bookId = this.getAttribute('data-book-id');
            const card = this.closest('.book-card');

            const title = card.querySelector('.book-title').innerText;
            const author = card.querySelector('.book-author').innerText;
            const tag = card.querySelector('.book-tag').innerText;
            const imgSrc = card.querySelector('.book-img-box img').src;
            const priceText = card.querySelector('.book-price').innerText;

            currentPrice = parseInt(priceText.replace(/\D/g, '')) || 0;

            document.getElementById('previewBookImg').src = imgSrc;
            document.getElementById('previewBookTag').innerText = tag;
            document.getElementById('previewBookTitle').innerText = title;
            document.getElementById('previewBookAuthor').innerText = author;
            document.getElementById('previewBookPrice').innerText = priceText;

            const info = booksData[bookId] || { nxb: "NXB Giáo Dục", namXB: "2022", desc: "Đang cập nhật..." };
            if (document.getElementById('previewBookPublisher')) document.getElementById('previewBookPublisher').innerText = info.nxb;
            if (document.getElementById('previewBookYear')) document.getElementById('previewBookYear').innerText = info.namXB;
            if (document.getElementById('previewBookDesc')) document.getElementById('previewBookDesc').innerText = info.desc;

            document.getElementById('inputQuantity').value = 1;
            document.getElementById('paymentMethod').value = "COD";
            document.getElementById('qrSection').style.display = "none";
            updateTotal();

            checkoutModal.show();
        });
    });

    // C. BẤM "THÊM VÀO GIỎ HÀNG" TRONG MODAL CHI TIẾT
    const btnAddToCart = document.getElementById('btnAddToCart');
    if (btnAddToCart) {
        btnAddToCart.addEventListener('click', function () {
            const tenSach = document.getElementById('previewBookTitle').innerText;
            const soLuong = parseInt(document.getElementById('inputQuantity').value) || 1;

            // Thêm vào mảng giỏ hàng
            themVaoGioHang(tenSach, currentPrice, soLuong);

            // Đóng Modal chi tiết và mở ngay Modal Giỏ Hàng
            checkoutModal.hide();
            hienThiBangGioHang();
            cartModal.show();
        });
    }

    // D. BẤM GIỎ HÀNG NỔI GÓC DƯỚI -> MỞ NGAY POPUP BẢNG GIỎ HÀNG
    const btnFloatingCart = document.getElementById('btnFloatingCart');
    if (btnFloatingCart) {
        btnFloatingCart.addEventListener('click', function () {
            hienThiBangGioHang();
            cartModal.show();
        });
    }

    // E. BẤM "TIẾN HÀNH THANH TOÁN" TỪ MODAL GIỎ HÀNG
    const btnGoToCheckout = document.getElementById('btnGoToCheckout');
    if (btnGoToCheckout) {
        btnGoToCheckout.addEventListener('click', function () {
            if (gioHang.length === 0) {
                alert("⚠️ Giỏ hàng của bạn đang trống! Vui lòng chọn sách trước.");
                return;
            }
            cartModal.hide();
            checkoutModal.show();
        });
    }

    // F. CHỌN PHƯƠNG THỨC THANH TOÁN (BẬT/TẮT MÃ QR)
    const paymentSelect = document.getElementById('paymentMethod');
    const qrSection = document.getElementById('qrSection');
    if (paymentSelect && qrSection) {
        paymentSelect.addEventListener('change', function () {
            qrSection.style.display = (this.value === 'BANK') ? 'block' : 'none';
        });
    }

    // G. TĂNG / GIẢM SỐ LƯỢNG KHI XEM MODAL CHI TIẾT
    const btnMinus = document.getElementById('btnMinus');
    const btnPlus = document.getElementById('btnPlus');

    if (btnMinus) {
        btnMinus.addEventListener('click', function () {
            const input = document.getElementById('inputQuantity');
            let val = parseInt(input.value) || 1;
            if (val > 1) {
                input.value = val - 1;
                updateTotal();
            }
        });
    }

    if (btnPlus) {
        btnPlus.addEventListener('click', function () {
            const input = document.getElementById('inputQuantity');
            let val = parseInt(input.value) || 1;
            input.value = val + 1;
            updateTotal();
        });
    }

    // H. XÁC NHẬN ĐẶT MUA (THANH TOÁN) -> LƯU VÀO LOCALSTORAGE
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const customerName = document.getElementById('customerName').value.trim();
            const customerPhone = document.getElementById('customerPhone').value.trim();
            const customerAddress = document.getElementById('customerAddress').value.trim();
            const pSelect = document.getElementById('paymentMethod');
            const paymentText = pSelect.options[pSelect.selectedIndex].text;

            // Tính tổng giá trị đơn
            let tongTienVal = 0;
            if (gioHang.length > 0) {
                tongTienVal = gioHang.reduce((sum, item) => sum + (item.donGia * item.soLuong), 0);
            } else {
                const quantity = parseInt(document.getElementById('inputQuantity').value) || 1;
                tongTienVal = currentPrice * quantity;
            }

            const donHangMoi = {
                maDon: "DH" + Math.floor(Math.random() * 89999 + 10000),
                danhSachSach: gioHang.length > 0 ? gioHang : [{ tenSach: document.getElementById('previewBookTitle').innerText, soLuong: 1 }],
                tongTien: tongTienVal.toLocaleString('vi-VN') + "đ",
                nguoiNhan: customerName,
                sdt: customerPhone,
                diaChi: customerAddress,
                phuongThucThanhToan: paymentText,
                ngayDat: new Date().toLocaleString('vi-VN')
            };

            // Lưu vào LocalStorage
            const dsDonHang = JSON.parse(localStorage.getItem('DANH_SACH_DON_HANG')) || [];
            dsDonHang.push(donHangMoi);
            localStorage.setItem('DANH_SACH_DON_HANG', JSON.stringify(dsDonHang));

            alert(`🎉 ĐẶT MUA SÁCH THÀNH CÔNG!\n\n` +
                `🔖 Mã đơn: ${donHangMoi.maDon}\n` +
                `💰 Tổng thanh toán: ${donHangMoi.tongTien}\n` +
                `💳 Hình thức: ${paymentText}\n` +
                `👤 Người nhận: ${customerName}\n` +
                `📞 Số điện thoại: ${customerPhone}\n` +
                `📍 Địa chỉ giao: ${customerAddress}`);

            // Reset giỏ hàng
            gioHang = [];
            capNhatSoLuongCartBadge();
            checkoutModal.hide();
            orderForm.reset();
        });
    }
});

// =========================================================
// 3. CÁC HÀM XỬ LÝ GIỎ HÀNG
// =========================================================

// Thêm sản phẩm vào mảng giỏ hàng
function themVaoGioHang(tenSach, donGia, soLuong) {
    let tonTai = false;
    for (let i = 0; i < gioHang.length; i++) {
        if (gioHang[i].tenSach === tenSach) {
            gioHang[i].soLuong += soLuong;
            tonTai = true;
            break;
        }
    }
    if (!tonTai) {
        gioHang.push({ tenSach: tenSach, donGia: donGia, soLuong: soLuong });
    }
    capNhatSoLuongCartBadge();
}

// Cập nhật số hiển thị màu vàng trên icon giỏ hàng nổi
function capNhatSoLuongCartBadge() {
    let tongSoLuong = gioHang.reduce((sum, item) => sum + item.soLuong, 0);
    const cartBadge = document.getElementById('cartBadgeCount');
    if (cartBadge) cartBadge.innerText = tongSoLuong;
}

// Vẽ dữ liệu danh sách sản phẩm ra Modal Giỏ Hàng
function hienThiBangGioHang() {
    const tbody = document.getElementById('cartTableBody');
    const totalMoneyElem = document.getElementById('cartTotalMoney');
    if (!tbody) return;

    tbody.innerHTML = '';
    let tongTien = 0;

    if (gioHang.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-muted py-4">Giỏ hàng của bạn đang trống!</td></tr>';
    } else {
        gioHang.forEach((item, index) => {
            const thanhTien = item.donGia * item.soLuong;
            tongTien += thanhTien;

            tbody.innerHTML += `
                <tr>
                    <td class="text-start fw-bold">${item.tenSach}</td>
                    <td>${item.donGia.toLocaleString('vi-VN')}đ</td>
                    <td>${item.soLuong}</td>
                    <td class="text-danger fw-bold">${thanhTien.toLocaleString('vi-VN')}đ</td>
                    <td>
                        <button type="button" class="btn btn-sm btn-outline-danger" onclick="xoaKhoiGioHang(${index})">Xóa</button>
                    </td>
                </tr>
            `;
        });
    }

    if (totalMoneyElem) {
        totalMoneyElem.innerText = tongTien.toLocaleString('vi-VN') + 'đ';
    }
}

// Hàm xóa từng sách trong giỏ
function xoaKhoiGioHang(index) {
    gioHang.splice(index, 1);
    capNhatSoLuongCartBadge();
    hienThiBangGioHang();
}

// Hàm tính lại tổng tiền từng cuốn
function updateTotal() {
    const inputQuantity = document.getElementById('inputQuantity');
    const totalPayment = document.getElementById('totalPayment');

    if (inputQuantity && totalPayment) {
        const quantity = parseInt(inputQuantity.value) || 1;
        const total = currentPrice * quantity;
        totalPayment.innerText = total.toLocaleString('vi-VN') + 'đ';
    }
}