import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Camera, ScanLine, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/kokio/Navbar";
import { Footer } from "@/components/kokio/Footer";
import { useCart } from "@/context/CartContext";
import { menu } from "@/data/menu";
import { MenuCard } from "@/components/kokio/MenuCard";

export default function QrTable() {
  const { setMode, setTableId, tableId } = useCart();
  const [scanning, setScanning] = useState(true);
  const [assigned, setAssigned] = useState<number | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      const id = Math.floor(Math.random() * 12) + 1;
      setAssigned(id);
      setTableId(id);
      setMode("Table");
      setScanning(false);
    }, 1800);
    return () => clearTimeout(t);
  }, [setMode, setTableId]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="container py-12">
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">AR table mode</p>
        <h1 className="font-display text-5xl md:text-7xl">Scan to Order</h1>
        <p className="mt-3 text-muted-foreground max-w-xl">
          Point your camera at the QR on your table. We'll link your order to your seat — no waiter required.
        </p>

        <div className="mt-10 grid lg:grid-cols-[1fr_1.3fr] gap-10 items-start">
          <div className="relative rounded-[2rem] overflow-hidden border border-primary/30 bg-gradient-to-br from-tile to-background aspect-square">
            {/* AR camera placeholder */}
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-56 w-56 rounded-3xl border-2 border-primary glow-neon">
                <Corner className="-top-1 -left-1" />
                <Corner className="-top-1 -right-1 rotate-90" />
                <Corner className="-bottom-1 -right-1 rotate-180" />
                <Corner className="-bottom-1 -left-1 -rotate-90" />
                {scanning && (
                  <div className="absolute inset-x-2 top-2 h-1 bg-primary rounded-full animate-pulse-glow" style={{ animation: "pulse-glow 2s ease-in-out infinite" }} />
                )}
                <div className="absolute inset-0 grid place-items-center text-primary">
                  {scanning ? <ScanLine className="h-12 w-12 animate-pulse" /> : <Camera className="h-12 w-12" />}
                </div>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 px-4 py-2 rounded-xl bg-background/70 backdrop-blur border border-border text-center text-sm">
              {scanning ? "Scanning…" : `Connected to table #${assigned}`}
            </div>
          </div>

          <div>
            {assigned && (
              <div className="rounded-3xl border border-primary/40 bg-primary/10 p-6 mb-6">
                <p className="text-xs uppercase tracking-wider text-primary">Table assigned</p>
                <div className="mt-1 flex items-end justify-between">
                  <p className="font-display text-5xl text-neon">#{tableId ?? assigned}</p>
                  <Link to="/menu" className="inline-flex items-center gap-2 px-5 h-12 rounded-full bg-foreground text-background font-bold hover:scale-[1.02] transition">
                    Open menu <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
            <h2 className="font-display text-3xl mb-4">Quick picks for your table</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {menu.slice(0, 4).map((m) => <MenuCard key={m.id} item={m} />)}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

function Corner({ className = "" }: { className?: string }) {
  return <span className={`absolute h-6 w-6 border-t-2 border-l-2 border-primary ${className}`} />;
}
