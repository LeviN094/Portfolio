<!-- 💡 Giải thích cách hoạt động (để Copilot hiểu sâu hơn):
Cấu trúc DOM hai lớp: Chúng ta tạo một phần tử magnifier (hình tròn, có viền, điểm sáng và backdrop-filter: blur). Bên trong nó, chúng ta tạo một phần tử con magnifier-content-wrapper.

Kỹ thuật "Phóng to giả": Bằng JavaScript, chúng ta clone (sao chép) toàn bộ phần nội dung gốc (contentOriginal) và đặt nó vào magnifier-content-wrapper dưới tên contentZoomed.

Căn chỉnh quang học chính xác: Đây là phần quan trọng nhất của JS. Khi chuột di chuyển, chúng ta di chuyển kính lúp tới vị trí đó. ĐỒNG THỜI, chúng ta di chuyển nội dung được phóng to bên trong kính lúp ngược lại với tốc độ nhân với tỉ lệ phóng to. Điều này làm cho phần nội dung phóng to luôn căn chỉnh chính xác với phần nội dung thực sự nằm bên dưới kính lúp, tạo cảm giác như một ống kính quang học đang phóng to nó.

Hiệu ứng thủy tinh mờ (Glassmorphism): Chúng ta sử dụng backdrop-filter: blur(10px) để làm mờ nền bên dưới kính lúp, kết hợp với viền mờ sáng, bóng mờ nội bộ và một điểm sáng nổi bật (::before) để tạo giao diện như một khối kính đặc. -->

<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hiệu Ứng Kính Lúp Thủy Tinh (Glassmorphic Magnifier)</title>
    <style>
        /* --- 1. Reset và Phong Cách Nền Cơ Bản --- */
        * { box-sizing: border-radius; margin: 0; padding: 0; }
        body { margin: 0; }

        /* Nền với mẫu lưới chấm (giống trong ảnh) */
        .page-background {
            width: 100vw;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            overflow: hidden;
            background-color: #4c39ca; /* Màu nền xanh lam */
            /* Tạo mẫu lưới chấm bằng CSS gradient */
            background-image: radial-gradient(#6152da 1px, transparent 1px);
            background-size: 30px 30px;
        }

        /* Container chính chứa nội dung và kính lúp */
        .container {
            position: relative;
            width: 80%;
            max-width: 1000px;
            display: flex;
            flex-direction: column;
            gap: 40px;
            padding: 50px;
            cursor: none; /* Ẩn con trỏ chuột mặc định */
        }

        /* --- 2. Phong Cách Thẻ Nội Dung (Cards) --- */
        .card {
            background-color: #7b6be7; /* Màu thẻ */
            color: #eceaff; /* Màu chữ */
            padding: 30px;
            border-radius: 20px;
            /* Hiệu ứng bóng đổ mờ nhẹ (glassmorphism) */
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .card h3 {
            font-size: 2rem;
            margin-bottom: 15px;
            font-weight: 700;
        }

        .card p {
            font-size: 1.1rem;
            line-height: 1.6;
            opacity: 0.9;
        }

        /* --- 3. Phong Cách Kính Lúp (The Magnifier) --- */
        .magnifier {
            position: absolute;
            width: 180px;  /* Kích thước kính lúp */
            height: 180px;
            border-radius: 50%;
            pointer-events: none; /* Cho phép sự kiện chuột đi xuyên qua */
            overflow: hidden; /* Cắt nội dung được phóng to */
            /* Hiệu ứng mờ nền (quan trọng nhất cho hiệu ứng thủy tinh) */
            backdrop-filter: blur(10px);

            /* Tạo giao diện thủy tinh bằng viền và bóng phức tạp */
            border: 2px solid rgba(255, 255, 255, 0.4); /* Viền sáng mờ */
            /* Bóng mờ bên trong và bóng nổi bên ngoài */
            box-shadow:
                inset 0 0 20px rgba(255, 255, 255, 0.3), /* Halo nội bộ */
                0 10px 40px rgba(0, 0, 0, 0.4);      /* Bóng nổi */

            display: none; /* Ẩn mặc định, hiển thị khi chuột vào */
            transition: opacity 0.2s; /* Hiệu ứng mờ dần */
            z-index: 100;
        }

        /* Điểm sáng nổi bật (Highlight) ở trên cùng bên trái */
        .magnifier::before {
            content: '';
            position: absolute;
            top: 20px;
            left: 20px;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.6), transparent);
            filter: blur(15px); /* Làm mờ điểm sáng */
        }

        /* Container phụ bên trong kính lúp để chứa nội dung được phóng to */
        .magnifier-content-wrapper {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }

        /* Bản sao được phóng to của nội dung */
        .content-zoomed {
            position: absolute;
            /* Cần scale để phóng to */
            transform: scale(1.6); /* Tỉ lệ phóng to (ví dụ: 1.6 lần) */
            transform-origin: 0 0; /* Gốc scale ở góc trên bên trái để dễ tính toán */
        }

        /* Đảm bảo bản sao có cấu trúc và kích thước giống hệt gốc (để căn chỉnh) */
        .content-zoomed .card {
            visibility: visible !important; /* Đảm bảo nó được hiển thị */
            opacity: 1 !important;
            box-shadow: none; /* Tắt bóng đổ trên bản sao phóng to */
        }

    </style>

</head>
<body>

    <div class="page-background">
        <div class="container">

            <div class="content">
                <div class="card card-1">
                    <h3>Precision Optics</h3>
                    <p>Advanced CSS transformations create pixel-perfect magnification with realistic distortion effects. Our algorithms simulate the complex refraction properties of a real glass lens, including slight barrel distortion at the edges.</p>
                </div>
                <div class="card card-2">
                    <h3>Smooth Performance</h3>
                    <p>Optimized rendering pipeline maintains 60fps during continuous cursor movement and updates. We leverage hardware acceleration to perform real-time pixel-perfect calculations.</p>
                </div>
            </div>

            <div class="magnifier">
                <div class="magnifier-content-wrapper">
                    </div>
            </div>

        </div>
    </div>

    <script>
        // --- Logic JavaScript cho Kính Lúp ---
        const container = document.querySelector('.container');
        const contentOriginal = document.querySelector('.content');
        const magnifier = document.querySelector('.magnifier');
        const wrapperZoombase = document.querySelector('.magnifier-content-wrapper');

        // Tạo một bản sao sâu (deep clone) của nội dung để phóng to
        const contentZoomed = contentOriginal.cloneNode(true);
        contentZoomed.classList.add('content-zoomed');
        wrapperZoombase.appendChild(contentZoomed);

        const magnificationFactor = 1.6; // Cần khớp với CSS .content-zoomed { transform: scale(...) }
        const magnifierRadius = magnifier.offsetWidth / 2; // Bán kính kính lúp

        // Sự kiện chuột di chuyển trong container
        container.addEventListener('mousemove', (e) => {
            magnifier.style.display = 'block'; // Hiển thị kính lúp

            // Lấy vị trí chuột trong container (tương đối với container)
            const containerRect = container.getBoundingClientRect();
            let x = e.clientX - containerRect.left;
            let y = e.clientY - containerRect.top;

            // Di chuyển kính lúp (căn giữa tâm kính lúp tại vị trí chuột)
            magnifier.style.left = `${x - magnifierRadius}px`;
            magnifier.style.top = `${y - magnifierRadius}px`;

            // Tính toán vị trí nội dung được phóng to để căn chỉnh chính xác
            // Khi kính lúp ở (x, y), chúng ta muốn điểm (x, y) của nội dung gốc căn chỉnh với tâm kính lúp.
            // Điểm tâm kính lúp là (magnifierRadius, magnifierRadius) trong phần tử magnifier.
            // Điểm tương ứng trong nội dung được phóng to là (x * magnificationFactor, y * magnificationFactor).
            // Lệnh di chuyển nội dung được phóng to ngược lại để căn chỉnh là:
            const zoomedLeft = magnifierRadius - (x * magnificationFactor);
            const zoomedTop = magnifierRadius - (y * magnificationFactor);

            contentZoomed.style.left = `${zoomedLeft}px`;
            contentZoomed.style.top = `${zoomedTop}px`;
        });

        // Sự kiện chuột rời khỏi container
        container.addEventListener('mouseleave', () => {
            magnifier.style.display = 'none'; // Ẩn kính lúp
        });

    </script>

</body>
</html>
