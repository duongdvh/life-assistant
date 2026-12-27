import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Life Assistant",
  description: "Trợ lý cá nhân giúp bạn chủ động quản lý cuộc sống.",
};

const themeInit = `try { const t = localStorage.getItem('ala-theme'); if (t === 'light') document.documentElement.dataset.theme = 'light'; } catch {}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        {children}
      </body>
    </html>
  );
}
