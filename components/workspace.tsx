"use client";

import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from "react";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, CalendarDays, Check, CheckCircle2,
  Circle, CircleHelp, ClipboardList, Command, Goal as GoalIcon, House, LogOut,
  Menu, Moon, Plus, Sparkles, Sun, Trash2, X,
} from "lucide-react";
import type { ChatMessage, Goal, Habit, Memory, Section, Task, WorkspaceData } from "@/lib/types";

const navigation: { id: Section; label: string; icon: typeof House }[] = [
  { id: "overview", label: "Tổng quan", icon: House },
  { id: "tasks", label: "Công việc", icon: ClipboardList },
  { id: "goals", label: "Mục tiêu", icon: GoalIcon },
  { id: "habits", label: "Thói quen", icon: CheckCircle2 },
  { id: "memories", label: "Ghi nhớ", icon: CircleHelp },
  { id: "assistant", label: "Trợ lý AI", icon: Sparkles },
];

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const emptyData: WorkspaceData = { tasks: [], goals: [], habits: [], checkedHabitIds: [], memories: [] };

export function Workspace({ supabase, user }: { supabase: SupabaseClient; user: User }) {
  const [section, setSection] = useState<Section>("overview");
  const [data, setData] = useState<WorkspaceData>(emptyData);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [theme, setTheme] = useState("dark");
  const [menuOpen, setMenuOpen] = useState(false);

  const load = useCallback(async () => {
    setError("");
    const date = today();
    const [tasks, goals, habits, checkins, memories] = await Promise.all([
      supabase.from("tasks").select("id,title,due_date,priority,completed_at,created_at").order("created_at", { ascending: false }),
      supabase.from("goals").select("id,title,progress,target_date,created_at").order("created_at", { ascending: false }),
      supabase.from("habits").select("id,title,created_at").order("created_at", { ascending: false }),
      supabase.from("habit_checkins").select("habit_id").eq("checkin_date", date),
      supabase.from("memories").select("id,content,created_at").order("created_at", { ascending: false }),
    ]);
    const failure = [tasks, goals, habits, checkins, memories].find(result => result.error)?.error;
    if (failure) {
      setError("Chưa tải được dữ liệu. Kiểm tra migration Supabase và quyền truy cập rồi thử tải lại.");
    } else {
      setData({
        tasks: (tasks.data ?? []) as Task[],
        goals: (goals.data ?? []) as Goal[],
        habits: (habits.data ?? []) as Habit[],
        checkedHabitIds: (checkins.data ?? []).map(row => row.habit_id as string),
        memories: (memories.data ?? []) as Memory[],
      });
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    const saved = localStorage.getItem("ala-theme");
    if (saved === "light") setTheme("light");
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem("ala-theme", theme); }, [theme]);

  async function mutate(action: () => Promise<{ error: { message: string } | null }>) {
    setBusy(true);
    setError("");
    try {
      const result = await action();
      if (result.error) setError("Thao tác chưa thành công. Hãy thử lại.");
      else await load();
    } catch {
      setError("Không kết nối được database. Kiểm tra mạng và cấu hình Supabase.");
    } finally {
      setBusy(false);
    }
  }

  const signOut = async () => { await supabase.auth.signOut(); };
  const title = navigation.find(item => item.id === section)?.label ?? "Tổng quan";
  const open = (next: Section) => { setSection(next); setMenuOpen(false); };

  return (
    <div className="app-frame">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-top">
          <a className="app-brand" href="#home" onClick={e => { e.preventDefault(); open("overview"); }}><span className="brand-mark"><Sparkles size={17} /></span><span>morrow<span className="brand-dot">.</span></span></a>
          <button className="icon-button mobile-close" aria-label="Đóng menu" onClick={() => setMenuOpen(false)}><X size={18} /></button>
        </div>
        <div className="workspace-label"><span className="workspace-avatar">{(user.email?.[0] ?? "A").toUpperCase()}</span><span><strong>Không gian cá nhân</strong><small>Gói cá nhân</small></span><span className="chevron">⌄</span></div>
        <p className="nav-caption">KHÔNG GIAN CỦA BẠN</p>
        <nav className="side-nav" aria-label="Điều hướng chính">
          {navigation.map(({ id, label, icon: Icon }) => <button key={id} className={`nav-item ${section === id ? "nav-active" : ""}`} aria-current={section === id ? "page" : undefined} onClick={() => open(id)}><Icon size={18} strokeWidth={1.8} /><span>{label}</span>{id === "assistant" && <span className="nav-sparkle"><Sparkles size={13} /></span>}</button>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip"><span className="tip-icon"><Sparkles size={15} /></span><div><strong>Mỗi ngày một chút</strong><p>Tiến bộ nhỏ cũng là tiến bộ.</p></div></div>
          <div className="account-row"><div className="profile-avatar">{(user.email?.[0] ?? "A").toUpperCase()}</div><div className="account-copy"><strong>{user.email?.split("@")[0] ?? "Bạn"}</strong><small>{user.email}</small></div><button className="icon-button" title="Đăng xuất" aria-label="Đăng xuất" onClick={signOut}><LogOut size={17} /></button></div>
        </div>
      </aside>
      {menuOpen && <button aria-label="Đóng menu" className="sidebar-scrim" onClick={() => setMenuOpen(false)} />}
      <main className="main-area">
        <header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu" aria-label="Mở menu" onClick={() => setMenuOpen(true)}><Menu size={20} /></button><span className="breadcrumb">Không gian cá nhân <span>/</span> <strong>{title}</strong></span></div><div className="topbar-right"><span className="today-label"><CalendarDays size={15} /> {new Intl.DateTimeFormat("vi-VN", { weekday: "short", day: "numeric", month: "short" }).format(new Date())}</span><button className="icon-button theme-button" aria-label={theme === "dark" ? "Bật giao diện sáng" : "Bật giao diện tối"} title={theme === "dark" ? "Giao diện sáng" : "Giao diện tối"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}</button><div className="top-avatar">{(user.email?.[0] ?? "A").toUpperCase()}</div></div></header>
        <div className="content-area">
          {error && <div className="notice notice-error" role="alert"><span>{error}</span><button className="icon-button" aria-label="Đóng thông báo" onClick={() => setError("")}><X size={17} /></button></div>}
          {loading ? <div className="content-loading"><span className="loader" /> Đang tải dữ liệu…</div> : <>
            {section === "overview" && <Overview data={data} user={user} go={open} />}
            {section === "tasks" && <Tasks supabase={supabase} data={data} user={user} busy={busy} mutate={mutate} />}
            {section === "goals" && <Goals supabase={supabase} data={data} user={user} busy={busy} mutate={mutate} />}
            {section === "habits" && <Habits supabase={supabase} data={data} user={user} busy={busy} mutate={mutate} />}
            {section === "memories" && <Memories supabase={supabase} data={data} user={user} busy={busy} mutate={mutate} />}
            {section === "assistant" && <Assistant />}
          </>}
        </div>
        <nav className="mobile-nav" aria-label="Điều hướng nhanh">{([navigation[0], navigation[1], navigation[5], navigation[4]]).map(({ id, label, icon: Icon }) => <button key={id} className={section === id ? "mobile-nav-active" : ""} onClick={() => open(id)}><Icon size={19} /><span>{label}</span></button>)}</nav>
      </main>
    </div>
  );
}

function PageIntro({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className="page-intro"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="muted intro-description">{description}</p></div>{action}</div>;
}

function Overview({ data, user, go }: { data: WorkspaceData; user: User; go: (section: Section) => void }) {
  const remaining = data.tasks.filter(task => !task.completed_at);
  const todayTasks = remaining.filter(task => !task.due_date || task.due_date <= today());
  const doneHabits = data.checkedHabitIds.length;
  const avgGoal = data.goals.length ? Math.round(data.goals.reduce((sum, goal) => sum + goal.progress, 0) / data.goals.length) : 0;
  const name = user.email?.split("@")[0] ?? "bạn";
  return <>
    <PageIntro eyebrow="THỨC DẬY VỚI MỘT Ý ĐỊNH" title={`Chào ${name}, hôm nay mình bắt đầu nhé.`} description="Không cần làm tất cả. Chọn điều quan trọng nhất và đi từng bước." action={<button className="button button-primary" onClick={() => go("tasks")}><Plus size={17} /> Thêm công việc</button>} />
    <section className="focus-banner"><div className="focus-glow" /><div className="focus-copy"><div className="focus-label"><span className="live-dot" /> NHỊP ĐỘ HÔM NAY</div><h2>{todayTasks.length ? `Bạn có ${todayTasks.length} việc cần chú ý.` : "Một khoảng trống để bắt đầu điều mới."}</h2><p>{data.habits.length ? `${doneHabits}/${data.habits.length} thói quen đã hoàn thành hôm nay.` : "Thêm một thói quen nhỏ để tạo nhịp cho ngày mới."}</p><button className="focus-link" onClick={() => go("tasks")}>Xem kế hoạch <ArrowRight size={16} /></button></div><div className="focus-orb"><div><span>{data.habits.length ? Math.round(doneHabits / data.habits.length * 100) : 0}%</span><small>HÔM NAY</small></div></div><div className="focus-index">01 <span>/</span> 04</div></section>
    <div className="stat-grid"><StatCard label="Công việc đang mở" value={String(remaining.length).padStart(2, "0")} note={`${data.tasks.length - remaining.length} đã hoàn thành`} icon={<ClipboardList size={17} />} tint="cyan" /><StatCard label="Tiến độ mục tiêu" value={`${avgGoal}%`} note={`${data.goals.length} mục tiêu đang theo dõi`} icon={<GoalIcon size={17} />} tint="violet" /><StatCard label="Thói quen hôm nay" value={`${doneHabits}/${data.habits.length}`} note="mỗi lần đều có ý nghĩa" icon={<CheckCircle2 size={17} />} tint="mint" /></div>
    <div className="overview-grid">
      <section className="surface-card task-preview"><div className="card-heading"><div><p className="eyebrow">VIỆC CẦN LÀM</p><h2>Ưu tiên hôm nay</h2></div><button className="subtle-link" onClick={() => go("tasks")}>Tất cả <ArrowRight size={15} /></button></div>
        {remaining.length ? <div className="preview-list">{remaining.slice(0, 4).map(task => <div className="preview-task" key={task.id}><span className={`priority-mark priority-${task.priority}`} /><div className="preview-task-copy"><strong>{task.title}</strong><small>{task.due_date ? `Hạn ${new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "short" }).format(new Date(`${task.due_date}T12:00:00`))}` : "Chưa đặt hạn"}</small></div><ArrowUpRight size={15} className="soft-icon" /></div>)}</div> : <EmptyInline title="Chưa có việc nào" text="Bạn có thể thêm một việc nhỏ để bắt đầu." onClick={() => go("tasks")} action="Thêm việc" />}
      </section>
      <section className="surface-card goal-preview"><div className="card-heading"><div><p className="eyebrow">ĐIỀU BẠN ĐANG XÂY</p><h2>Mục tiêu</h2></div><button className="icon-button" aria-label="Mở mục tiêu" onClick={() => go("goals")}><ArrowUpRight size={17} /></button></div>
        {data.goals.length ? <div className="goal-mini-list">{data.goals.slice(0, 3).map(goal => <div className="goal-mini" key={goal.id}><div className="goal-mini-top"><strong>{goal.title}</strong><span>{goal.progress}%</span></div><div className="progress-track"><span style={{ width: `${goal.progress}%` }} /></div><small>{goal.target_date ? `Đến ${new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "short" }).format(new Date(`${goal.target_date}T12:00:00`))}` : "Tiếp tục từng bước"}</small></div>)}</div> : <EmptyInline title="Mục tiêu đầu tiên" text="Viết điều bạn muốn tiến gần hơn tới." onClick={() => go("goals")} action="Tạo mục tiêu" />}
      </section>
    </div>
    <section className="assistant-prompt"><div className="assistant-prompt-icon"><Sparkles size={19} /></div><div><strong>Cần sắp xếp lại suy nghĩ?</strong><p>Trợ lý có thể cùng bạn nhìn rõ việc ưu tiên tiếp theo.</p></div><button className="button button-secondary" onClick={() => go("assistant")}>Bắt đầu trò chuyện <ArrowRight size={16} /></button></section>
    <p className="privacy-footnote"><span className="privacy-dot" /> Chỉ những ghi nhớ bạn chủ động lưu mới được dùng làm ngữ cảnh cho AI.</p>
  </>;
}

function StatCard({ label, value, note, icon, tint }: { label: string; value: string; note: string; icon: ReactNode; tint: string }) {
  return <div className={`stat-card stat-${tint}`}><div className="stat-top"><span>{label}</span><span className="stat-icon">{icon}</span></div><div className="stat-value">{value}</div><div className="stat-note">{note}</div><span className="stat-spark" aria-hidden="true"><ArrowDownRight size={18} /></span></div>;
}

function EmptyInline({ title, text, action, onClick }: { title: string; text: string; action: string; onClick: () => void }) {
  return <div className="empty-inline"><span className="empty-icon"><Circle size={18} /></span><div><strong>{title}</strong><p>{text}</p></div><button className="text-link" onClick={onClick}>{action}</button></div>;
}

function Tasks({ supabase, data, user, busy, mutate }: { supabase: SupabaseClient; data: WorkspaceData; user: User; busy: boolean; mutate: (action: () => Promise<{ error: { message: string } | null }>) => Promise<void> }) {
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("normal");
  const [showForm, setShowForm] = useState(false);
  const [showDone, setShowDone] = useState(false);
  const tasks = data.tasks.filter(task => showDone || !task.completed_at);
  async function add(event: FormEvent) {
    event.preventDefault();
    const clean = title.trim();
    if (!clean) return;
    await mutate(() => supabase.from("tasks").insert({ user_id: user.id, title: clean, due_date: due || null, priority }));
    setTitle(""); setDue(""); setPriority("normal"); setShowForm(false);
  }
  return <>
    <PageIntro eyebrow="TỪNG BƯỚC MỘT" title="Công việc" description="Ghi lại điều cần làm, rồi tập trung vào việc tiếp theo." action={<button className="button button-primary" onClick={() => setShowForm(v => !v)}><Plus size={17} /> Thêm việc</button>} />
    {showForm && <form className="surface-card inline-form" onSubmit={add}><label className="sr-only" htmlFor="task-title">Tên công việc</label><input id="task-title" maxLength={180} autoFocus placeholder="Việc bạn muốn hoàn thành…" value={title} onChange={e => setTitle(e.target.value)} required /><label className="sr-only" htmlFor="task-date">Ngày hạn</label><input id="task-date" type="date" value={due} onChange={e => setDue(e.target.value)} /><select aria-label="Mức ưu tiên" value={priority} onChange={e => setPriority(e.target.value as Task["priority"])}><option value="low">Thấp</option><option value="normal">Bình thường</option><option value="high">Ưu tiên cao</option></select><button className="button button-primary" disabled={busy}>Lưu việc</button></form>}
    <section className="surface-card list-card"><div className="list-toolbar"><div><span className="list-count">{tasks.length}</span><span className="muted"> công việc {showDone ? "" : "đang mở"}</span></div><button className="subtle-link" onClick={() => setShowDone(v => !v)}>{showDone ? "Ẩn việc đã xong" : "Hiện cả việc đã xong"}</button></div>
      {tasks.length ? <div className="task-list">{tasks.map(task => <div className={`task-row ${task.completed_at ? "task-completed" : ""}`} key={task.id}><button className="check-button" aria-label={task.completed_at ? `Đánh dấu chưa xong: ${task.title}` : `Hoàn thành: ${task.title}`} onClick={() => void mutate(() => supabase.from("tasks").update({ completed_at: task.completed_at ? null : new Date().toISOString() }).eq("id", task.id))}>{task.completed_at ? <CheckCircle2 size={21} /> : <Circle size={21} />}</button><div className="task-row-copy"><strong>{task.title}</strong><div className="task-meta"><span className={`priority-pill pill-${task.priority}`}>{task.priority === "high" ? "Ưu tiên cao" : task.priority === "low" ? "Ưu tiên thấp" : "Bình thường"}</span>{task.due_date && <span><CalendarDays size={13} /> {new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "short" }).format(new Date(`${task.due_date}T12:00:00`))}</span>}</div></div><button className="icon-button delete-button" aria-label={`Xóa ${task.title}`} onClick={() => { if (window.confirm("Xóa công việc này?")) void mutate(() => supabase.from("tasks").delete().eq("id", task.id)); }}><Trash2 size={16} /></button></div>)}</div> : <EmptyState title={showDone ? "Chưa có công việc" : "Bạn đang có khoảng trống"} text={showDone ? "Công việc đã hoàn thành sẽ xuất hiện ở đây." : "Thêm một việc nhỏ để tạo đà cho ngày hôm nay."} />}
    </section>
  </>;
}

function Goals({ supabase, data, user, busy, mutate }: { supabase: SupabaseClient; data: WorkspaceData; user: User; busy: boolean; mutate: (action: () => Promise<{ error: { message: string } | null }>) => Promise<void> }) {
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("");
  const [showForm, setShowForm] = useState(false);
  async function add(event: FormEvent) { event.preventDefault(); const clean = title.trim(); if (!clean) return; await mutate(() => supabase.from("goals").insert({ user_id: user.id, title: clean, target_date: target || null })); setTitle(""); setTarget(""); setShowForm(false); }
  return <>
    <PageIntro eyebrow="ĐƯỜNG DÀI, BƯỚC NHỎ" title="Mục tiêu" description="Chia điều quan trọng thành tiến độ có thể nhìn thấy." action={<button className="button button-primary" onClick={() => setShowForm(v => !v)}><Plus size={17} /> Tạo mục tiêu</button>} />
    {showForm && <form className="surface-card inline-form" onSubmit={add}><label className="sr-only" htmlFor="goal-title">Tên mục tiêu</label><input id="goal-title" maxLength={180} autoFocus placeholder="Bạn muốn tiến gần hơn tới điều gì?" value={title} onChange={e => setTitle(e.target.value)} required /><label className="sr-only" htmlFor="goal-date">Ngày mục tiêu</label><input id="goal-date" type="date" value={target} onChange={e => setTarget(e.target.value)} /><button className="button button-primary" disabled={busy}>Tạo mục tiêu</button></form>}
    <div className="goal-grid">{data.goals.map(goal => <article className="surface-card goal-card" key={goal.id}><div className="goal-card-head"><span className="goal-badge"><GoalIcon size={18} /></span><button className="icon-button delete-button" aria-label={`Xóa mục tiêu ${goal.title}`} onClick={() => { if (window.confirm("Xóa mục tiêu này?")) void mutate(() => supabase.from("goals").delete().eq("id", goal.id)); }}><Trash2 size={16} /></button></div><h2>{goal.title}</h2><div className="goal-progress-label"><span>Tiến độ</span><strong>{goal.progress}%</strong></div><div className="progress-track progress-large"><span style={{ width: `${goal.progress}%` }} /></div><div className="goal-card-foot"><span>{goal.target_date ? `Hạn ${new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${goal.target_date}T12:00:00`))}` : "Tiến từng bước"}</span><button className="small-action" disabled={busy || goal.progress >= 100} onClick={() => void mutate(() => supabase.from("goals").update({ progress: Math.min(100, goal.progress + 10) }).eq("id", goal.id))}>+10%</button></div></article>)}</div>
    {!data.goals.length && <EmptyState title="Một điều bạn muốn vun đắp?" text="Tạo mục tiêu đầu tiên. Tiến độ do bạn tự cập nhật, AI chưa tự thay đổi." />}
  </>;
}

function Habits({ supabase, data, user, busy, mutate }: { supabase: SupabaseClient; data: WorkspaceData; user: User; busy: boolean; mutate: (action: () => Promise<{ error: { message: string } | null }>) => Promise<void> }) {
  const [title, setTitle] = useState("");
  const [showForm, setShowForm] = useState(false);
  async function add(event: FormEvent) { event.preventDefault(); const clean = title.trim(); if (!clean) return; await mutate(() => supabase.from("habits").insert({ user_id: user.id, title: clean })); setTitle(""); setShowForm(false); }
  async function toggle(habit: Habit, checked: boolean) {
    await mutate(() => checked
      ? supabase.from("habit_checkins").delete().eq("habit_id", habit.id).eq("checkin_date", today())
      : supabase.from("habit_checkins").insert({ user_id: user.id, habit_id: habit.id, checkin_date: today() }));
  }
  return <>
    <PageIntro eyebrow="NHỮNG ĐIỀU LẶP LẠI TẠO NÊN BẠN" title="Thói quen" description="Chọn nhịp phù hợp với bạn. Hoàn thành một lần là đáng ghi nhận." action={<button className="button button-primary" onClick={() => setShowForm(v => !v)}><Plus size={17} /> Thêm thói quen</button>} />
    {showForm && <form className="surface-card inline-form" onSubmit={add}><label className="sr-only" htmlFor="habit-title">Tên thói quen</label><input id="habit-title" maxLength={120} autoFocus placeholder="Ví dụ: đọc 10 phút, đi bộ…" value={title} onChange={e => setTitle(e.target.value)} required /><button className="button button-primary" disabled={busy}>Lưu thói quen</button></form>}
    <section className="surface-card habit-card"><div className="card-heading"><div><p className="eyebrow">HÔM NAY · {new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "long" }).format(new Date())}</p><h2>Nhịp của bạn</h2></div><span className="habit-total">{data.checkedHabitIds.length}<span> / {data.habits.length}</span></span></div>
      {data.habits.length ? <div className="habit-list">{data.habits.map(habit => { const checked = data.checkedHabitIds.includes(habit.id); return <div className={`habit-row ${checked ? "habit-done" : ""}`} key={habit.id}><button className="habit-check" disabled={busy} aria-label={checked ? `Bỏ đánh dấu ${habit.title}` : `Hoàn thành ${habit.title}`} onClick={() => void toggle(habit, checked)}>{checked ? <Check size={17} /> : <Plus size={17} />}</button><div><strong>{habit.title}</strong><small>{checked ? "Đã dành thời gian cho việc này" : "Một lần nhỏ hôm nay"}</small></div><button className="icon-button delete-button" aria-label={`Xóa thói quen ${habit.title}`} onClick={() => { if (window.confirm("Xóa thói quen và lịch sử của thói quen này?")) void mutate(() => supabase.from("habits").delete().eq("id", habit.id)); }}><Trash2 size={16} /></button></div>; })}</div> : <EmptyInline title="Tạo nhịp đầu tiên" text="Bắt đầu với thói quen nhỏ, dễ lặp lại." action="Thêm thói quen" onClick={() => setShowForm(true)} />}
    </section>
  </>;
}

function Memories({ supabase, data, user, busy, mutate }: { supabase: SupabaseClient; data: WorkspaceData; user: User; busy: boolean; mutate: (action: () => Promise<{ error: { message: string } | null }>) => Promise<void> }) {
  const [content, setContent] = useState("");
  async function add(event: FormEvent) { event.preventDefault(); const clean = content.trim(); if (!clean) return; await mutate(() => supabase.from("memories").insert({ user_id: user.id, content: clean })); setContent(""); }
  return <>
    <PageIntro eyebrow="BẠN LÀ NGƯỜI QUYẾT ĐỊNH ĐIỀU ĐƯỢC GIỮ LẠI" title="Ghi nhớ" description="Chỉ nội dung bạn chủ động lưu ở đây mới được gửi làm ngữ cảnh cho trợ lý." />
    <form className="surface-card memory-form" onSubmit={add}><label htmlFor="memory-content">Ghi nhớ mới</label><textarea id="memory-content" maxLength={1000} rows={3} placeholder="Ví dụ: Tôi thích chia việc lớn thành các bước 20 phút…" value={content} onChange={e => setContent(e.target.value)} required /><div className="memory-form-foot"><span>{content.length}/1000 · Có thể xóa bất cứ lúc nào</span><button className="button button-primary" disabled={busy || !content.trim()}><Plus size={16} /> Lưu ghi nhớ</button></div></form>
    <div className="memory-list">{data.memories.map(memory => <article className="surface-card memory-item" key={memory.id}><span className="memory-symbol"><Command size={17} /></span><div><p>{memory.content}</p><small>Đã lưu {new Intl.DateTimeFormat("vi-VN", { dateStyle: "medium" }).format(new Date(memory.created_at))}</small></div><button className="icon-button delete-button" aria-label="Xóa ghi nhớ" onClick={() => { if (window.confirm("Xóa ghi nhớ này? AI sẽ không còn nhận nội dung này.")) void mutate(() => supabase.from("memories").delete().eq("id", memory.id)); }}><Trash2 size={16} /></button></article>)}</div>
    {!data.memories.length && <EmptyState title="Bộ nhớ đang trống" text="AI không tự thu thập thông tin. Bạn chọn điều gì được lưu tại đây." />}
  </>;
}

function Assistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function send(text: string) {
    const clean = text.trim();
    if (!clean || busy) return;
    const previous = messages.slice(-10);
    setMessages([...messages, { role: "user", content: clean }]);
    setInput(""); setBusy(true); setError("");
    try {
      const response = await fetch("/api/assistant/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ message: clean, history: previous }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Chưa gửi được tin nhắn.");
      setMessages(current => [...current, { role: "assistant", content: payload.reply }]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Không kết nối được trợ lý.");
    } finally { setBusy(false); }
  }
  function submit(event: FormEvent) { event.preventDefault(); void send(input); }
  return <>
    <PageIntro eyebrow="MỘT NGƯỜI ĐỒNG HÀNH ĐỂ SUY NGHĨ CÙNG" title="Trợ lý AI" description="AI chỉ trả lời và đề xuất. Mọi thay đổi dữ liệu vẫn do bạn tự quyết định." />
    <section className="surface-card chat-card"><div className="chat-heading"><div className="chat-avatar"><Sparkles size={18} /></div><div><strong>Trợ lý của bạn</strong><small><span className="status-dot" /> Chỉ dùng ghi nhớ bạn đã chủ động lưu</small></div><span className="chat-badge">PREVIEW</span></div>
      <div className="chat-body" aria-live="polite">{messages.length === 0 ? <div className="chat-welcome"><div className="chat-welcome-orb"><Sparkles size={22} /></div><h2>Mình có thể giúp gì?</h2><p>Hãy bắt đầu bằng một câu hỏi, ý tưởng hoặc điều bạn muốn sắp xếp.</p><div className="suggestion-list">{["Giúp tôi chia một việc lớn thành các bước nhỏ", "Tôi nên ưu tiên điều gì hôm nay?", "Cùng tôi lập một kế hoạch học tập"].map(item => <button key={item} className="suggestion" onClick={() => void send(item)}>{item}<ArrowUpRight size={15} /></button>)}</div></div> : <div className="message-list">{messages.map((message, i) => <div className={`message message-${message.role}`} key={`${i}-${message.role}`}><span className="message-avatar">{message.role === "assistant" ? <Sparkles size={15} /> : ("B")}</span><div className="message-bubble">{message.content}</div></div>)}{busy && <div className="message message-assistant"><span className="message-avatar"><Sparkles size={15} /></span><div className="message-bubble typing"><i /><i /><i /></div></div>}</div>}</div>
      {error && <p className="chat-error" role="alert">{error}</p>}
      <form className="chat-compose" onSubmit={submit}><label className="sr-only" htmlFor="chat-input">Tin nhắn gửi trợ lý</label><textarea id="chat-input" rows={1} maxLength={4000} placeholder="Viết điều bạn đang nghĩ…" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(input); } }} /><button className="send-button" type="submit" aria-label="Gửi tin nhắn" disabled={busy || !input.trim()}><ArrowRight size={19} /></button></form>
      <p className="chat-disclaimer">Không nhập thông tin nhạy cảm. Nội dung cuộc chat này chưa được lưu sau khi tải lại trang.</p>
    </section>
  </>;
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return <div className="empty-state"><span className="empty-state-icon"><Circle size={24} /></span><h2>{title}</h2><p>{text}</p></div>;
}
