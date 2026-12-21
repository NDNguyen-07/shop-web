# LÉGANT – Website Thời Trang Cao Cấp

Website bán hàng thời trang tối giản, xây dựng bằng **HTML, CSS và JavaScript thuần** (không dùng framework). Đây là dự án đầu tay trong quá trình học lập trình web, tập trung vào giao diện và luồng mua hàng hoàn chỉnh ở phía trình duyệt.

🔗 **Demo trực tiếp:** https://TÊN_GITHUB.github.io/TÊN_REPO/Home.html
*(thay bằng link thật sau khi bật GitHub Pages)*

![Ảnh chụp trang chủ](screenshots/home.png)
*(thêm ảnh chụp màn hình vào thư mục `screenshots/`)*

---

## Tính năng

| Nhóm | Mô tả |
|---|---|
| **Trang chủ** | Ba thẻ danh mục dẫn tới Bộ sưu tập, Đồ nam và Đồ nữ; có thông tin giao hàng, đổi trả và hỗ trợ |
| **Tìm kiếm** | Lọc tức thời theo từng ký tự trong tên hoặc danh mục, không phân biệt dấu tiếng Việt |
| **Chi tiết sản phẩm** | Bấm thẻ sản phẩm để đọc mô tả, xem và mở shop người bán, chọn size và một trong 5 màu, nhập số lượng hoặc dùng nút +/- |
| **Cửa hàng người bán** | Trang công khai hiển thị email liên hệ và các sản phẩm đang bán của người bán đã chọn |
| **Tài khoản** | Ba vai trò: chủ sở hữu, người bán và người mua; đổi mật khẩu khi đăng nhập bằng mật khẩu hiện tại |
| **Quản trị** | Hồ sơ seller chờ cấp quyền hiện nổi bật ở đầu trang admin với thao tác duyệt/từ chối; chủ sở hữu cũng mở danh sách shop khi chọn Quản lý người bán. Trang từng shop có các mục Sản phẩm và Doanh thu. Chỉ admin xác nhận nền tảng đã nhận thanh toán; admin xem số lượng giao thành công, doanh thu và hoa hồng phân bổ theo từng sản phẩm, thanh toán gộp cho shop (mô phỏng) và cập nhật mã vận đơn |
| **Người bán** | Kênh người bán tách thành các tab Sản phẩm, Đơn hàng và Doanh thu. Tab Sản phẩm chỉ hiện sản phẩm của shop đang đăng nhập, hỗ trợ đăng/chỉnh sửa/ẩn/xóa; tab Đơn hàng hiển thị đơn có sản phẩm của shop và cho phép cập nhật tiến độ, xác nhận đang giao hoặc đã giao sau khi admin xác nhận thanh toán |
| **Người mua** | Lưu tên nhận hàng, số điện thoại và địa chỉ theo tài khoản; đặt hàng, theo dõi trạng thái và hủy đơn trước khi sản phẩm được giao; có thể xóa tài khoản |
| **Thanh toán** | Checkout ghi nhận thanh toán trực tiếp cho nền tảng đang chờ admin xác nhận; người mua không thể tự xác nhận đã thanh toán; sinh mã đơn hàng |
| **Giao diện** | Responsive (máy tính, tablet, điện thoại), hiệu ứng hover, thông báo nhỏ khi thêm giỏ |

## Công nghệ sử dụng

- **HTML5** – cấu trúc trang, form, ngữ nghĩa
- **CSS3** – Flexbox, Grid, biến CSS (`:root`), media query responsive
- **JavaScript (ES6)** – thao tác DOM, `localStorage`, xử lý sự kiện và biểu mẫu

## Cấu trúc thư mục

```
├── Home.html          # Trang chủ
├── index.html         # Đưa khách truy cập từ URL gốc tới trang chủ
├── Bosuutap.html      # Bộ sưu tập
├── Donu.html          # Danh mục đồ nữ
├── Donam.html         # Danh mục đồ nam
├── Lienhe.html        # Liên hệ
├── Giohang.html       # Giỏ hàng
├── Thanhtoan.html     # Thanh toán mô phỏng
├── Dangnhap.html      # Đăng nhập / đăng ký / tài khoản / đơn mua
├── admin.html         # Bảng quản trị chủ sở hữu
├── seller.html        # Kênh người bán
├── seller-shop.html   # Cửa hàng công khai của người bán
├── Home.css           # Toàn bộ giao diện (dùng chung)
├── App.js             # Logic: tìm kiếm, giỏ hàng, tài khoản, duyệt, đơn hàng
└── README.md
```

## Cách chạy

Không cần cài đặt gì cả:

1. Tải hoặc clone dự án: `git clone https://github.com/TÊN_GITHUB/TÊN_REPO.git`
2. Mở thư mục gốc `websitecl` trong VS Code. Cấu hình workspace `.vscode/settings.json` đặt Live Server dùng `build_web/` làm web root.
3. Mở `build_web/Home.html` rồi chọn **Open with Live Server**. Khi nhấn **Go Live** ở thư mục gốc, URL gốc cũng mở `build_web/index.html` và tự chuyển tới `Home.html`.
4. Các trang trong thư mục này đều nạp `App.js` và `Home.css` cùng thư mục; sau khi đổi code, tải lại trang nếu Live Server chưa tự refresh. Nếu trình duyệt còn cache, dùng **Ctrl+F5**.

## Đưa lên hosting tĩnh

- Xuất bản **các file bên trong `build_web/` cùng thư mục**, không chỉ riêng `Home.html`. Đặt thư mục này làm thư mục gốc của site để `index.html` tự mở trang chủ.
- Tên file trên hosting Linux phân biệt chữ hoa/chữ thường. Giữ nguyên tên file và liên kết hiện có (ví dụ `Dangnhap.html`, `Bosuutap.html`).
- Trang chủ dùng `Home.css` và `App.js` theo đường dẫn tương đối trong cùng thư mục. Không đổi tên hoặc tách riêng hai file đó khỏi các trang HTML.
- Tài khoản và dữ liệu được lưu theo origin trong `localStorage`: dữ liệu trên `localhost` không tự chuyển sang tên miền đã xuất bản, và cũng không đồng bộ giữa trình duyệt hoặc thiết bị.
- Bản tĩnh chỉ phù hợp để trình diễn; đăng nhập và quyền admin không an toàn cho cửa hàng công khai vì logic nằm ở phía trình duyệt.

## Cách hoạt động

- **Danh mục mẫu** nằm trong `DEFAULT_CATALOG` ở `App.js`; dữ liệu quản lý được lưu trong `localStorage`.
- Tài khoản người bán demo: `boutique@legant.vn` / `123456`, tên shop **LÉGANT Boutique**. Tài khoản đã được duyệt và phụ trách 16 sản phẩm mẫu; đơn hàng của các sản phẩm này xuất hiện trong Kênh Người Bán và trang quản trị.
- Muốn thêm hoặc sửa sản phẩm mẫu trực tiếp trong mã, mở `App.js`, tìm `DEFAULT_CATALOG` ở đầu file và thêm một object có các trường `id`, `name`, `price`, `salePrice`, `cat`, `img`; có thể thêm `description` để hiện mô tả.
- Ví dụ sản phẩm mẫu:
  ```js
  { id: 17, name: 'Áo Linen Mới', description: 'Vải linen thoáng mát, phom dáng rộng.', price: 450000, salePrice: 0, cat: 'Đồ nữ', img: 'https://example.com/ao-linen.jpg' }
  ```
- Nếu bạn thêm sản phẩm để bán trong giao diện, dùng tài khoản người bán tại `seller.html`; sản phẩm cần chủ sở hữu duyệt trước khi lên cửa hàng. Danh mục đã lưu trước đó trong trình duyệt được ưu tiên hơn `DEFAULT_CATALOG`.
- Người bán nhập mô tả không bắt buộc khi gửi sản phẩm; mô tả được hiển thị trong danh sách cửa hàng sau khi sản phẩm được duyệt.
- Seller có thể sửa tên, mô tả, ảnh, giá gốc và giá khuyến mãi trong thẻ sản phẩm của mình. Dán URL ảnh trực tiếp (có thể dùng “Sao chép địa chỉ hình ảnh”); khung xem trước báo nếu liên kết không tải được. Đơn đã đặt giữ tên, mô tả, ảnh và giá tại thời điểm mua; sửa thông tin sản phẩm không thay đổi đơn cũ.
- 16 sản phẩm mẫu có mô tả riêng; mô tả chỉ mở trong cửa sổ chi tiết khi bấm thẻ sản phẩm.
- Size và màu được chọn ở chi tiết sản phẩm và lưu cùng từng dòng hàng trong giỏ/đơn; màu có 5 lựa chọn: Đen, Trắng, Be, Nâu và Xanh navy. Quần có size số 28–36, các kiểu khác có size XS–XXL. Số lượng tối đa mỗi biến thể size/màu là 99.
- Chi tiết sản phẩm liên kết tới trang cửa hàng công khai của người bán; đường dẫn cũ `seller=official` vẫn mở shop LÉGANT Boutique.
- Tài khoản admin demo là `admin@legant.vn`; người bán demo là `boutique@legant.vn`. Đây là các tài khoản riêng biệt. Email người bán được hiển thị công khai ở trang shop.
- Luồng thanh toán/đối soát hiện chỉ mô phỏng trong `localStorage`: người mua chọn thanh toán trực tiếp cho nền tảng; chỉ admin xác nhận nền tảng đã nhận tiền; seller chỉ có thể cập nhật tiến độ giao hàng sau xác nhận đó và xác nhận giao thành công. Admin xem số lượng đã giao, doanh thu và phần hoa hồng 3% phân bổ theo tỷ trọng doanh thu từng sản phẩm; tổng phân bổ khớp phí của các đơn. Sau đó admin có thể ghi nhận thanh toán gộp cho tất cả đơn đủ điều kiện của một shop, seller nhận 97%. Hệ thống chưa kết nối cổng thanh toán/ngân hàng nên không nhận hoặc chuyển tiền thật; admin phải đối chiếu giao dịch ngoài hệ thống trước khi xác nhận.
- **Tài khoản, sản phẩm, đơn hàng** được lưu trên trình duyệt đang dùng.
- Người mua lưu hồ sơ nhận hàng ở trang Tài khoản; trang Thanh toán tự điền tên, số điện thoại và địa chỉ đã lưu cho tài khoản đó.
- Mỗi tài khoản có một giỏ hàng riêng trong trình duyệt; người chưa đăng nhập không thể thêm sản phẩm và không xem được giỏ của tài khoản khác. Giỏ không đồng bộ giữa máy tính, trình duyệt hoặc địa chỉ `file:///` và `localhost`.
- Người bán chỉ chỉnh giá sản phẩm của mình sau khi sản phẩm được duyệt. Giá khuyến mãi phải thấp hơn giá gốc; giá đã lưu trong đơn cũ không thay đổi.
- Người bán cập nhật trạng thái tuần tự: chờ xử lý → xác nhận đặt đơn → đang giao → đã giao; người mua xem tiến độ tại trang tài khoản.
- Đơn hàng lưu thời điểm đặt hàng (`createdAt`), admin xác nhận nền tảng nhận tiền (`paymentConfirmedAt`, `paymentConfirmedBy`) và seller giao hàng (`sellerDeliveredAt`, cùng shop; `deliveredAt` khi tất cả shop trong đơn đã giao). Các mốc thời gian hiển thị trong trang đơn mua và quản lý đơn của admin/seller; dữ liệu thanh toán cũ do người mua tự xác nhận sẽ không được tính là admin đã nhận tiền.
- Người mua có thể hủy đơn khi chưa giao; đơn đã giao hoặc đã hủy không thể hủy thêm.
- Khi người mua tự xóa tài khoản, giỏ hàng và hồ sơ đăng nhập bị xóa; đơn cũ được giữ nhưng tên, email, số điện thoại và địa chỉ người mua được ẩn.
- Người bán mới và sản phẩm mới phải được chủ sở hữu duyệt trước khi đăng bán.
- Tài khoản đăng ký với vai trò người bán được lưu vào `localStorage` và xuất hiện trong mục **Quản lý người bán** ở trang admin với trạng thái **Chờ duyệt**. Nếu admin đang mở ở tab khác trên cùng origin Live Server, danh sách tự cập nhật; nếu mở lại sau đó, đăng nhập admin rồi mở mục này để duyệt. Do demo chỉ có một phiên đăng nhập chung theo trình duyệt, sau khi đăng ký seller admin cần đăng nhập lại bằng tài khoản admin.
- Vai trò được nhận diện khi đăng nhập; chủ sở hữu vào trang quản trị bằng tài khoản admin của bản demo.

## Giới hạn hiện tại

Dự án là **bản demo phía frontend**, chưa có máy chủ:

- Dữ liệu chỉ lưu trên trình duyệt đang dùng, đổi máy hoặc xóa dữ liệu trình duyệt sẽ mất.
- Tài khoản, phân quyền, duyệt sản phẩm, thanh toán và vận chuyển chỉ mô phỏng; các trình duyệt không đồng bộ dữ liệu.
- Đổi mật khẩu khả dụng khi đã đăng nhập; đặt lại mật khẩu khi quên chưa bật vì cần backend và email xác minh thật.
- Không dùng thông tin cá nhân, địa chỉ thật hoặc dữ liệu thanh toán thật.
- Không triển khai bản demo này như cửa hàng thật: không có backend xác thực và người dùng có thể sửa dữ liệu `localStorage`.

## Hướng phát triển

- [ ] Xây dựng backend (Node.js + Express) và database (PostgreSQL / SQLite)
- [ ] Đăng nhập an toàn với bcrypt và phiên đăng nhập phía máy chủ
- [ ] Tích hợp đơn vị vận chuyển và cổng thanh toán ở chế độ sandbox
- [ ] Trang chi tiết sản phẩm, chọn size/màu, lọc và sắp xếp
- [ ] Tích hợp cổng thanh toán (VNPay / MoMo / PayOS) ở chế độ sandbox
- [ ] Tối ưu SEO và hiệu năng, thay ảnh bằng ảnh tự chụp

## Điều em đã học được

- Chia một website nhiều trang dùng chung CSS và JS
- Thiết kế layout responsive bằng Grid và Flexbox
- Quản lý trạng thái ứng dụng (giỏ hàng, phiên đăng nhập) bằng JavaScript
- Xử lý form và quản lý trạng thái phía trình duyệt
- Hiểu rõ khác biệt giữa web demo ở trình duyệt và web thật có backend

## Tác giả

**Tên của bạn** – Sinh viên / người mới học lập trình web
📧 email@example.com • 🔗 [GitHub](https://github.com/TÊN_GITHUB)

> Ảnh sản phẩm trong dự án chỉ dùng cho mục đích học tập và minh họa.