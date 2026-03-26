# Facebook Stay v1 – Giả Lập Hoạt Động

[![Download Zip](https://img.shields.io/badge/Download-ZIP-blue?style=for-the-badge&logo=github)](https://github.com/diepvantien/facebook-no-reload/archive/refs/heads/main.zip)

**Facebook Stay v1 – Giả Lập Hoạt Động** là một tiện ích mở rộng (Extension) cho trình duyệt Chromium (Chrome, Edge, Brave, v.v.). Tiện ích này giúp bạn giữ trạng thái hoạt động trên Facebook ngay cả khi bạn chuyển sang tab khác hoặc thu nhỏ cửa sổ. Nó giả lập các hoạt động của người dùng để Facebook không biết bạn đã rời đi, từ đó ngăn chặn việc tải lại trang (reload) hoặc làm mới dòng thời gian một cách không mong muốn khi bạn quay lại.

## Tính năng nổi bật

- **Khóa trạng thái (Stay Active):** Giữ cho phiên hoạt động trên Facebook của bạn luôn mở.
- **Ngăn chặn tải lại (No Reload):** Không bị refresh hay mất vị trí bài viết đang xem dở khi chuyển qua lại giữa các tab.
- **Giả lập hoạt động:** Tự động mô phỏng các tương tác như cuộn chuột, di chuyển chuột ngầm giúp qua mặt cơ chế kiểm tra "Idle" (không hoạt động) của Facebook.
- **Hiệu suất tối ưu:** Hoạt động nhẹ nhàng ở chế độ nền (Background Service Worker).

## Hướng dẫn cài đặt (Cài đặt thủ công)

Vì đây là tiện ích đang trong quá trình phát triển (hoặc chưa đưa lên Chrome Web Store), bạn cần cài đặt qua tính năng **Developer Mode**.

1. Nhấp vào nút **Download ZIP** ở trên cùng trang này hoặc nhấn vào nút `Code` màu xanh lá ở góc phải repo và chọn `Download ZIP`.
2. Giải nén file `.zip` vừa tải về ra một thư mục trên máy tính của bạn.
3. Mở trình duyệt Chrome (hoặc trình duyệt dựa trên Chromium của bạn) và đi tới trang quản lý tiện ích:
   - Truy cập URL: `chrome://extensions/`
4. Bật chế độ dành cho nhà phát triển (**Developer mode**) ở góc trên bên phải màn hình.
5. Nhấp vào nút **Tải tiện ích đã giải nén** (Load unpacked) ở góc trên bên trái.
6. Chọn thư mục mà bạn vừa giải bảo ở bước 2.

Tiện ích sẽ xuất hiện trong danh sách và sẵn sàng hoạt động ngay lập tức!

## Cách sử dụng

- Sau khi cài đặt, bạn chỉ cần mở Facebook lên. Tiện ích sẽ tự động nhận diện và chạy ngầm (chữ **"MAIN"** world trong Script sẽ vô hiệu hóa các listener theo dõi sự rời đi của bạn).
- Click vào biểu tượng Extension ở thanh công cụ trình duyệt (Popup) nếu có để xem các cài đặt, tuỳ chỉnh (nếu được hỗ trợ trong phiên bản này).

## Cấu trúc thư mục tiện ích

- `manifest.json`: Điểm bắt đầu của tiện ích tải tất cả các thông số cấu hình và quyền cần thiết.
- `background.js`: Service worker chạy ngầm xử lý các tác vụ background.
- `content.js`: Trực tiếp tiêm vào các trang Facebook để thay đổi trạng thái và giả lập hoạt động.
- `popup.html` / `popup.js`: Giao diện khi người dùng click vào Extension.
- `icons/`: Thư mục chứa hình ảnh icon của tiện ích.

## Giấy phép (License)
Dự án được phân phối miễn phí và có thể tùy chỉnh. Mọi đóng góp xin vui lòng tạo Pull Request hoặc Issues mới.

---
**Tác giả:** [diepvantien](https://github.com/diepvantien)