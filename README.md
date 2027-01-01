<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# AI Life Assistant

Quản lý công việc, mục tiêu, thói quen, bộ nhớ và chat AI tùy chọn.


## Demo

<p align="center"><img src="docs/images/overview.svg" width="880" alt="AI Life Assistant"></p>

Minh họa chức năng, không phải screenshot.

URL demo công khai: **[CẦN BỔ SUNG]**. Chạy cục bộ theo hướng dẫn bên dưới.

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tính năng chính](#tính-năng-chính)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Yêu cầu hệ thống và cài đặt](#yêu-cầu-hệ-thống-và-cài-đặt)
- [Cách dùng](#cách-dùng)
- [Cấu hình và biến môi trường](#cấu-hình-và-biến-môi-trường)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Kiểm thử](#kiểm-thử)
- [Lộ trình](#lộ-trình)
- [Đóng góp](#đóng-góp)
- [Câu hỏi thường gặp](#câu-hỏi-thường-gặp)
- [Giấy phép và liên hệ](#giấy-phép-và-liên-hệ)

## Giới thiệu

Dành cho cá nhân cần theo dõi việc cần làm, mục tiêu, thói quen và lưu ghi nhớ.

## Tính năng chính

- Đăng ký/đăng nhập Supabase Auth.
- CRUD task, goal, habit, check-in và memory.
- Chat API tương thích OpenAI; giao diện desktop/mobile.

## Công nghệ sử dụng

Next.js, React, TypeScript, Tailwind CSS, Supabase.

## Yêu cầu hệ thống và cài đặt

Node.js 20.9+, npm, Git, tài khoản Supabase. Cài:

```bash
git clone https://github.com/duongdvh/life-assistant.git
cd life-assistant
npm ci
```

Cấu hình theo mục bên dưới rồi `npm run dev`; mở http://localhost:3000/.

## Cách dùng

Tạo tài khoản, vào workspace, thêm task, mục tiêu, habit và memory. Chat AI chỉ hoạt động khi có provider đã cấu hình.

## Cấu hình và biến môi trường

Chạy [migration](supabase/migrations/0001_init.sql) trên Supabase. Sao chép `.env.example` thành `.env.local`, điền `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`; AI tùy chọn `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL`. Thiết lập Site URL/redirect trong Auth. Chạy `npm run build` và `npm run start` cho production, hoặc host Next.js có server runtime; không đưa khóa lên GitHub Pages.

## Cấu trúc thư mục

- `app/`
- `components/`
- `lib/`
- `supabase/migrations/`
- `.env.example`
- `SPEC.md`
- `CAPABILITY_MAP.md`
- `PLAN.md`

## Kiểm thử

```sh
npm run lint && npm run build
```

## Lộ trình

Theo dõi phạm vi và kế hoạch tại [PLAN.md](PLAN.md); không coi mục kế hoạch là tính năng đã hoàn thành.

## Đóng góp

Hướng dẫn `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Mở issue hoặc PR, giữ phạm vi nhỏ, kiểm tra thay đổi, không commit token hoặc dữ liệu riêng tư.

## Câu hỏi thường gặp

**Chat có lưu lịch sử DB không?** Chưa lưu trong DB. Tin nhắn gửi tới provider đã cấu hình; không nhập bí mật. Nếu lỗi bảng, kiểm tra migration và RLS.

## Giấy phép và liên hệ

Xem điều khoản và phạm vi trong [LICENSE hiện có](LICENSE). Tài liệu này không thay đổi giấy phép hoặc quyền đối với tài nguyên.

Chủ repo / liên hệ: [@duongdvh](https://github.com/duongdvh). Báo lỗi tại [Issues](https://github.com/duongdvh/life-assistant/issues).

**Tài liệu chi tiết trước lần chuẩn hóa:** [README.md](https://github.com/duongdvh/life-assistant/blob/fdcb1b74ba61842566f2eec72970d5616b93f606/README.md). Giữ liên kết để tra cứu hướng dẫn nâng cao và quy tắc cũ; kiểm tra lại nếu mã nguồn thay đổi.
