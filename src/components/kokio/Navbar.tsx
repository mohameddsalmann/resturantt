import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, LayoutDashboard } from "lucide-react";
import { Logo } from "./Logo";
import { useCart } from "@/context/CartContext";
import { Badge } from "@/components/ui/badge";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/queue", label: "Queue" },
  { to: "/booking", label: "Book Table" },
  { to: "/qr", label: "Scan QR" },
];

export function Navbar() {
  const { itemCount } = useCart();
  const { pathname } = useLocation();
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" aria-label="KOKIO home"><Logo size="sm" /></Link>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  active
                    ? "bg-primary/15 text-primary shadow-[inset_0_0_0_1px_hsl(var(--primary)/0.4)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/admin"
            className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition"
          >
            <LayoutDashboard className="h-3.5 w-3.5" /> Admin
          </Link>
          <Link
            to="/cart"
            className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full font-semibold gradient-neon text-primary-foreground glow-neon"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="text-sm">Cart</span>
            {itemCount > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-accent text-accent-foreground border-2 border-background">
                {itemCount}
              </Badge>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
