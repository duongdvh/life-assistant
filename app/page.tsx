import { AppShell } from "@/components/app-shell";
import { Sparkles } from "lucide-react";

function SetupScreen() {
  return (
    <main className="setup-page">
      <div className="setup-card">
        <span className="brand-mark" aria-hidden="true"><Sparkles size={17} /></span>
        <p className="eyebrow">AI LIFE ASSISTANT · BẮT ĐẦU</p>
        <h1>Kết nối không gian dữ liệu</h1>
        <p>Ứng dụng cần URL và publishable key của Supabase để đăng nhập và lưu dữ liệu riêng tư của bạn.</p>
        <ol>
          <li>Tạo project Supabase.</li>
          <li>Chạy migration <code>supabase/migrations/0001_init.sql</code> trong SQL Editor.</li>
          <li>Sao chép <code>.env.example</code> thành <code>.env.local</code> và điền hai giá trị Supabase.</li>
          <li>Khởi động lại ứng dụng bằng <code>npm run dev</code>.</li>
        </ol>
        <a className="text-link" href="https://supabase.com/dashboard" target="_blank" rel="noreferrer">Mở Supabase Dashboard ↗</a>
      </div>
    </main>
  );
}

export default function Home() {
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  return configured ? <AppShell /> : <SetupScreen />;
}
