import { TrendingUp, ShoppingBag, Utensils, Clock } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { dummyOrders, dummyTables, revenueWeek } from "@/data/dummy";

export default function AdminOverview() {
  const pending = dummyOrders.filter((o) => o.status !== "Completed").length;
  const occupied = dummyTables.filter((t) => t.status === "Occupied").length;
  const revenue = revenueWeek.reduce((s, r) => s + r.value, 0);
  const max = Math.max(...revenueWeek.map((r) => r.value));

  const stats = [
    { label: "Total Orders (wk)", value: 184, icon: ShoppingBag, accent: "text-primary" },
    { label: "Revenue (wk)", value: `${(revenue/1000).toFixed(1)}K LE`, icon: TrendingUp, accent: "text-secondary" },
    { label: "Active Tables", value: `${occupied}/${dummyTables.length}`, icon: Utensils, accent: "text-accent" },
    { label: "Pending Orders", value: pending, icon: Clock, accent: "text-primary" },
  ];

  return (
    <AdminLayout title="Dashboard Overview">
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
                <Icon className={`h-5 w-5 ${s.accent}`} />
              </div>
              <p className="mt-3 font-display text-4xl">{s.value}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid lg:grid-cols-[1.5fr_1fr] gap-6">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-2xl">Revenue this week</h3>
            <span className="text-xs text-muted-foreground">in LE</span>
          </div>
          <div className="flex items-end gap-3 h-48">
            {revenueWeek.map((r) => (
              <div key={r.day} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-xl gradient-neon glow-neon"
                  style={{ height: `${(r.value / max) * 100}%` }}
                />
                <span className="text-xs text-muted-foreground">{r.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="font-display text-2xl mb-4">Latest orders</h3>
          <ul className="space-y-3">
            {dummyOrders.slice(0, 5).map((o) => (
              <li key={o.id} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-semibold">{o.id} · {o.customer}</p>
                  <p className="text-xs text-muted-foreground">{o.type} · {o.time}</p>
                </div>
                <span className="font-display text-primary">{o.total} LE</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AdminLayout>
  );
}
