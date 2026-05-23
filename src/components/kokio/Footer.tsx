import { Logo } from "./Logo";
export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-background/50">
      <div className="container py-12 grid gap-8 md:grid-cols-3">
        <div>
          <Logo size="sm" />
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Korean street-style fried chicken, glazed in tradition. Served crispy, served loud.
          </p>
        </div>
        <div className="text-sm">
          <h4 className="font-display text-foreground mb-3 text-lg">Visit</h4>
          <p className="text-muted-foreground">Sat–Thu · 12pm – 1am<br/>Fri · 2pm – 2am</p>
        </div>
        <div className="text-sm">
          <h4 className="font-display text-foreground mb-3 text-lg">Order</h4>
          <p className="text-muted-foreground">+20 100 000 0000<br/>hello@kokio.kr</p>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} KOKIO · Made spicy in Korea, served fresh in Egypt.
      </div>
    </footer>
  );
}
