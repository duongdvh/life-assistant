# Đặc tả MVP — AI Life Assistant

## Mục tiêu

Tạo ứng dụng web fullstack tiếng Việt giúp một người dùng quản lý công việc, mục tiêu, thói quen và các ghi nhớ do chính họ chọn lưu; có thể trò chuyện với AI về những dữ liệu được phép dùng.

## Người dùng và phạm vi

- MVP dành cho người dùng cá nhân; dữ liệu tách biệt theo tài khoản.
- Giao diện tiếng Việt, responsive, có dark/light theme.
- Đăng ký và đăng nhập bằng email/mật khẩu.
- AI chat cần khóa API được cấu hình ở server. Các module dữ liệu vẫn hoạt động khi chưa cấu hình AI.
- Mọi đề xuất của AI chỉ là nội dung chat. MVP không cho AI tự tạo, sửa, xóa hoặc gửi dữ liệu.

## Chức năng và tiêu chí hoàn thành

1. **Tài khoản:** người dùng đăng ký, đăng nhập, đăng xuất; trang riêng chỉ tải khi có phiên hợp lệ.
2. **Công việc:** tạo việc với tiêu đề, ngày hạn, mức ưu tiên; đánh dấu hoàn thành; xóa sau xác nhận.
3. **Mục tiêu:** tạo mục tiêu, cập nhật tiến độ, xem phần trăm hoàn thành.
4. **Thói quen:** tạo thói quen và đánh dấu hoàn thành trong ngày; không tự tạo nhắc nhở.
5. **Bộ nhớ:** người dùng nhập ghi nhớ rồi chủ động lưu; xem/xóa ghi nhớ; không tự trích xuất hoặc lưu thông tin từ chat.
6. **Chat AI:** gửi tin nhắn đến route server; server xác thực người dùng, lấy các ghi nhớ đã lưu của người đó, gọi nhà cung cấp tương thích OpenAI; API key không gửi xuống trình duyệt.
7. **Dashboard:** hiển thị việc hôm nay, mục tiêu đang theo dõi, chuỗi thói quen trong ngày và lối vào chat.
8. **Theme:** dark mặc định và light có thể bật/tắt; lựa chọn lưu trên thiết bị.

## Ngoài MVP

Voice, hình ảnh/tài liệu, real-time voice, nhắc email/push/desktop, OAuth xã hội, 2FA, kết nối dịch vụ bên ngoài, workflow tự động, multi-agent, quản trị viên, thanh toán và triển khai cloud.

## Kiến trúc đề xuất

- Next.js App Router + TypeScript + Tailwind CSS.
- Supabase Auth + PostgreSQL; chính sách Row Level Security giới hạn mỗi hàng theo `auth.uid()`.
- Route Handler của Next.js gọi AI server-side qua API tương thích OpenAI.
- Không có service-role key ở frontend. Không lưu token OAuth ngoài MVP.

## Bảo mật và quyền riêng tư

- Mọi bảng chứa dữ liệu cá nhân bật RLS cho SELECT/INSERT/UPDATE/DELETE.
- Server route chat yêu cầu phiên hợp lệ; giới hạn kích thước và số lượng tin nhắn đầu vào.
- Không ghi API key, mật khẩu hay nội dung chat vào log.
- Người dùng tự quyết định nội dung nào được lưu trong memories; xóa dữ liệu là thao tác rõ ràng.
- Không tuyên bố mã hóa đầu-cuối. Kết nối production phải dùng HTTPS và cấu hình bảo mật của nhà cung cấp.

## Các điều kiện vận hành

- Supabase URL và publishable key cần có trong `.env.local`.
- AI chat chỉ hoạt động khi `AI_API_KEY`, `AI_BASE_URL`, và `AI_MODEL` được cấu hình phía server.
- Kết nối OAuth, xác minh email, chính sách khôi phục mật khẩu và email SMTP phải được thiết lập trong Supabase trước khi phát hành cho người dùng thật.

## Giao diện

- Phong cách futuristic dark: nền mực xanh đen, điểm nhấn cyan/tím, bề mặt phân lớp vừa phải.
- Sidebar desktop, thanh điều hướng gọn trên mobile.
- Ngôn ngữ trực quan, vùng bấm đủ lớn, focus bàn phím rõ ràng, không dùng màu đơn lẻ để báo trạng thái.
- Không dùng emoji thay icon; chuyển động ngắn và tôn trọng `prefers-reduced-motion`.
