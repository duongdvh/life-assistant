"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { AuthScreen } from "@/components/auth-screen";
import { Workspace } from "@/components/workspace";

export function AppShell() {
  const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      setUser(data.user);
      setLoading(false);
    }).catch(() => {
      if (active) setLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [supabase]);

  if (loading) return <main className="loading-screen"><span className="loader" /> Đang mở không gian của bạn…</main>;
  if (!user) return <AuthScreen supabase={supabase} />;
  return <Workspace supabase={supabase} user={user} />;
}
