import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, Bike, ShoppingBag, Utensils } from "lucide-react";
import { Navbar } from "@/components/kokio/Navbar";
import { Footer } from "@/components/kokio/Footer";
import { FulfillmentMode, useCart } from "@/context/CartContext";

const modes: { key: FulfillmentMode; icon: typeof Bike; label: string; sub: string }[] = [
  { key: "Delivery", icon: Bike,     label: "Delivery",   sub: "30–45 min" },
  { key: "Pickup",   icon: ShoppingBag, label: "Pickup",  sub: "Ready in 15 min" },
  { key: "Table",    icon: Utensils,  label: "Table Order", sub: "Dine in" },
];

export default function Cart() {
  const { lines, setQuantity, removeLine, subtotal, mode, setMode, tableId } = useCart();
  const nav = useNavigate();
  const delivery = mode === "Delivery" ? (subtotal >= 500 ? 0 : 40) : 0;
  const total = subtotal + delivery;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="container py-12">
        <h1 className="font-display text-5xl md:text-6xl">Your Cart</h1>
        {lines.length === 0 ? (
          <div className="mt-12 text-center">
            <p className="text-muted-foreground">Cart's empty. Let's fix that.</p>
            <Link to="/menu" className="mt-6 inline-flex items-center gap-2 px-6 h-12 rounded-full gradient-neon text-primary-foreground font-bold glow-neon">
              Browse menu
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid lg:grid-cols-[1.5fr_1fr] gap-10">
            <div className="space-y-3">
              {lines.map((l) => (
                <div key={l.id} className="rounded-2xl border border-border bg-card p-4 flex items-center gap-4">
                  <img src={l.item.image} alt={l.item.name} width={96} height={96} className="h-20 w-20 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg truncate">{l.item.name}</h3>
                    <p className="text-xs text-muted-foreground">{l.size === "5pcs" ? "5 pcs" : "10 pcs"}{l.sauce && ` · ${l.sauce}`}</p>
                    <p className="text-sm text-primary font-semibold mt-1">{l.unitPrice} LE</p>
                  </div>
                  <div className="inline-flex items-center rounded-full border border-border">
                    <button onClick={() => setQuantity(l.id, l.quantity - 1)} className="h-9 w-9 grid place-items-center" aria-label="Decrease"><Minus className="h-4 w-4" /></button>
                    <span className="w-7 text-center font-semibold">{l.quantity}</span>
                    <button onClick={() => setQuantity(l.id, l.quantity + 1)} className="h-9 w-9 grid place-items-center" aria-label="Increase"><Plus className="h-4 w-4" /></button>
                  </div>
                  <button onClick={() => removeLine(l.id)} aria-label="Remove" className="h-9 w-9 grid place-items-center rounded-full text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <aside className="rounded-3xl border border-border bg-card p-6 h-fit sticky top-20">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">How would you like it?</p>
              <div className="grid grid-cols-3 gap-2 mb-6">
                {modes.map((m) => {
                  const Icon = m.icon;
                  const active = mode === m.key;
                  return (
                    <button
                      key={m.key}
                      onClick={() => setMode(m.key)}
                      className={`p-3 rounded-2xl border text-left transition ${
                        active ? "border-primary bg-primary/10 glow-neon" : "border-border bg-background hover:border-primary/40"
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${active ? "text-primary" : "text-muted-foreground"}`} />
                      <div className="mt-2 text-sm font-semibold">{m.label}</div>
                      <div className="text-[10px] text-muted-foreground">{m.sub}</div>
                    </button>
                  );
                })}
              </div>

              {mode === "Table" && tableId && (
                <div className="mb-4 px-3 py-2 rounded-xl bg-primary/10 border border-primary/30 text-sm">
                  Linked to <span className="font-bold text-primary">Table #{tableId}</span>
                </div>
              )}

              <div className="space-y-2 text-sm">
                <Row label="Subtotal" value={`${subtotal} LE`} />
                <Row label="Delivery" value={delivery === 0 ? "Free" : `${delivery} LE`} />
                <div className="h-px bg-border my-3" />
                <Row label="Total" value={`${total} LE`} bold />
              </div>

              <button
                onClick={() => nav("/checkout")}
                className="mt-6 w-full h-14 rounded-full gradient-neon text-primary-foreground font-bold glow-neon"
              >
                Checkout
              </button>
            </aside>
          </div>
        )}
      </section>
      <Footer />
    </div>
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
