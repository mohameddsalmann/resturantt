import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CreditCard, Banknote, Wallet, CheckCircle2, Clock } from "lucide-react";
import { Navbar } from "@/components/kokio/Navbar";
import { Footer } from "@/components/kokio/Footer";
import { useCart } from "@/context/CartContext";
import { useQueue } from "@/context/QueueContext";
import { toast } from "sonner";

export default function Checkout() {
  const { lines, subtotal, mode, tableId, clear } = useCart();
  const { myTicket, attachPreOrder } = useQueue();
  const nav = useNavigate();
  const [pay, setPay] = useState<"Card" | "Cash" | "Wallet">("Card");
  const [done, setDone] = useState(false);
  const inQueue = !!(myTicket && myTicket.status !== "seated" && myTicket.status !== "left");
  const [payOnArrival, setPayOnArrival] = useState(inQueue);
  const delivery = mode === "Delivery" ? (subtotal >= 500 ? 0 : 40) : 0;
  const deposit = mode === "Table" && !payOnArrival ? 50 : 0;
  const total = subtotal + delivery + deposit;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `KO-${Math.floor(1000 + Math.random() * 9000)}`;
    if (inQueue) {
      attachPreOrder(myTicket.id, orderId, {
        id: orderId,
        lines: lines.map((l) => ({
          name: l.item.name,
          quantity: l.quantity,
          unitPrice: l.unitPrice,
          size: l.size,
          sauce: l.sauce,
        })),
        subtotal,
        total,
        paymentMethod: payOnArrival ? "Pay on arrival" : pay,
        placedAt: Date.now(),
      });
      toast.success(
        payOnArrival ? "Items saved to your ticket" : "Pre-order linked to your queue ticket",
        { description: `Order ${orderId} · Ticket #${myTicket.number}` }
      );
    }
    setDone(true);
    if (!payOnArrival) {
      toast.success("Order confirmed!", { description: `Total ${total} LE · paid by ${pay}` });
    }
    setTimeout(() => {
      clear();
      nav(inQueue ? "/queue/status" : "/");
    }, 2200);
  };

  if (lines.length === 0 && !done) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="container py-32 text-center">
          <h1 className="font-display text-4xl">Nothing to checkout</h1>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="container py-12">
        <h1 className="font-display text-5xl md:text-6xl">Checkout</h1>
        {done ? (
          <div className="mt-16 text-center max-w-md mx-auto">
            <div className="mx-auto h-20 w-20 rounded-full grid place-items-center gradient-neon glow-neon">
              <CheckCircle2 className="h-10 w-10 text-primary-foreground" />
            </div>
            <h2 className="mt-6 font-display text-3xl">Order placed!</h2>
            <p className="mt-2 text-muted-foreground">We're firing up the fryer. You'll be redirected home.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-10 grid lg:grid-cols-[1.4fr_1fr] gap-10">
            <div className="space-y-6">
              {inQueue && (
                <div className="rounded-3xl border border-primary/40 bg-primary/10 p-5">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-full grid place-items-center bg-primary text-primary-foreground shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-xl leading-tight">You're in line · ticket #{myTicket!.number}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Save your selection to your ticket now and pay when you arrive — no table number needed.
                      </p>
                      <label className="mt-3 inline-flex items-center gap-2 text-sm font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={payOnArrival}
                          onChange={(e) => setPayOnArrival(e.target.checked)}
                          className="h-4 w-4 accent-[hsl(var(--primary))]"
                        />
                        Pay on arrival (skip payment & table)
                      </label>
                    </div>
                  </div>
                </div>
              )}

              <Card title="Your details">
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field label="Full name" required />
                  <Field label="Phone" required type="tel" />
                  <Field label="Email" type="email" />
                </div>
              </Card>

              {mode === "Delivery" && !payOnArrival && (
                <Card title="Delivery address">
                  <div className="grid gap-3">
                    <Field label="Street address" required />
                    <div className="grid sm:grid-cols-2 gap-3">
                      <Field label="District" required />
                      <Field label="Apartment / floor" />
                    </div>
                    <Field label="Notes for the driver" />
                  </div>
                </Card>
              )}

              {mode === "Table" && !payOnArrival && (
                <Card title="Table">
                  <div className="grid sm:grid-cols-2 gap-3 items-end">
                    <Field label="Table number" defaultValue={tableId ?? ""} type="number" required />
                    <p className="text-sm text-muted-foreground">A 50 LE deposit secures your table; deducted from your bill.</p>
                  </div>
                </Card>
              )}

              {!payOnArrival && (
              <Card title="Payment">
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { k: "Card",   I: CreditCard },
                    { k: "Cash",   I: Banknote },
                    { k: "Wallet", I: Wallet },
                  ] as const).map((p) => {
                    const active = pay === p.k;
                    return (
                      <button
                        key={p.k}
                        type="button"
                        onClick={() => setPay(p.k)}
                        className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition ${
                          active ? "border-primary bg-primary/10 glow-neon" : "border-border bg-background hover:border-primary/40"
                        }`}
                      >
                        <p.I className={`h-5 w-5 ${active ? "text-primary" : "text-muted-foreground"}`} />
                        <span className="text-sm font-semibold">{p.k}</span>
                      </button>
                    );
                  })}
                </div>
              </Card>
              )}
            </div>

            <aside className="rounded-3xl border border-border bg-card p-6 h-fit sticky top-20">
              <h3 className="font-display text-2xl mb-4">Summary</h3>
              <div className="space-y-2 text-sm max-h-48 overflow-auto pr-1">
                {lines.map((l) => (
                  <div key={l.id} className="flex justify-between text-muted-foreground">
                    <span className="truncate pr-2">{l.quantity} × {l.item.name}</span>
                    <span>{l.unitPrice * l.quantity} LE</span>
                  </div>
                ))}
              </div>
              <div className="h-px bg-border my-4" />
              <div className="space-y-2 text-sm">
                <Row label="Subtotal" value={`${subtotal} LE`} />
                {mode === "Delivery" && !payOnArrival && <Row label="Delivery" value={delivery === 0 ? "Free" : `${delivery} LE`} />}
                {mode === "Table" && !payOnArrival && <Row label="Table deposit" value={`${deposit} LE`} />}
                <div className="h-px bg-border my-3" />
                <Row label={payOnArrival ? "Due on arrival" : "Total"} value={`${total} LE`} bold />
              </div>
              <button type="submit" className="mt-6 w-full h-14 rounded-full gradient-neon text-primary-foreground font-bold glow-neon">
                {payOnArrival ? "Save to my ticket" : `Pay ${total} LE`}
              </button>
            </aside>
          </form>
        )}
      </section>
      <Footer />
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-6">
      <h3 className="font-display text-2xl mb-4">{title}</h3>
      {children}
    </div>
  );
}
function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
      <input {...rest} className="mt-1 w-full h-12 rounded-xl bg-background border border-border px-4 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30" />
    </label>
  );
}
function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={bold ? "font-display text-lg" : "text-muted-foreground"}>{label}</span>
      <span className={bold ? "font-display text-2xl text-primary" : "font-semibold"}>{value}</span>
    </div>
  );
}
