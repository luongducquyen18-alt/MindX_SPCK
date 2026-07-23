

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
// QUẢN LÝ ĐƠN HÀNG & THANH TOÁN (DÀNH CHO BÁO CÁO MÔN HỌC)
// =========================================================

// Biến lưu thông tin đơn hàng
let tenSach = "";
let giaSach = 0;
let soLuong = 1;
let coSanPhamTrongGio = false; // Cờ kiểm tra giỏ có hàng chưa

// 1. POP-UP GIỚI THIỆU: Bấm "🛒 Mua ngay" ở mỗi cuốn sách
document.querySelectorAll('.btn-buy').forEach(function(nut) {
    nut.onclick = function() {
        let card = this.closest('.book-card');
        
        // Lấy thông tin từ HTML
        tenSach = card.querySelector('.book-title').innerText;
        let giaText = card.querySelector('.book-price').innerText;
        giaSach = parseInt(giaText.replace(/\D/g, '')) || 100000;

        // Điền dữ liệu vào Pop-up Giới thiệu
        document.getElementById('detailBookName').innerText = tenSach;
        document.getElementById('detailPrice').innerText = giaText;
        document.getElementById('detailImg').src = card.querySelector('img').src;
        document.getElementById('detailQty').value = 1;

        // Mở Pop-up Chi tiết
        new bootstrap.Modal('#bookDetailModal').show();
    };
});

// Hàm hỗ trợ cập nhật dữ liệu hiển thị trong Giỏ hàng
function capNhatGiaoDienGioHang() {
    let tongTien = giaSach * soLuong;
    
    if (coSanPhamTrongGio) {
        document.getElementById('cartBody').innerHTML = `
            <tr>
                <td><b>${tenSach}</b></td>
                <td>${giaSach.toLocaleString()}đ</td>
                <td><b>${soLuong}</b></td>
                <td class="text-danger fw-bold">${tongTien.toLocaleString()}đ</td>
                <td><button class="btn btn-sm btn-danger" onclick="xoaGioHang()">Xóa</button></td>
            </tr>
        `;
        document.getElementById('cartTotal').innerText = tongTien.toLocaleString() + 'đ';
    } else {
        document.getElementById('cartBody').innerHTML = `<tr><td colspan="5" class="text-center text-muted">Giỏ hàng đang trống!</td></tr>`;
        document.getElementById('cartTotal').innerText = '0đ';
    }
}

// Hàm xóa giỏ hàng
function xoaGioHang() {
    coSanPhamTrongGio = false;
    document.getElementById('cartBadge').innerText = '0';
    capNhatGiaoDienGioHang();
}

// 2. BẤM "THÊM VÀO GIỎ" TRONG POP-UP
document.getElementById('btnAddCart').onclick = function() {
    soLuong = parseInt(document.getElementById('detailQty').value) || 1;
    coSanPhamTrongGio = true;
    
    // Cập nhật số 1 lên nút Giỏ hàng nổi góc dưới
    document.getElementById('cartBadge').innerText = soLuong;
    
    alert("✅ Đã thêm sách vào giỏ hàng!");
    bootstrap.Modal.getInstance('#bookDetailModal').hide();
};

// 3. BẤM  MUA NGAY TRONG POP-UP -> MỞ LUÔN GIỎ HÀNG
document.getElementById('btnBuyNow').onclick = function() {
    soLuong = parseInt(document.getElementById('detailQty').value) || 1;
    coSanPhamTrongGio = true;
    
    document.getElementById('cartBadge').innerText = soLuong;
    bootstrap.Modal.getInstance('#bookDetailModal').hide();

    moGioHang();
};

// 4. BẤM VÀO NÚT GIỎ HÀNG NỔI Ở GÓC DƯỚI MÀN HÌNH
document.getElementById('btnOpenCart').onclick = moGioHang;

function moGioHang() {
    
    document.getElementById('stepCart').style.display = 'block';
    document.getElementById('stepCheckout').style.display = 'none';
    document.getElementById('stepSuccess').style.display = 'none';

    capNhatGiaoDienGioHang();
    
    new bootstrap.Modal('#cartModal').show();
}

// 5. CHUYỂN SANG ĐIỀN ĐỊA CHỈ & THANH TOÁN
document.getElementById('btnNext').onclick = function() {
    if (!coSanPhamTrongGio) {
        alert("⚠️ Giỏ hàng của bạn đang trống!");
        return;
    }
    document.getElementById('stepCart').style.display = 'none';
    document.getElementById('stepCheckout').style.display = 'block';
};

// Nút Quay lại giỏ hàng từ trang nhập địa chỉ
document.getElementById('btnBack').onclick = function() {
    document.getElementById('stepCheckout').style.display = 'none';
    document.getElementById('stepCart').style.display = 'block';
};

// 6. XÁC NHẬN ĐẶT HÀNG 
document.getElementById('payForm').onsubmit = function(e) {
    e.preventDefault(); // Không reload lại trang

    let tenKH = document.getElementById('custName').value;
    let sdtKH = document.getElementById('custPhone').value;
    let diaChi = document.getElementById('custAddr').value;

    // Hiện màn hình báo Đặt hàng thành công
    document.getElementById('stepCheckout').style.display = 'none';
    document.getElementById('stepSuccess').style.display = 'block';

    document.getElementById('successText').innerHTML = `
        <b>Cảm ơn ${tenKH} (${sdtKH})!</b><br>
        Đơn hàng <b>${tenSach}</b> (x${soLuong}) sẽ được giao đến:<br>
        <i>${diaChi}</i>
    `;

    // Reset giỏ hàng về 0 sau khi mua xong
    coSanPhamTrongGio = false;
    document.getElementById('cartBadge').innerText = '0';
};