<p align="right"><a href="./README.md"><img src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge" alt="Tiếng Việt"></a> <a href="./README.en.md"><img src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge" alt="English"></a></p>

# AI Life Assistant

<p align="center"><strong>Quản lý công việc, mục tiêu, thói quen và AI chat tùy chọn.</strong></p>

<p align="center">[GitHub](https://github.com/duongdvh/life-assistant)</p>

<p align="center"><img src="docs/images/overview.svg" alt="AI Life Assistant" width="880"></p>

<p align="center"><sub>Hình minh họa tính năng, không phải ảnh chụp giao diện.</sub></p>

| Điểm nổi bật | Mô tả |
| :-- | :-- |
| 01 | Next.js & Supabase |
| 02 | Quản lý công việc |
| 03 | Chat AI tùy chọn |

---


> Chọn **Tiếng Việt** hoặc **English** bên dưới. Mỗi phần có thể thu gọn/mở rộng độc lập để chỉ xem ngôn ngữ bạn muốn.

<details>
<summary>🇻🇳 Tiếng Việt</summary>

## Giới thiệu

AI Life Assistant là ứng dụng web fullstack cá nhân để trò chuyện với AI và quản lý công việc, mục tiêu, thói quen, ghi nhớ. MVP dùng Next.js, React, TypeScript và Supabase. Bạn tự cấu hình database/auth; chat AI là tùy chọn.

## Tính năng

- Đăng ký, đăng nhập qua Supabase Auth.
- Quản lý công việc, mục tiêu, thói quen và lần hoàn thành thói quen.
- Tự thêm, sửa, xóa ghi nhớ.
- Chat qua API tương thích OpenAI. Nội dung được gửi tới nhà cung cấp AI bạn cấu hình; lịch sử chat hiện không lưu trong database.
- Giao diện responsive cho máy tính và điện thoại.

## Cần chuẩn bị

| Công cụ/tài khoản | Yêu cầu |
| --- | --- |
| Node.js | Phiên bản 20.9 trở lên, khuyên dùng bản LTS |
| npm | Đi kèm Node.js |
| Git | Để clone repository |
| Supabase | Một tài khoản và project riêng |
| API AI | Tùy chọn, cần để dùng chat |
| Trình duyệt | Chrome, Edge, Firefox hoặc Safari cập nhật |

Kiểm tra trong PowerShell, macOS hoặc Linux: `node --version`, `npm --version`, `git --version`.

## Cài đặt

### 1. Clone dự án

```bash
git clone https://github.com/duongdvh/life-assistant.git
cd life-assistant
npm install
```

Nếu Node.js không tương thích, cài Node.js 20.9+ rồi mở terminal mới.

### 2. Tạo Supabase project

1. Tạo project tại [supabase.com](https://supabase.com/) và chờ khởi tạo xong.
2. Vào **SQL Editor**, chạy toàn bộ `supabase/migrations/0001_init.sql`.
3. Trong phần API của project, sao chép **Project URL** và **publishable key** (project cũ có thể gọi là anon key).
4. Vào **Authentication → URL Configuration**, đặt Site URL là `http://localhost:3000` và thêm URL vào Redirect URLs.
5. Nếu bật xác nhận email, hãy mở link trong email trước khi đăng nhập.

Migration tạo bảng và chính sách RLS để người dùng chỉ truy cập dữ liệu của mình. Không dùng service-role key ở trình duyệt.

### 3. Khai báo biến môi trường

Tạo `.env.local` từ `.env.example`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
notepad .env.local
```

macOS/Linux:

```bash
cp .env.example .env.local
```

Điền URL và publishable key của Supabase:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Thay giá trị mẫu bằng thông tin project, không cần dấu ngoặc kép. Không commit `.env.local`, không chia sẻ API key hoặc mật khẩu công khai.

### 4. Chat AI (tùy chọn)

Thêm các biến sau nếu bạn muốn dùng chat:

```dotenv
AI_API_KEY=YOUR_SECRET_API_KEY
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=YOUR_MODEL_NAME
```

`AI_API_KEY` là key bí mật phía server, không bao giờ đặt tiền tố `NEXT_PUBLIC_`. `AI_BASE_URL` là URL gốc (thường kết thúc `/v1`), không thêm `/chat/completions`. Điền model mà nhà cung cấp hỗ trợ. Với nhà cung cấp khác, dùng URL/model theo tài liệu của họ. Có thể để trống các biến AI nếu không chat. Khởi động lại server sau khi sửa `.env.local`.

### 5. Chạy ứng dụng

```bash
npm run dev
```

Mở `http://localhost:3000`, đăng ký/đăng nhập rồi thử tạo công việc, mục tiêu, thói quen và ghi nhớ. Dừng bằng `Ctrl+C`.

## Lệnh tiện ích

| Lệnh | Mục đích |
| --- | --- |
| `npm run dev` | Chạy dev server |
| `npm run build` | Tạo production build |
| `npm run start` | Chạy build production đã tạo |
| `npm run lint` | Kiểm tra ESLint |

## Thư mục chính

- `app/`: giao diện và server routes của Next.js.
- `components/`: thành phần giao diện dùng lại.
- `lib/`: Supabase client và tiện ích chung.
- `supabase/migrations/`: schema, index và RLS policies.
- `.env.example`: mẫu cấu hình không chứa secret.

## Riêng tư và an toàn

Dữ liệu công việc, mục tiêu, thói quen và ghi nhớ nằm trong Supabase project của bạn. Chat gửi tin hiện tại, một phần lịch sử phiên và một số ghi nhớ đến nhà cung cấp AI. Đọc chính sách dữ liệu của họ trước khi gửi thông tin nhạy cảm. Chat không lưu trong database và có thể mất khi tải lại trang. RLS hỗ trợ tách dữ liệu theo tài khoản; trước khi mở công khai, cần tự đánh giá bảo mật, giới hạn sử dụng, sao lưu, giám sát và quyền riêng tư. Không commit `.env.local`, API key, service-role key, mật khẩu hay dữ liệu người dùng.

## Xử lý lỗi

| Lỗi | Cách xử lý |
| --- | --- |
| Node không hỗ trợ | Chạy `node --version`, cài Node.js 20.9+ và mở terminal mới. |
| Thiếu Supabase URL/key hoặc không tải dữ liệu | Kiểm tra tên biến trong `.env.local`, URL/key, rồi khởi động lại `npm run dev`. |
| Truy vấn bảng thất bại | Chạy migration trên đúng project và kiểm tra RLS/policies. |
| Email xác nhận chuyển sai địa chỉ | Kiểm tra Site URL và Redirect URLs trong Supabase Auth. |
| Chat lỗi cấu hình/provider | Kiểm tra API key, base URL, model, hạn mức; khởi động lại server. |
| Cổng 3000 bận | Chạy `npm run dev -- --port 3001`, rồi mở `http://localhost:3001`. |

## Triển khai

Chọn hosting hỗ trợ Next.js/Node.js. Thêm `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` và các biến AI tùy chọn trong phần secret/environment của hosting. Cập nhật Site URL và Redirect URLs trong Supabase sang domain production rồi chạy `npm run build`. Repository này chưa tự tạo hosting hoặc domain; không tải `.env.local` lên hosting như một tệp công khai.

## Giấy phép

Repository dùng giấy phép MIT. Xem [LICENSE](LICENSE) để biết đầy đủ điều khoản; khi phân phối lại, cần giữ thông báo bản quyền và giấy phép.


## Quy tắc đặt tên và commit

Những điểm bên dưới ghi nhận cấu trúc hiện có và đề xuất cách thống nhất cho thay đổi mới; không yêu cầu đổi tên tệp hoặc sửa commit cũ.

### Đặt tên

- Giữ cấu trúc Next.js `app/**/page.tsx`, `layout.tsx`, `route.ts`; component dùng `PascalCase`, biến/hàm TypeScript `camelCase`, file mới theo kiểu hiện có như `app-shell.tsx`. Không đổi tên migration đã chạy trong `supabase/migrations/`; khi phát triển mã hãy tuân thủ `AGENTS.md` hiện có.
- Với tệp/thư mục mới, ưu tiên tên mô tả rõ, chữ thường và gạch ngang khi phù hợp với loại dự án; không áp dụng máy móc cho tên framework, file Python hoặc những tên đã có. Đường dẫn phân biệt chữ hoa/thường; khi đổi tên cần sửa mọi tham chiếu.
- Nhánh mới có thể đặt theo mục đích như `feat/mo-ta-ngan` hoặc `fix/mo-ta-ngan`; giữ nguyên nhánh mặc định hiện tại.

### Commit

Lịch sử gần đây chủ yếu dùng thông điệp mô tả trực tiếp bằng tiếng Anh. Với commit mới, dùng câu ngắn bắt đầu bằng động từ, ví dụ `Add image preview`, `Fix mobile layout`, `Update setup guide`. Một số commit cũ có thể khác; không viết lại lịch sử.

- Chỉ đưa một nhóm thay đổi liên quan vào mỗi commit; kiểm tra `git status`, `git diff`, phần đã chọn bằng `git diff --cached` và chạy kiểm tra phù hợp trước khi commit.
- Không commit mật khẩu, token, `.env` thật, dữ liệu riêng tư hoặc file sinh không cần thiết. Khi dùng mã/tài nguyên bên ngoài, kiểm tra giấy phép, giữ thông báo bản quyền và ghi nguồn theo yêu cầu.
- Nếu có đồng tác giả thật sự, chỉ thêm `Co-authored-by: Tên <email>` khi thông tin chính xác và được đồng ý; không sửa tác giả hay viết lại lịch sử đã chia sẻ.
- Trên GitHub dùng **Commit changes…**; trên máy có thể chọn tệp bằng `git add <đường-dẫn>`, xem `git diff --cached`, rồi dùng `git commit -m "Mô tả thay đổi"`. Đẩy lên nhánh đã chọn và tạo pull request khi cần xem lại.

</details>

<details>
<summary>🇬🇧 English</summary>

## Overview

AI Life Assistant is a personal full-stack web app for AI chat and managing tasks, goals, habits, and memories. The MVP uses Next.js, React, TypeScript, and Supabase. You configure your own database and authentication; AI chat is optional.

## Features

- Sign up and sign in with Supabase Auth.
- Manage tasks, goals, habits, and habit check-ins.
- Add, edit, and delete saved memories.
- Chat through an OpenAI-compatible API. Messages go to your configured AI provider; chat history is not currently stored in the database.
- Responsive desktop and mobile UI.

## Prerequisites

| Tool/account | Requirement |
| --- | --- |
| Node.js | Version 20.9 or newer; current LTS recommended |
| npm | Included with Node.js |
| Git | Clone the repository |
| Supabase | An account and a dedicated project |
| AI API | Optional; needed for chat |
| Browser | Updated Chrome, Edge, Firefox, or Safari |

Check with `node --version`, `npm --version`, and `git --version` in PowerShell, macOS, or Linux.

## Installation

### 1. Clone the project

```bash
git clone https://github.com/duongdvh/life-assistant.git
cd life-assistant
npm install
```

If Node.js is unsupported, install Node.js 20.9+ and open a fresh terminal.

### 2. Create a Supabase project

1. Create a project at [supabase.com](https://supabase.com/) and wait until it is ready.
2. Open **SQL Editor** and run all of `supabase/migrations/0001_init.sql`.
3. In the project's API settings, copy the **Project URL** and **publishable key** (older projects may call it the anon key).
4. In **Authentication → URL Configuration**, set the Site URL to `http://localhost:3000` and add it to Redirect URLs.
5. If email confirmation is enabled, open the email link before signing in.

The migration creates tables and RLS policies so each user can access their own data. Never use a service-role key in the browser.

### 3. Set environment variables

Create `.env.local` from `.env.example`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
notepad .env.local
```

macOS/Linux:

```bash
cp .env.example .env.local
```

Enter your Supabase URL and publishable key:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Replace the sample values with your project details; quotation marks are not required. Do not commit `.env.local` or share API keys and passwords publicly.

### 4. AI chat (optional)

Add these values if you want to use chat:

```dotenv
AI_API_KEY=YOUR_SECRET_API_KEY
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=YOUR_MODEL_NAME
```

`AI_API_KEY` is a server-side secret and must never have a `NEXT_PUBLIC_` prefix. `AI_BASE_URL` is the base URL (usually ending in `/v1`); do not append `/chat/completions`. Enter a model supported by your provider. For another provider, follow its documented URL and model. Leave AI values empty if you do not need chat. Restart the server after editing `.env.local`.

### 5. Run the app

```bash
npm run dev
```

Open `http://localhost:3000`, sign up/sign in, then try creating a task, goal, habit, and memory. Stop with `Ctrl+C`.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint checks |

## Main folders

- `app/`: Next.js UI and server routes.
- `components/`: reusable UI components.
- `lib/`: Supabase clients and shared utilities.
- `supabase/migrations/`: schema, indexes, and RLS policies.
- `.env.example`: configuration template without secrets.

## Privacy and security

Tasks, goals, habits, and memories live in your Supabase project. Chat sends the current message, part of the session history, and some memories to your AI provider. Review its data policy before sending sensitive information. Chat is not stored in the database and may disappear after a page reload. RLS helps isolate account data; before making the app public, independently assess security, rate limits, backups, monitoring, and privacy requirements. Never commit `.env.local`, API keys, service-role keys, passwords, or user data.

## Troubleshooting

| Issue | How to resolve |
| --- | --- |
| Unsupported Node version | Run `node --version`, install Node.js 20.9+, and open a new terminal. |
| Missing Supabase URL/key or data does not load | Check variable names and values in `.env.local`, then restart `npm run dev`. |
| Table queries fail | Run the migration on the correct project and check RLS/policies. |
| Confirmation email redirects incorrectly | Check Site URL and Redirect URLs in Supabase Auth. |
| Chat provider/configuration error | Check API key, base URL, model, quota, then restart the server. |
| Port 3000 is busy | Run `npm run dev -- --port 3001` and open `http://localhost:3001`. |

## Deployment

Choose a host that supports Next.js/Node.js. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and optional AI variables in the host's environment/secret settings. Update Supabase Site URL and Redirect URLs to your production domain, then run `npm run build`. This repository does not provision hosting or a domain; do not upload `.env.local` as a public file.

## License

This repository is licensed under the MIT License. See [LICENSE](LICENSE) for the full terms; redistributions must retain the copyright and license notice.


## Naming and commit conventions

These notes describe the current structure and suggest a consistent approach for new changes; existing file names and history are not automatically renamed or rewritten.

### Naming

- Preserve Next.js `page.tsx`, `layout.tsx`, and `route.ts` names. Use `PascalCase` for components, `camelCase` for TypeScript variables/functions, and the existing kebab-case file style. Do not rename applied Supabase migrations; follow the existing `AGENTS.md` when developing code.
- Prefer descriptive names for new files and folders; use lowercase kebab-case where appropriate, without overriding framework conventions or existing Python/module names. Paths are case-sensitive; update references if a rename is necessary.
- New branch names may describe their purpose, e.g. `feat/short-description` or `fix/short-description`; keep the existing default branch.

### Commits

Recent history mainly uses direct English descriptions. Use a concise imperative subject for new commits, e.g. `Add image preview`, `Fix mobile layout`, `Update setup guide`; do not rewrite existing history.

- Keep each commit focused; inspect `git status`, `git diff`, and `git diff --cached`, then run the checks relevant to the change.
- Never commit secrets, real `.env` files, private data, or unnecessary generated files. Check third-party licenses and retain required notices and attribution.
- Add a `Co-authored-by: Name <email>` trailer only for a real consenting co-author; do not rewrite shared history. On GitHub use **Commit changes…**, or stage specific files and use `git commit -m "Describe the change"`.

</details>
