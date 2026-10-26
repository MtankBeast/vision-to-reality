import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/admin/login")({
  validateSearch: z.object({ redirect: z.string().optional() }),
  head: () => {
    const h = seo("Staff sign in", "Sign in to the TEND staff area.");
    return { meta: [...h.meta, { name: "robots", content: "noindex" }] };
  },
  component: LoginPage,
});

function safePath(p?: string) {
  if (!p) return "/admin";
  try {
    const u = new URL(p, window.location.origin);
    return u.origin === window.location.origin && u.pathname.startsWith("/admin") && u.pathname !== "/admin/login"
      ? u.pathname + u.search
      : "/admin";
  } catch {
    return "/admin";
  }
}

function LoginPage() {
  const { redirect } = Route.useSearch();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({
      email: String(f.get("email") ?? "").trim(),
      password: String(f.get("password") ?? ""),
    });
    setBusy(false);
    if (error) {
      setError("Those details didn't work. Check your email and password.");
      return;
    }
    navigate({ href: safePath(redirect), replace: true });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <div className="w-full max-w-sm rounded-2xl border bg-card p-8 shadow-sm">
        <Logo className="h-9" />
        <h1 className="mt-6 text-2xl font-bold">Staff sign in</h1>
        <p className="mt-1 text-sm text-muted-foreground">For authorised TEND staff only.</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" autoComplete="username" required className="mt-2 h-11" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" autoComplete="current-password" required className="mt-2 h-11" />
          </div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="h-11 w-full" disabled={busy}>
            {busy && <Loader2 className="animate-spin" />} Sign in
          </Button>
        </form>
      </div>
    </div>
  );
}
