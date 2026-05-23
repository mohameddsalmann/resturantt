import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, ArrowLeft, ShoppingBag } from "lucide-react";
import { Navbar } from "@/components/kokio/Navbar";
import { Footer } from "@/components/kokio/Footer";
import { menu } from "@/data/menu";
import { Size, useCart } from "@/context/CartContext";
import { toast } from "sonner";

const sauces = ["Original", "Spicy", "Honey", "Garlic", "Creamy"];

export default function ProductDetails() {
  const { id } = useParams();
  const item = menu.find((m) => m.id === id);
  const navigate = useNavigate();
  const { addLine } = useCart();
  const [size, setSize] = useState<Size>("5pcs");
  const [sauce, setSauce] = useState(sauces[0]);
  const [qty, setQty] = useState(1);

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="container py-32 text-center">
          <h1 className="font-display text-4xl">Item not found</h1>
          <Link to="/menu" className="mt-6 inline-flex items-center gap-2 text-primary">
            <ArrowLeft className="h-4 w-4" /> Back to menu
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const unit = size === "5pcs" ? item.price5 : item.price10;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="container py-12">
        <Link to="/menu" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Back to menu
        </Link>

        <div className="mt-6 grid lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-[2rem] overflow-hidden border border-border shadow-[var(--shadow-lift)]"
          >
            <div className="h-6 bg-secondary scallop-bottom" />
            <img src={item.image} alt={item.name} width={1024} height={1024} className="w-full aspect-square object-cover" />
          </motion.div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">{item.category}</p>
            <h1 className="font-display text-5xl md:text-6xl mt-2">{item.name}</h1>
            {item.arabic && <p className="mt-1 text-muted-foreground text-lg">{item.arabic}</p>}
            <p className="mt-4 text-muted-foreground max-w-prose">{item.description}</p>

            <div className="mt-8">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Size</p>
              <div className="flex gap-3">
                {(["5pcs","10pcs"] as Size[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`flex-1 h-16 rounded-2xl border font-semibold flex flex-col items-center justify-center transition ${
                      size === s
                        ? "border-primary bg-primary/10 text-primary glow-neon"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span className="text-sm uppercase tracking-wider">{s === "5pcs" ? "5 pieces" : "10 pieces"}</span>
                    <span className="font-display text-xl">{s === "5pcs" ? item.price5 : item.price10} LE</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Sauce</p>
              <div className="flex flex-wrap gap-2">
                {sauces.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSauce(s)}
                    className={`px-4 h-10 rounded-full text-sm font-semibold border transition ${
                      sauce === s
                        ? "bg-accent text-accent-foreground border-accent"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-6">
              <div className="inline-flex items-center rounded-full border border-border bg-card">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-12 w-12 grid place-items-center text-muted-foreground hover:text-foreground" aria-label="Decrease quantity">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-display text-xl">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="h-12 w-12 grid place-items-center text-muted-foreground hover:text-foreground" aria-label="Increase quantity">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <div className="font-display text-3xl text-primary">{unit * qty} LE</div>
            </div>

            <button
              onClick={() => {
                addLine(item, size, sauce, qty);
                toast.success("Added to cart", { description: `${qty} × ${item.name} (${size}, ${sauce})` });
                navigate("/cart");
              }}
              className="mt-8 w-full h-14 rounded-full gradient-neon text-primary-foreground font-bold inline-flex items-center justify-center gap-2 glow-neon"
            >
              <ShoppingBag className="h-5 w-5" /> Add to cart
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
