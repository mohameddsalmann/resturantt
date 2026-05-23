import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/kokio/Navbar";
import { QueueBanner } from "@/components/kokio/QueueBanner";
import { Footer } from "@/components/kokio/Footer";
import { MenuCard } from "@/components/kokio/MenuCard";
import { categories, menu, tagOptions, Category, Tag } from "@/data/menu";

export default function Menu() {
  const [cat, setCat] = useState<Category | "All">("All");
  const [tags, setTags] = useState<Tag[]>([]);

  const items = useMemo(() => menu.filter((m) => {
    const okCat = cat === "All" || m.category === cat;
    const okTag = tags.length === 0 || tags.every((t) => m.tags.includes(t));
    return okCat && okTag;
  }), [cat, tags]);

  const toggleTag = (t: Tag) => setTags((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <QueueBanner />
      <section className="container py-14">
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">Eat the rainbow of glaze</p>
        <h1 className="font-display text-5xl md:text-7xl">The Menu</h1>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {(["All", ...categories] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-5 h-11 rounded-full text-sm font-semibold border transition-all ${
                cat === c
                  ? "bg-primary text-primary-foreground border-primary glow-neon"
                  : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-muted-foreground mr-2">Filter:</span>
          {tagOptions.map((t) => {
            const on = tags.includes(t);
            return (
              <button
                key={t}
                onClick={() => toggleTag(t)}
                className={`px-3 h-8 rounded-full text-xs font-semibold border capitalize transition ${
                  on
                    ? "bg-accent text-accent-foreground border-accent"
                    : "bg-card border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((m) => <MenuCard key={m.id} item={m} />)}
        </motion.div>
        {items.length === 0 && (
          <p className="mt-16 text-center text-muted-foreground">No items match those filters.</p>
        )}
      </section>
      <Footer />
    </div>
  );
}
