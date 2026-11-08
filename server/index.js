require("dotenv").config();
const fs = require("fs");
const express = require("express");
const cors = require("cors");
const upload = require("./middleware/multer");
const cloudinary = require("./utils/cloudinary");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Gửi POST request tới /upload để upload ảnh");
});

app.post("/upload", upload.single("image"), (req, res) => {
  cloudinary.uploader.upload(req.file.path, (error, result) => {
    fs.unlink(req.file.path, () => {}); // xoá file tạm sau khi đã upload xong

    if (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: "Upload ảnh thất bại" });
    }

    res.status(200).json({ success: true, data: result });
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server chạy tại http://localhost:${PORT}`));
