"use client";

import { useState, type FormEvent } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { ArrowRight, Eye, EyeOff, Sparkles } from "lucide-react";

export function AuthScreen({ supabase }: { supabase: SupabaseClient }) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    setError("");
    const result = mode === "login"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });
    setBusy(false);
    if (result.error) {
      setError(result.error.message);
    } else if (mode === "signup" && !result.data.session) {
      setNotice("Tài khoản đã tạo. Hãy mở email để xác minh rồi đăng nhập.");
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-art" aria-hidden="true">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="art-core"><Sparkles size={30} strokeWidth={1.5} /></div>
        <div className="art-caption"><span className="status-dot" /> Không gian riêng của bạn</div>
      </div>
      <section className="auth-panel">
        <div className="auth-brand"><span className="brand-mark"><Sparkles size={17} /></span><span>morrow<span className="brand-dot">.</span></span></div>
        <div className="auth-copy">
          <p className="eyebrow">AI LIFE ASSISTANT</p>
          <h1>{mode === "login" ? "Chào mừng bạn trở lại." : "Bắt đầu từ điều quan trọng."}</h1>
          <p className="muted">Một nơi yên tĩnh để sắp xếp việc cần làm và tiến gần hơn tới mục tiêu.</p>
        </div>
        <form className="auth-form" onSubmit={submit}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="email" placeholder="ban@example.com" required value={email} onChange={e => setEmail(e.target.value)} />
          <label htmlFor="password">Mật khẩu</label>
          <div className="password-field">
            <input id="password" type={showPassword ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} placeholder="Ít nhất 8 ký tự" required value={password} onChange={e => setPassword(e.target.value)} />
            <button className="icon-button password-toggle" type="button" aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"} onClick={() => setShowPassword(v => !v)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          {notice && <p className="form-success" role="status">{notice}</p>}
          <button className="button button-primary auth-submit" disabled={busy} type="submit">{busy ? "Đang xử lý…" : mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}<ArrowRight size={17} /></button>
        </form>
        <p className="auth-switch">{mode === "login" ? "Bạn chưa có tài khoản?" : "Đã có tài khoản?"} <button type="button" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); setNotice(""); }}>{mode === "login" ? "Đăng ký" : "Đăng nhập"}</button></p>
        <p className="privacy-note">Dữ liệu cá nhân được phân tách theo tài khoản bằng chính sách RLS trong database.</p>
      </section>
    </main>
  );
}
