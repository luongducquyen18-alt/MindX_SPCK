    <!-- 5. PHẦN LIÊN HỆ / GÓP Ý (ĐÃ GẮN ID ĐỂ NÚT NAV DI CHUYỂN TỚI) -->
    <section class="contact-section-premium" id="lien-he">
        <div class="container">
            <div class="text-center contact-title-box">
                <h2>Liên Hệ & Góp Ý Tư Liệu</h2>
                <p>Mọi đóng góp, đính chính hoặc đề xuất bổ sung nguồn sử liệu quý giá từ bạn luôn là mảnh ghép quan trọng để chúng tôi hoàn thiện không gian sử học này.</p>
            </div>
            
            <div class="row g-4">
                <div class="col-lg-7">
                    <form class="contact-glass-form">
                        <div class="row">
                            <div class="col-md-6 form-group-custom">
                                <label>Họ và Tên</label>
                                <input type="text" class="form-control" placeholder="Nguyễn Văn A" required>
                            </div>
                            <div class="col-md-6 form-group-custom">
                                <label>Địa chỉ Email</label>
                                <input type="email" class="form-control" placeholder="name@example.com" required>
                            </div>
                        </div>
                        <div class="form-group-custom">
                            <label>Tiêu đề góp ý</label>
                            <input type="text" class="form-control" placeholder="Đóng góp về thời kỳ nhà Trần..." required>
                        </div>
                        <div class="form-group-custom">
                            <label>Nội dung chi tiết</label>
                            <textarea class="form-control" rows="5" placeholder="Nhập lời nhắn hoặc nguồn tư liệu cần đính chính tại đây..." required></textarea>
                        </div>
                        <button type="submit" class="btn-send-feedback">✉ GỬI THƯ GÓP Ý</button>
                    </form>
                </div>

                <div class="col-lg-5">
                    <div class="contact-info-map-box">
                        <div>
                            <div class="info-item-row">
                                <div class="info-icon">📍</div>
                                <div>
                                    <h5>Không Gian Số</h5>
                                    <p>Dự án số hóa cộng đồng Sử Việt Anh Hùng, Hà Nội, Việt Nam.</p>
                                </div>
                            </div>
                            <div class="info-item-row">
                                <div class="info-icon">📧</div>
                                <div>
                                    <h5>Thư Điện Tử</h5>
                                    <p>gopy@suvietanhhung.vn<br>contact@suvietanhhung.vn</p>
                                </div>
                            </div>
                        </div>

                        <div class="mock-map-frame">
                            🗺 KHÔNG GIAN BẢN ĐỒ SỐ SỬ VIỆT<br>
                            <span class="text-secondary small">Hệ thống đang tích hợp bản đồ định vị di tích lịch sử toàn quốc.</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>





    CSS 
    
        /* ================= PHẦN LIÊN HỆ & GÓP Ý ================= */
        .contact-section-premium {
            padding: 90px 0;
            background: #f4f1ea;
            border-top: 1px solid #e1dbcd;
            /* Thiết lập khoảng cách bù để menu ghim không che mất tiêu đề khi nhảy đến */
            scroll-margin-top: 50px; 
        }

        .contact-title-box h2 {
            font-family: 'Playfair Display', serif;
            font-size: 36px;
            font-weight: 700;
            color: #3a070d;
            margin-bottom: 15px;
        }

        .contact-title-box p {
            color: #666;
            max-width: 600px;
            margin: 0 auto 50px auto;
            font-size: 15px;
        }

        .contact-glass-form {
            background: #ffffff;
            padding: 40px;
            border-radius: 24px;
            border: 1px solid #e1dbcd;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03);
        }

        .form-group-custom {
            margin-bottom: 20px;
        }

        .form-group-custom label {
            font-size: 13.5px;
            font-weight: 600;
            color: #3a070d;
            margin-bottom: 8px;
            display: block;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .form-group-custom .form-control {
            background: #fdfaf4;
            border: 1px solid #dcd5c7;
            border-radius: 12px;
            padding: 14px 18px;
            color: #333;
            font-size: 14.5px;
            transition: all 0.3s;
        }

        .form-group-custom .form-control:focus {
            background: #ffffff;
            border-color: #a81c24;
            box-shadow: 0 0 0 3px rgba(168, 28, 36, 0.1);
            outline: none;
        }

        .btn-send-feedback {
            background: #3a070d;
            color: #ffc107;
            border: none;
            width: 100%;
            padding: 15px;
            border-radius: 12px;
            font-weight: 600;
            font-size: 16px;
            letter-spacing: 0.5px;
            transition: all 0.3s;
            box-shadow: 0 4px 15px rgba(58, 7, 13, 0.2);
        }

        .btn-send-feedback:hover {
            background: #a81c24;
            color: white;
            transform: translateY(-2px);
        }

        .contact-info-map-box {
            background: #11161b;
            color: #e2ded5;
            padding: 45px;
            border-radius: 24px;
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            box-shadow: 0 15px 35px rgba(17, 22, 27, 0.15);
        }

        .info-item-row {
            display: flex;
            align-items: flex-start;
            gap: 15px;
            margin-bottom: 30px;
        }

        .info-item-row .info-icon {
            font-size: 24px;
            color: #ffc107;
        }

        .info-item-row h5 {
            font-family: 'Playfair Display', serif;
            font-size: 18px;
            color: #ffffff;
            margin-bottom: 5px;
        }

        .info-item-row p {
            margin: 0;
            color: #a0a5ad;
            font-size: 14px;
        }

        .mock-map-frame {
            background: rgba(255, 255, 255, 0.05);
            border: 1px dashed rgba(255,255,255,0.15);
            border-radius: 16px;
            padding: 20px;
            text-align: center;
            font-style: italic;
            color: #ffc107;
            font-size: 13px;
        }


