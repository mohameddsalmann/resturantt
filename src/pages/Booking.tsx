import { useState } from "react";
import { CalendarHeart, Users, Clock, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/kokio/Navbar";
import { Footer } from "@/components/kokio/Footer";
import { toast } from "sonner";

const times = ["13:00","14:30","17:00","18:30","19:30","20:30","21:30","22:30"];

export default function Booking() {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [time, setTime] = useState("19:30");
  const [people, setPeople] = useState(2);
  const [done, setDone] = useState(false);

  const deposit = people * 50;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(true);
    toast.success("Reservation confirmed", { description: `${date} at ${time} for ${people}` });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="container py-12">
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">Book your spot</p>
        <h1 className="font-display text-5xl md:text-7xl">Reserve a Table</h1>

        {done ? (
          <div className="mt-16 max-w-md mx-auto rounded-3xl border border-primary/30 bg-card p-8 text-center">
            <div className="mx-auto h-20 w-20 rounded-full grid place-items-center gradient-neon glow-neon">
              <CheckCircle2 className="h-10 w-10 text-primary-foreground" />
            </div>
            <h2 className="mt-6 font-display text-3xl">You're in!</h2>
            <p className="mt-2 text-muted-foreground">{date} at {time} · {people} guest{people>1?"s":""}</p>
            <p className="mt-1 text-sm">Deposit paid: <span className="text-primary font-bold">{deposit} LE</span></p>
            <p className="mt-4 text-xs text-muted-foreground">Confirmation #BK-{Math.floor(Math.random()*900+100)}</p>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-10 grid lg:grid-cols-[1.3fr_1fr] gap-10">
            <div className="rounded-3xl border border-border bg-card p-6 space-y-6">
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <CalendarHeart className="h-4 w-4 text-primary" /> Date
                </label>
                <input
                  type="date" value={date} min={today} onChange={(e) => setDate(e.target.value)}
                  className="mt-2 w-full h-12 rounded-xl bg-background border border-border px-4 focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" /> Time
                </label>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {times.map((t) => (
                    <button
                      key={t} type="button" onClick={() => setTime(t)}
                      className={`h-11 rounded-xl border font-semibold text-sm ${
                        time === t ? "border-primary bg-primary/10 text-primary glow-neon" : "border-border bg-background text-muted-foreground hover:text-foreground"
                      }`}
                    >{t}</button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" /> Guests
                </label>
                <div className="mt-2 grid grid-cols-8 gap-2">
                  {[1,2,3,4,5,6,7,8].map((n) => (
                    <button
                      key={n} type="button" onClick={() => setPeople(n)}
                      className={`h-11 rounded-xl border font-display text-lg ${
                        people === n ? "border-primary bg-primary/10 text-primary glow-neon" : "border-border bg-background text-muted-foreground hover:text-foreground"
                      }`}
                    >{n}</button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <Field label="Full name" required />
                <Field label="Phone" required type="tel" />
              </div>
            </div>

            <aside className="rounded-3xl border border-border bg-card p-6 h-fit">
              <h3 className="font-display text-2xl">Booking summary</h3>
              <dl className="mt-4 space-y-2 text-sm">
                <Row label="Date" value={date} />
                <Row label="Time" value={time} />
                <Row label="Guests" value={String(people)} />
                <Row label="Deposit" value={`${deposit} LE`} />
              </dl>
              <p className="mt-4 text-xs text-muted-foreground">Deposit is refunded as in-store credit on arrival.</p>
              <button type="submit" className="mt-6 w-full h-14 rounded-full gradient-neon text-primary-foreground font-bold glow-neon">
                Pay deposit & reserve
              </button>
            </aside>
          </form>
        )}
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
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between"><dt className="text-muted-foreground">{label}</dt><dd className="font-semibold">{value}</dd></div>
  );
}
