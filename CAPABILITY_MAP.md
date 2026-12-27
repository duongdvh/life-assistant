# Bản đồ chức năng — AI Life Assistant

## MVP đã chốt

| Mã | Phân hệ | Trách nhiệm | Phụ thuộc |
|---|---|---|---|
| identity | Tài khoản | Đăng ký, đăng nhập, đăng xuất bằng email/mật khẩu | — |
| personal-data | Dữ liệu cá nhân | Công việc, mục tiêu, thói quen, bộ nhớ do người dùng tự lưu | identity |
| assistant | Trợ lý AI | Chat; đọc bộ nhớ đã cho phép; chỉ đề xuất, không tự ghi dữ liệu | identity, personal-data |
| dashboard | Tổng quan | Tóm tắt việc hôm nay, tiến độ mục tiêu và thói quen | personal-data |

**Thứ tự xây dựng:** identity → personal-data → dashboard → assistant.

## Để sau MVP

Đăng nhập Google/GitHub/Microsoft, 2FA, nhắc lịch đa kênh, giọng nói, ảnh/tài liệu, agent nhiều bước, AI tự chủ, tích hợp Calendar/Gmail/Drive/Notion, thanh toán và vai trò moderator/admin. Những việc này cần thêm thiết kế quyền riêng tư, chi phí và luồng xác nhận.
