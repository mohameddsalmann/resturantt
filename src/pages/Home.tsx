import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CalendarHeart, QrCode, Flame, Users, Clock, Bell } from "lucide-react";
import { Navbar } from "@/components/kokio/Navbar";
import { QueueBanner } from "@/components/kokio/QueueBanner";
import { Footer } from "@/components/kokio/Footer";
import { Marquee } from "@/components/kokio/Marquee";
import { MenuCard } from "@/components/kokio/MenuCard";
import { menu } from "@/data/menu";
import hero from "@/assets/hero-feast.jpg";

export default function Home() {
  const featured = menu.filter((m) => ["spicy-wing-bong", "creamion-chicken", "honey-chicken"].includes(m.id));
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <QueueBanner />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" aria-hidden />
        <div className="container relative pt-12 pb-20 md:pt-20 md:pb-32 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider"
            >
              <Flame className="h-3.5 w-3.5" /> Korean Fried Chicken
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-5 font-display text-6xl md:text-8xl leading-[0.85] text-foreground"
            >
              Crispy.<br/>
              <span className="text-neon">Glazed.</span><br/>
              <span className="text-pink-glow">Loud.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 max-w-xl text-lg text-muted-foreground"
            >
              KOKIO serves Seoul-style wings, bites, and bowls — fried twice, sauced fresh, packed in neon energy.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link to="/queue" className="inline-flex items-center gap-2 px-7 h-14 rounded-full gradient-neon text-primary-foreground font-bold text-base glow-neon hover:scale-[1.02] transition">
                <Users className="h-5 w-5" /> Join the Queue
              </Link>
              <Link to="/menu" className="inline-flex items-center gap-2 px-7 h-14 rounded-full bg-foreground text-background font-bold text-base hover:scale-[1.02] transition">
                Order Now <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/booking" className="inline-flex items-center gap-2 px-7 h-14 rounded-full bg-secondary text-secondary-foreground font-bold text-base glow-yellow hover:scale-[1.02] transition">
                <CalendarHeart className="h-5 w-5" /> Book a Table
              </Link>
              <Link to="/qr" className="inline-flex items-center gap-2 px-5 h-14 rounded-full border border-border text-foreground font-semibold hover:border-primary/50 transition">
                <QrCode className="h-5 w-5" /> Scan to Order
              </Link>
            </motion.div>
            <div className="mt-10 grid grid-cols-3 max-w-md gap-6">
              {[
                { k: "20+", v: "Seasonings" },
                { k: "2x", v: "Fried Crisp" },
                { k: "12", v: "Tables" },
              ].map((s) => (
                <div key={s.v}>
                  <div className="font-display text-3xl text-primary">{s.k}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual: scalloped awning frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden border border-primary/30 shadow-[var(--shadow-lift)]">
              <div className="h-8 bg-secondary scallop-bottom" aria-hidden />
              <img src={hero} alt="KOKIO Korean fried chicken feast" width={1600} height={1024} className="w-full aspect-[4/5] object-cover" />
              <div className="absolute top-10 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-background/80 backdrop-blur border border-primary/40">
                <span className="font-display text-lg text-neon">FRESH · DAILY</span>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden md:block animate-float-slow">
              <div className="px-5 py-3 rounded-2xl bg-accent text-accent-foreground font-display text-lg shadow-lg">
                ✦ HOT ✦
              </div>
            </div>
            <div className="absolute -top-6 -right-6 hidden md:block animate-float-slow" style={{ animationDelay: "1.5s" }}>
              <div className="px-5 py-3 rounded-2xl bg-secondary text-secondary-foreground font-display text-lg shadow-lg">
                ★ NEW ★
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Marquee />

      {/* Rush hour queue spotlight */}
      <section className="container pt-16">
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/40 bg-gradient-to-br from-primary/15 via-card to-accent/15 p-8 md:p-12">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">Rush hour? No problem.</p>
              <h2 className="font-display text-4xl md:text-6xl leading-[0.95]">
                Skip the crowd.<br/><span className="text-neon">Join the queue.</span>
              </h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Grab a virtual ticket, pre-order while you wait, and we'll ping you the moment your table is ready.
              </p>
              <div className="mt-6 grid sm:grid-cols-3 gap-3 max-w-xl">
                <Stat icon={Users} label="Live position" />
                <Stat icon={Clock} label="Live ETA" />
                <Stat icon={Bell} label="Table ready alerts" />
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/queue" className="inline-flex items-center gap-2 px-7 h-14 rounded-full gradient-neon text-primary-foreground font-bold text-base glow-neon hover:scale-[1.02] transition">
                  <Users className="h-5 w-5" /> Join the queue
                </Link>
                <Link to="/queue/status" className="inline-flex items-center gap-2 px-6 h-14 rounded-full border border-border font-semibold hover:border-primary/50 transition">
                  Live status
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-[2rem] border border-primary/40 bg-background/60 backdrop-blur p-8 text-center">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Now serving</p>
                <p className="font-display text-7xl md:text-8xl text-neon leading-none mt-2">#42</p>
                <div className="mt-6 h-3 rounded-full bg-muted overflow-hidden">
                  <div className="h-full w-[72%] gradient-neon glow-neon" />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">3 groups ahead · ~9 min</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="container py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">The Lineup</p>
            <h2 className="font-display text-5xl md:text-6xl">Featured Meals</h2>
          </div>
          <Link to="/menu" className="hidden md:inline-flex items-center gap-2 text-primary font-semibold">
            See full menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((m) => <MenuCard key={m.id} item={m} />)}
        </div>
      </section>

      {/* Promo banner */}
      <section className="container">
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-secondary/15 p-10 md:p-14">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="font-display text-secondary text-lg">★ KOKIO CLUB</p>
              <h3 className="font-display text-4xl md:text-5xl mt-2">Book a table, get 10% off your meal</h3>
              <p className="mt-3 text-muted-foreground max-w-md">Reserve in seconds. Pay a small deposit. Skip the wait. Eat louder.</p>
            </div>
            <div className="flex md:justify-end">
              <Link to="/booking" className="inline-flex items-center gap-2 px-7 h-14 rounded-full bg-foreground text-background font-bold text-base hover:scale-[1.02] transition">
                Reserve now <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Stat({ icon: Icon, label }: { icon: typeof Users; label: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-border bg-background/60 text-sm">
      <Icon className="h-4 w-4 text-primary" /> {label}
    </div>
  );
}
