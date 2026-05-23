import { QRCodeSVG } from "qrcode.react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { dummyTables } from "@/data/dummy";

const statusColor = {
  Free:     "border-primary/40 bg-primary/10 text-primary",
  Occupied: "border-accent/50 bg-accent/15 text-accent",
  Reserved: "border-secondary/50 bg-secondary/15 text-secondary",
};

export default function AdminTables() {
  return (
    <AdminLayout title="Table Management">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {dummyTables.map((t) => (
          <div key={t.id} className="rounded-2xl border border-border bg-card p-5 flex items-center gap-4">
            <div className="rounded-xl bg-background p-2 border border-border">
              <QRCodeSVG
                value={`${typeof window !== "undefined" ? window.location.origin : ""}/qr?table=${t.id}`}
                size={84}
                bgColor="transparent"
                fgColor="#22ee7a"
                level="M"
              />
            </div>
            <div className="flex-1">
              <p className="font-display text-3xl">#{t.id}</p>
              <p className="text-xs text-muted-foreground">{t.seats} seats</p>
              <span className={`mt-2 inline-block px-3 py-0.5 rounded-full text-[10px] font-semibold border ${statusColor[t.status]}`}>
                {t.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
