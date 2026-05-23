import { ReactNode } from "react";
import { NavLink, useLocation, Link } from "react-router-dom";
import { LayoutDashboard, ListOrdered, UtensilsCrossed, Grid3x3, CalendarHeart, FileText, Bell, ArrowLeft, Users } from "lucide-react";
import { Logo } from "@/components/kokio/Logo";

const items = [
  { to: "/admin",          label: "Overview",  icon: LayoutDashboard, end: true },
  { to: "/admin/queue",    label: "Queue",     icon: Users },
  { to: "/admin/orders",   label: "Orders",    icon: ListOrdered },
  { to: "/admin/menu",     label: "Menu",      icon: UtensilsCrossed },
  { to: "/admin/tables",   label: "Tables",    icon: Grid3x3 },
  { to: "/admin/bookings", label: "Bookings",  icon: CalendarHeart },
  { to: "/admin/invoices", label: "Invoices",  icon: FileText },
];

export function AdminLayout({ children, title }: { children: ReactNode; title: string }) {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen flex bg-background">
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-sidebar">
        <div className="p-5 border-b border-sidebar-border">
          <Logo size="sm" />
          <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Admin Panel</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <NavLink
                key={it.to}
                to={it.to}
                end={it.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 h-11 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? "bg-primary/15 text-primary shadow-[inset_0_0_0_1px_hsl(var(--primary)/0.4)]"
                      : "text-sidebar-foreground hover:text-foreground hover:bg-sidebar-accent"
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {it.label}
              </NavLink>
            );
          })}
        </nav>
        <div className="p-3 border-t border-sidebar-border">
          <Link to="/" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to site
          </Link>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 backdrop-blur bg-background/70 border-b border-border h-16 flex items-center px-6 justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{pathname}</p>
            <h1 className="font-display text-2xl leading-tight">{title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative h-10 w-10 grid place-items-center rounded-full border border-border hover:border-primary/50">
              <Bell className="h-4 w-4" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-accent" />
            </button>
            <div className="h-10 w-10 rounded-full gradient-neon grid place-items-center font-display text-primary-foreground">A</div>
          </div>
        </header>
        <main className="p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
