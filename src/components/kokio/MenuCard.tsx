import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { MenuItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export function MenuCard({ item }: { item: MenuItem }) {
  const { addLine } = useCart();
  return (
    <motion.article
      layout
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 250, damping: 22 }}
      className="group relative rounded-3xl bg-card border border-border overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)] transition-shadow"
    >
      {item.badge && (
        <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-accent text-accent-foreground" style={{ boxShadow: "var(--glow-pink)" }}>
          {item.badge}
        </span>
      )}
      <Link to={`/menu/${item.id}`} className="block relative aspect-square overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          width={1024}
          height={1024}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1">
          {item.tags.map((t) => (
            <span key={t} className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-background/70 backdrop-blur border border-border">
              {t}
            </span>
          ))}
        </div>
      </Link>
      <div className="p-5">
        <Link to={`/menu/${item.id}`}>
          <h3 className="font-display text-xl text-foreground leading-tight group-hover:text-primary transition-colors">
            {item.name}
          </h3>
        </Link>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{item.description}</p>
        <div className="mt-4 flex items-end justify-between">
          <div className="text-xs text-muted-foreground">
            <div>5 pcs · <span className="text-foreground font-semibold">{item.price5} LE</span></div>
            <div>10 pcs · <span className="text-foreground font-semibold">{item.price10} LE</span></div>
          </div>
          <button
            onClick={() => { addLine(item, "5pcs", undefined, 1); toast.success(`${item.name} added`, { description: "5 pcs · added to cart" }); }}
            aria-label={`Add ${item.name} to cart`}
            className="h-11 w-11 rounded-full gradient-neon text-primary-foreground flex items-center justify-center glow-neon transition-transform active:scale-95"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
