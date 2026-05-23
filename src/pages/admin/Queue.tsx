import { useMemo } from "react";
import { PhoneCall, SkipForward, Check, Power, Clock, Users, TrendingUp, ListOrdered } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { useQueue } from "@/context/QueueContext";
import { dummyTables } from "@/data/dummy";
import { toast } from "sonner";

export default function AdminQueue() {
  const {
    enabled, setEnabled,
    tickets, nowServing, avgServiceMin, setAvgServiceMin,
    callNext, skipTicket, assignTable, seatTicket, log,
  } = useQueue();

  const waiting = useMemo(
    () => tickets.filter((t) => t.status === "waiting" || t.status === "called")
                 .sort((a, b) => (a.arrived !== b.arrived ? (a.arrived ? -1 : 1) : a.number - b.number)),
    [tickets]
  );
  const freeTables = dummyTables.filter((t) => t.status === "Free").map((t) => t.id);

  // Analytics
  const seated = log.length;
  const avgWaitMin = seated ? Math.round(log.reduce((s, e) => s + e.waitMs, 0) / seated / 60000) : 0;
  const peakHour = useMemo(() => {
    if (!log.length) return "—";
    const counts = new Map<number, number>();
    log.forEach((e) => counts.set(e.hour, (counts.get(e.hour) ?? 0) + 1));
    const [hour] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
    return `${String(hour).padStart(2, "0")}:00`;
  }, [log]);

  // 12-bucket trend (last 12 entries)
  const trend = log.slice(-12).map((e, i) => ({ i, v: Math.max(2, Math.round(e.waitMs / 60000)) }));
  const maxTrend = Math.max(10, ...trend.map((t) => t.v));

  const onCallNext = () => {
    const t = callNext();
    if (!t) { toast("Queue is empty"); return; }
    toast.success(`Called #${t.number} · ${t.name}`);
  };

  const onAssign = (id: string, tableId: number) => {
    assignTable(id, tableId);
    toast.success(`Table #${tableId} assigned`);
  };

  return (
    <AdminLayout title="Rush Hour Queue">
      {/* KPIs + controls */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <Kpi icon={Users} label="In queue" value={waiting.length} accent="text-primary" />
        <Kpi icon={ListOrdered} label="Now serving" value={nowServing ? `#${nowServing}` : "—"} accent="text-accent" />
        <Kpi icon={Clock} label="Avg wait" value={`${avgWaitMin} min`} accent="text-secondary" />
        <Kpi icon={TrendingUp} label="Peak hour" value={peakHour} accent="text-primary" />
      </div>

      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-6">
        {/* Queue list */}
        <div className="rounded-2xl border border-border bg-card overflow-hidden">
          <div className="p-5 border-b border-border flex items-center justify-between gap-3">
            <h3 className="font-display text-2xl">Live queue</h3>
            <button
              onClick={onCallNext}
              className="inline-flex items-center gap-2 px-5 h-11 rounded-full gradient-neon text-primary-foreground font-bold glow-neon"
            >
              <PhoneCall className="h-4 w-4" /> Call next
            </button>
          </div>
          {waiting.length === 0 ? (
            <p className="p-12 text-center text-muted-foreground">Queue is empty.</p>
          ) : (
            <ul className="divide-y divide-border">
              {waiting.map((t) => (
                <li key={t.id} className="p-4 flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-2xl grid place-items-center font-display text-xl shrink-0 ${
                    t.status === "called" ? "bg-accent text-accent-foreground" : "bg-primary/15 text-primary"
                  }`}>
                    {t.number}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">
                      {t.name}
                      {t.arrived && <span className="ml-2 text-[10px] uppercase tracking-wider text-secondary">Arrived</span>}
                      {t.preOrderId && <span className="ml-2 text-[10px] uppercase tracking-wider text-primary">Pre-order</span>}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t.mode} · party {t.partySize} · {t.phone}
                      {t.assignedTable ? ` · Table #${t.assignedTable}` : ""}
                    </p>
                  </div>
                  <span className={`hidden sm:inline px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${
                    t.status === "called" ? "border-accent/50 bg-accent/15 text-accent" : "border-primary/40 bg-primary/10 text-primary"
                  }`}>
                    {t.status}
                  </span>
                  <div className="flex items-center gap-2">
                    {t.mode === "Dine-in" && !t.assignedTable && freeTables.length > 0 && (
                      <select
                        defaultValue=""
                        onChange={(e) => e.target.value && onAssign(t.id, Number(e.target.value))}
                        className="h-9 rounded-full bg-background border border-border px-3 text-xs"
                        aria-label="Assign table"
                      >
                        <option value="" disabled>Assign table</option>
                        {freeTables.map((id) => <option key={id} value={id}>Table #{id}</option>)}
                      </select>
                    )}
                    <button
                      onClick={() => { seatTicket(t.id); toast.success(`Seated #${t.number}`); }}
                      title="Seat / complete"
                      className="h-9 w-9 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => { skipTicket(t.id); toast(`Skipped #${t.number}`); }}
                      title="Skip"
                      className="h-9 w-9 grid place-items-center rounded-full border border-border hover:border-destructive hover:text-destructive"
                    >
                      <SkipForward className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Side panel */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Rush hour mode</p>
                <p className="font-display text-2xl">{enabled ? "Enabled" : "Disabled"}</p>
              </div>
              <button
                onClick={() => { setEnabled(!enabled); toast(enabled ? "Queue disabled" : "Queue enabled"); }}
                aria-pressed={enabled}
                className={`relative inline-flex h-9 w-16 rounded-full transition border ${enabled ? "bg-primary border-primary glow-neon" : "bg-muted border-border"}`}
              >
                <span className={`absolute top-0.5 h-8 w-8 rounded-full bg-background shadow transition-transform ${enabled ? "translate-x-7" : "translate-x-0.5"}`} />
                <Power className="absolute right-2 top-2 h-4 w-4 text-primary-foreground/70 pointer-events-none" />
              </button>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">When on, dine-in customers must join the queue first.</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Avg service time per party</p>
            <div className="mt-3 flex items-center gap-3">
              <input
                type="range" min={2} max={30} value={avgServiceMin}
                onChange={(e) => setAvgServiceMin(Number(e.target.value))}
                className="flex-1 accent-primary"
              />
              <span className="font-display text-2xl text-primary w-16 text-right">{avgServiceMin}m</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Drives the live ETA shown to customers.</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-display text-xl">Wait trend</h3>
            <p className="text-xs text-muted-foreground">Last {trend.length || 0} seated parties (min)</p>
            <div className="mt-4 flex items-end gap-1.5 h-28">
              {trend.length === 0 ? (
                <p className="text-sm text-muted-foreground self-center">No data yet — seat a ticket to populate.</p>
              ) : trend.map((t) => (
                <div key={t.i} className="flex-1 rounded-t-md gradient-neon" style={{ height: `${(t.v / maxTrend) * 100}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

function Kpi({ icon: Icon, label, value, accent }: { icon: typeof Users; label: string; value: string | number; accent: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
        <Icon className={`h-5 w-5 ${accent}`} />
      </div>
      <p className="mt-3 font-display text-4xl">{value}</p>
    </div>
  );
}
