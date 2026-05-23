import { Download, FileText } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { dummyOrders } from "@/data/dummy";
import { toast } from "sonner";

export default function AdminInvoices() {
  return (
    <AdminLayout title="Invoice System">
      <div className="grid lg:grid-cols-2 gap-4">
        {dummyOrders.map((o) => (
          <div key={o.id} className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Invoice</p>
                <h3 className="font-display text-2xl">#{o.id}</h3>
                <p className="text-sm text-muted-foreground mt-1">{o.customer} · {o.type}</p>
              </div>
              <div className="h-10 w-10 grid place-items-center rounded-full bg-primary/15 text-primary">
                <FileText className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
              <Stat label="Items" value={o.items} />
              <Stat label="Status" value={o.status} />
              <Stat label="Total" value={`${o.total} LE`} accent />
            </div>
            <button
              onClick={() => toast.success("Invoice ready", { description: `${o.id}.pdf prepared for download` })}
              className="mt-5 w-full h-11 rounded-full gradient-neon text-primary-foreground font-bold inline-flex items-center justify-center gap-2 glow-neon"
            >
              <Download className="h-4 w-4" /> Download PDF
            </button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
function Stat({ label, value, accent }: { label: string; value: string | number; accent?: boolean }) {
  return (
    <div className="rounded-xl bg-muted/40 p-3">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={`font-display text-lg ${accent ? "text-primary" : ""}`}>{value}</p>
    </div>
  );
}
