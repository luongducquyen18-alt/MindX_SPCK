# Server

Server trung gian duy nhất 1 việc: nhận ảnh từ client, upload lên Cloudinary,
trả về URL ảnh. Không lưu database, không xử lý đăng nhập/đơn hàng - những cái
đó client gọi thẳng Firebase, không qua server này.

## Cài đặt

```bash
cd server
npm install
```

## Cấu hình

Tạo file `.env` (copy từ `.env.example`), điền thông tin lấy từ Cloudinary
Console → Settings → API Keys:

```
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
PORT=3000
```

## Chạy server

```bash
npm run dev     # dùng nodemon, tự restart mỗi khi sửa code trong server/
npm start        # chạy 1 lần bằng node, không tự restart
```

Thấy log `Server chạy tại http://localhost:3000` là chạy thành công. Phải để
cửa sổ này chạy song song khi test upload ảnh ở trang admin (`product-form.html`).

## API

**POST `/upload`** - multipart/form-data, field tên `image` là file ảnh.

Response thành công:
```json
{ "success": true, "data": { "secure_url": "https://res.cloudinary.com/...", ... } }
```

Response lỗi:
```json
{ "success": false, "message": "Upload ảnh thất bại" }
```
