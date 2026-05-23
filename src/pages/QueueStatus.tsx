import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, CheckCircle2, MessageSquare, MapPin, Hand, ShoppingBag, X, Receipt, Plus } from "lucide-react";
import { Navbar } from "@/components/kokio/Navbar";
import { Footer } from "@/components/kokio/Footer";
import { useQueue } from "@/context/QueueContext";
import { toast } from "sonner";

export default function QueueStatus() {
  const nav = useNavigate();
  const { myTicket, positionOf, etaMinutesFor, nowServing, leaveQueue, markArrived, avgServiceMin } = useQueue();
  const prevStatusRef = useRef<string | undefined>(undefined);

  // Side-effects: notification when called or "almost your turn"
  useEffect(() => {
    if (!myTicket) return;
    const pos = positionOf(myTicket.id);
    if (myTicket.status === "called" && prevStatusRef.current !== "called") {
      toast.success("Table ready!", { description: `Ticket #${myTicket.number} — please head over.` });
    } else if (pos === 2 && prevStatusRef.current !== "almost") {
      toast("Almost your turn!", { description: "1 group ahead of you" });
      prevStatusRef.current = "almost";
      return;
    }
    prevStatusRef.current = myTicket.status;
  }, [myTicket, positionOf]);

  if (!myTicket) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="container py-32 text-center">
          <h1 className="font-display text-4xl">No active ticket</h1>
          <p className="mt-2 text-muted-foreground">Join the queue to grab a number.</p>
          <Link to="/queue" className="mt-6 inline-flex items-center gap-2 px-6 h-12 rounded-full gradient-neon text-primary-foreground font-bold glow-neon">
            Join queue
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const pos = positionOf(myTicket.id);
  const eta = etaMinutesFor(myTicket.id);
  const isCalled = myTicket.status === "called";
  const isSeated = myTicket.status === "seated";
  const totalAhead = pos > 0 ? pos - 1 : 0;
  // Visual progress: assume joined behind ~10 by default
  const baseline = Math.max(totalAhead + 1, 10);
  const progress = Math.min(100, Math.round(((baseline - totalAhead) / baseline) * 100));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="container py-12">
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">Live queue</p>
        <h1 className="font-display text-5xl md:text-6xl">Hi, {myTicket.name.split(" ")[0]} 👋</h1>

        {/* Hero status card */}
        <motion.div
          layout
          className={`mt-8 relative overflow-hidden rounded-[2rem] border p-8 md:p-10 ${
            isSeated ? "border-primary/40 bg-primary/10"
            : isCalled ? "border-accent/50 bg-accent/15 animate-pulse-glow"
            : "border-border bg-card"
          }`}
        >
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Your ticket</p>
              <p className={`font-display leading-none mt-2 ${isCalled ? "text-pink-glow" : "text-neon"}`} style={{ fontSize: "8rem" }}>
                #{myTicket.number}
              </p>
              <p className="mt-3 text-lg">
                {isSeated ? <span className="text-primary font-semibold">Seated! Enjoy.</span>
                  : isCalled ? <span className="text-accent font-semibold">Table ready — please head over!</span>
                  : pos === 1 ? <span className="text-secondary font-semibold">You're up next.</span>
                  : <>You're <span className="font-display text-2xl text-foreground">#{pos}</span> in line</>}
              </p>
              <p className="text-sm text-muted-foreground">Now serving · #{nowServing || "—"}</p>
            </div>

            <div>
              <div className="flex items-end justify-between mb-2">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Estimated wait</span>
                <span className="font-display text-3xl text-primary">{eta} min</span>
              </div>
              <div className="h-3 rounded-full bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ type: "spring", stiffness: 60, damping: 18 }}
                  className="h-full gradient-neon glow-neon"
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{totalAhead} group{totalAhead === 1 ? "" : "s"} ahead · ~{avgServiceMin} min/turn</p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {!myTicket.arrived && !isSeated && (
                  <button
                    onClick={() => { markArrived(myTicket.id); toast.success("You're marked as here", { description: "We'll prioritize you." }); }}
                    className="h-12 rounded-full bg-secondary text-secondary-foreground font-bold inline-flex items-center justify-center gap-2 glow-yellow"
                  >
                    <Hand className="h-4 w-4" /> I'm here
                  </button>
                )}
                <Link
                  to="/menu"
                  className="h-12 rounded-full bg-foreground text-background font-bold inline-flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="h-4 w-4" /> Pre-order
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Simulated SMS preview */}
        <AnimatePresence>
          {isCalled && !isSeated && (
            <motion.div
              key="sms"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="mt-6 max-w-md rounded-2xl border border-border bg-card p-4 flex gap-3"
            >
              <div className="h-10 w-10 rounded-full grid place-items-center bg-primary/15 text-primary shrink-0">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div className="text-sm">
                <p className="font-semibold">KOKIO · SMS</p>
                <p className="text-muted-foreground mt-0.5">
                  Hi {myTicket.name.split(" ")[0]}! Your table is ready{myTicket.assignedTable ? ` — Table #${myTicket.assignedTable}` : ""}. See you in 5 min 🍗
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer card */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <InfoCard icon={Bell} title="Notifications" body="We'll alert you when you're next and when your table is ready." />
          <InfoCard icon={MapPin} title={myTicket.assignedTable ? `Table #${myTicket.assignedTable}` : "Stay close"} body={myTicket.assignedTable ? "Pre-assigned to you on arrival." : "Within ~5 min walk so you don't miss your call."} />
          <InfoCard icon={CheckCircle2} title="Pre-order ready" body={myTicket.preOrderId ? `Linked: ${myTicket.preOrderId}` : "Place a pre-order — it's linked to your ticket."} />
        </div>

        {/* Pre-order details */}
        <div className="mt-8 rounded-3xl border border-border bg-card p-6">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full grid place-items-center bg-primary/15 text-primary">
                <Receipt className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-2xl leading-tight">Your pre-order</h3>
                <p className="text-xs text-muted-foreground">
                  {myTicket.preOrder ? `Order ${myTicket.preOrder.id} · paid by ${myTicket.preOrder.paymentMethod}` : "Add items now and skip the wait when you're seated."}
                </p>
              </div>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-4 h-10 rounded-full bg-foreground text-background text-sm font-bold"
            >
              <Plus className="h-4 w-4" /> {myTicket.preOrder ? "Add more items" : "Book items"}
            </Link>
          </div>

          {myTicket.preOrder && myTicket.preOrder.lines.length > 0 ? (
            <div className="mt-5">
              <ul className="divide-y divide-border">
                {myTicket.preOrder.lines.map((l, i) => (
                  <li key={i} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold truncate">
                        <span className="text-primary mr-1">{l.quantity}×</span>{l.name}
                      </p>
                      {(l.size || l.sauce) && (
                        <p className="text-xs text-muted-foreground truncate">
                          {[l.size, l.sauce].filter(Boolean).join(" · ")}
                        </p>
                      )}
                    </div>
                    <span className="font-display text-lg shrink-0">{l.unitPrice * l.quantity} LE</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                <span className="font-display text-lg">Total</span>
                <span className="font-display text-2xl text-primary">{myTicket.preOrder.total} LE</span>
              </div>
            </div>
          ) : (
            <p className="mt-5 text-sm text-muted-foreground">
              No items yet. Browse the menu and place your order — it'll show up right here so it's ready when you sit down.
            </p>
          )}
        </div>

        {!isSeated && (
          <button
            onClick={() => { leaveQueue(myTicket.id); toast("You left the queue"); nav("/"); }}
            className="mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive"
          >
            <X className="h-4 w-4" /> Leave the queue
          </button>
        )}
      </section>
      <Footer />
    </div>
  );
}

function InfoCard({ icon: Icon, title, body }: { icon: typeof Bell; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <Icon className="h-5 w-5 text-primary" />
      <h3 className="mt-2 font-display text-lg">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{body}</p>
    </div>
  );
}
