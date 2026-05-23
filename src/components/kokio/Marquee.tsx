const phrases = [
  "FREE DELIVERY OVER 500 LE",
  "5 PCS FROM 190 LE",
  "BOOK A TABLE · 50 LE DEPOSIT",
  "SCAN · ORDER · EAT",
  "NEW: CREAMION CHICKEN",
];
export function Marquee() {
  const row = [...phrases, ...phrases];
  return (
    <div className="border-y border-border bg-secondary text-secondary-foreground overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap py-2 font-display text-sm tracking-wider">
        {row.map((p, i) => (
          <span key={i} className="mx-8 inline-flex items-center gap-8">
            {p} <span className="text-background">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
