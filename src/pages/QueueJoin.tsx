import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { Users, Utensils, ShoppingBag, Clock } from "lucide-react";
import { Navbar } from "@/components/kokio/Navbar";
import { Footer } from "@/components/kokio/Footer";
import { QueueMode, useQueue } from "@/context/QueueContext";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(60, "Name is too long"),
  phone: z.string().trim().regex(/^[+0-9 ()-]{6,20}$/, "Invalid phone number"),
  partySize: z.number().int().min(1).max(12),
  mode: z.enum(["Dine-in", "Pickup"]),
}).required();

export default function QueueJoin() {
  const nav = useNavigate();
  const { joinQueue, enabled, tickets, avgServiceMin, myTicket } = useQueue();
  const [mode, setMode] = useState<QueueMode>("Dine-in");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [partySize, setPartySize] = useState(2);

  const waiting = tickets.filter((t) => t.status === "waiting" || t.status === "called").length;
  const estMin = waiting * avgServiceMin;

  if (myTicket && myTicket.status !== "seated" && myTicket.status !== "left") {
    nav("/queue/status", { replace: true });
    return null;
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ name, phone, partySize, mode });
    if (!parsed.success) {
      const first = Object.values(parsed.error.flatten().fieldErrors)[0]?.[0];
      toast.error(first ?? "Please check your details");
      return;
    }
    const d = parsed.data;
    const t = joinQueue({ name: d.name!, phone: d.phone!, partySize: d.partySize!, mode: d.mode! });
    toast.success(`You're #${t.number} in line`, { description: `Estimated wait ~${(waiting) * avgServiceMin} min` });
    nav("/queue/status");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="container py-12">
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">Rush hour mode</p>
        <h1 className="font-display text-5xl md:text-7xl">Join the Queue</h1>
        <p className="mt-3 text-muted-foreground max-w-xl">
          Hold your spot from anywhere. We'll ping you when your table's almost ready.
        </p>

        {!enabled && (
          <div className="mt-6 rounded-2xl border border-border bg-card p-4 text-sm text-muted-foreground">
            The queue is currently <span className="text-foreground font-semibold">closed</span> — walk in any time.
          </div>
        )}

        <div className="mt-10 grid lg:grid-cols-[1.3fr_1fr] gap-10">
          <form onSubmit={submit} className="rounded-3xl border border-border bg-card p-6 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Service</p>
              <div className="grid grid-cols-2 gap-3">
                {([
                  { k: "Dine-in" as const, I: Utensils, sub: "Sit, eat, vibe" },
                  { k: "Pickup" as const,  I: ShoppingBag, sub: "Grab and go" },
                ]).map(({ k, I, sub }) => {
                  const active = mode === k;
                  return (
                    <button
                      key={k} type="button" onClick={() => setMode(k)}
                      className={`p-4 rounded-2xl border text-left transition ${
                        active ? "border-primary bg-primary/10 glow-neon" : "border-border bg-background hover:border-primary/40"
                      }`}
                    >
                      <I className={`h-5 w-5 ${active ? "text-primary" : "text-muted-foreground"}`} />
                      <div className="mt-2 font-display text-lg">{k}</div>
                      <div className="text-xs text-muted-foreground">{sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <Field label="Full name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={60} />
              <Field label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} required type="tel" maxLength={20} />
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" /> Party size
              </p>
              <div className="grid grid-cols-8 gap-2">
                {[1,2,3,4,5,6,7,8].map((n) => (
                  <button
                    key={n} type="button" onClick={() => setPartySize(n)}
                    className={`h-11 rounded-xl border font-display text-lg ${
                      partySize === n ? "border-primary bg-primary/10 text-primary glow-neon" : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >{n}</button>
                ))}
              </div>
            </div>

            <button type="submit" className="w-full h-14 rounded-full gradient-neon text-primary-foreground font-bold glow-neon">
              Get my number
            </button>
          </form>

          <aside className="rounded-3xl border border-border bg-card p-6 h-fit">
            <h3 className="font-display text-2xl">Live wait</h3>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <Stat icon={Users} label="In queue" value={waiting} />
              <Stat icon={Clock} label="ETA" value={`${estMin} min`} />
            </div>
            <p className="mt-6 text-xs text-muted-foreground">
              Waits update live based on table turnover. Pre-order while you wait to skip the menu time.
            </p>
          </aside>
        </div>
      </section>
      <Footer />
    </div>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
      <input {...rest} className="mt-1 w-full h-12 rounded-xl bg-background border border-border px-4 text-sm focus:outline-none focus:border-primary" />
    </label>
  );
}
function Stat({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-border p-4 bg-background">
      <Icon className="h-5 w-5 text-primary" />
      <p className="mt-2 text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="font-display text-3xl">{value}</p>
    </div>
  );
}
