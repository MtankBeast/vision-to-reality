import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { Inbox, LayoutDashboard, LogOut } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { checkAdmin } from "@/lib/enquiries.functions";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin | TEND Property Services" }, { name: "robots", content: "noindex" }] }),
  beforeLoad: async () => {
    const { isAdmin } = await checkAdmin();
    return { isAdmin };
  },
  component: AdminLayout,
});

function AdminLayout() {
  const { isAdmin, user } = Route.useRouteContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/admin/login", replace: true });
  };

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold">No access</h1>
          <p className="mt-2 text-muted-foreground">
            {user.email} is signed in but isn't an authorised administrator.
          </p>
          <Button variant="outline" className="mt-6" onClick={signOut}>Sign out</Button>
        </div>
      </div>
    );
  }

  const nav = "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground";
  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
          <Link to="/admin" aria-label="Admin home"><Logo className="h-8" /></Link>
          <nav aria-label="Admin" className="flex items-center gap-1">
            <Link to="/admin" activeOptions={{ exact: true }} className={nav} activeProps={{ className: "bg-muted text-foreground" }}>
              <LayoutDashboard className="size-4" /> Overview
            </Link>
            <Link to="/admin/enquiries" className={nav} activeProps={{ className: "bg-muted text-foreground" }}>
              <Inbox className="size-4" /> Enquiries
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-sm text-muted-foreground sm:inline">{user.email}</span>
            <Button variant="ghost" size="sm" onClick={signOut}><LogOut /> Sign out</Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
