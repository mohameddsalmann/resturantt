import { Check, X } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { dummyBookings } from "@/data/dummy";

const sty = {
  Confirmed: "bg-primary/15 text-primary border-primary/40",
  Pending:   "bg-secondary/15 text-secondary border-secondary/40",
  Cancelled: "bg-destructive/15 text-destructive border-destructive/40",
};

export default function AdminBookings() {
  return (
    <AdminLayout title="Booking Management">
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-muted-foreground text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-5 py-3">ID</th>
              <th className="text-left px-5 py-3">Guest</th>
              <th className="text-left px-5 py-3">Date</th>
              <th className="text-left px-5 py-3">Time</th>
              <th className="text-left px-5 py-3">People</th>
              <th className="text-left px-5 py-3">Deposit</th>
              <th className="text-left px-5 py-3">Status</th>
              <th className="text-left px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {dummyBookings.map((b) => (
              <tr key={b.id} className="border-t border-border hover:bg-muted/30">
                <td className="px-5 py-4 font-semibold">{b.id}</td>
                <td className="px-5 py-4">{b.name}</td>
                <td className="px-5 py-4">{b.date}</td>
                <td className="px-5 py-4">{b.time}</td>
                <td className="px-5 py-4">{b.people}</td>
                <td className="px-5 py-4 font-display text-primary">{b.deposit} LE</td>
                <td className="px-5 py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold border ${sty[b.status]}`}>{b.status}</span></td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <button aria-label="Approve" className="h-8 w-8 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><Check className="h-4 w-4" /></button>
                    <button aria-label="Cancel" className="h-8 w-8 grid place-items-center rounded-full border border-border hover:border-destructive hover:text-destructive"><X className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
