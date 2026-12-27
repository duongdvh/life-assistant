# Kế hoạch triển khai

## Nền tảng

- [x] Chốt MVP gọn và capability map.
- [ ] Khởi tạo Next.js/TypeScript/Tailwind và hướng dẫn cho người mới.
- [ ] Thêm migration Supabase, ràng buộc dữ liệu và RLS.
- [ ] Làm đăng ký/đăng nhập và bảo vệ trang ứng dụng.
- [ ] Hoàn thiện một lát dọc dữ liệu cá nhân: công việc, mục tiêu, thói quen, memory.
- [ ] Hoàn thiện dashboard responsive và theme switch.
- [ ] Thêm chat server-side; không cấu hình hành động AI tự thực hiện.
- [ ] Ghi rõ setup Supabase, biến môi trường và bước kiểm tra bằng tay.

## Cách chạy sau khi cấu hình

1. `npm install`
2. Tạo Supabase project, chạy `supabase/migrations/0001_init.sql` trong SQL Editor.
3. Sao chép `.env.example` thành `.env.local`, điền Supabase URL và publishable key; điền AI settings nếu muốn dùng chat.
4. `npm run dev`, mở `http://localhost:3000`.

## Sau MVP

Chỉ bắt đầu OAuth, 2FA, thông báo và tích hợp ngoài sau khi xác nhận chính sách consent, scopes, múi giờ, retention và cách xử lý lỗi.
