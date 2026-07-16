
// Hàm mở video khi người dùng bấm nút Play 
function moVideo(linkYoutube, tieuDe) {
    // 1. Lấy khung iframe và tiêu đề bằng ID đơn giản
    var khungVideo = document.getElementById ("videoIframe");
    var khungTieuDe = document.getElementById("videoModalLabel");

    // 2. Cắt mã ID của video từ đường dẫn Youtube truyền vào
    var videoId = linkYoutube.split("v=")[1];
    
    // Nếu link có chứa ký tự & (ví dụ &t=8s) thì cắt bỏ đoạn đuôi đi
    if(videoId.includes("&")) {
        videoId = videoId.split("&")[0];
    }

    // 3. Đổi nguồn iframe thành link nhúng Embed kèm tự động phát (autoplay)
    khungVideo.src = "https://www.youtube.com/embed/" + videoId + "?autoplay=1";
    
    // 4. Đổi chữ trên tiêu đề Pop-up thành tên nhân vật tương ứng
    khungTieuDe.innerText = tieuDe;
}

// Hàm tắt video khi người dùng bấm nút Đóng (X) hoặc bấm ra ngoài Pop-up
function tatVideo() {
    var khungVideo = document.getElementById("videoIframe");
    // Xóa link đi để video không tự chạy ngầm/phát ra tiếng nữa
    khungVideo.src = "";
}