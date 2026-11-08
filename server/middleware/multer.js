const multer = require("multer");

// Lưu file tạm vào thư mục uploads/ trước khi đẩy lên Cloudinary
const upload = multer({ dest: "uploads/" });

module.exports = upload;
