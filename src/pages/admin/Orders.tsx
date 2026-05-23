import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminOrder, dummyOrders, OrderStatus, OrderType } from "@/data/dummy";

const statusStyles: Record<OrderStatus, string> = {
  Pending:    "bg-secondary/15 text-secondary border-secondary/40",
  Preparing:  "bg-primary/15 text-primary border-primary/40",
  Completed:  "bg-muted text-muted-foreground border-border",
};

export default function AdminOrders() {
  const [type, setType] = useState<OrderType | "All">("All");
  const [status, setStatus] = useState<OrderStatus | "All">("All");

  const rows: AdminOrder[] = dummyOrders.filter((o) =>
    (type === "All" || o.type === type) && (status === "All" || o.status === status)
  );

  return (
    <AdminLayout title="Orders Management">
      <div className="flex flex-wrap gap-2 mb-5">
        <Group label="Type" value={type} setValue={(v) => setType(v as typeof type)} options={["All","Delivery","Pickup","Table"] as const} />
        <Group label="Status" value={status} setValue={(v) => setStatus(v as typeof status)} options={["All","Pending","Preparing","Completed"] as const} />
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-muted-foreground text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-5 py-3">Order</th>
              <th className="text-left px-5 py-3">Customer</th>
              <th className="text-left px-5 py-3">Type</th>
              <th className="text-left px-5 py-3">Items</th>
              <th className="text-left px-5 py-3">Total</th>
              <th className="text-left px-5 py-3">Status</th>
              <th className="text-left px-5 py-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.id} className="border-t border-border hover:bg-muted/30">
                <td className="px-5 py-4 font-semibold">{o.id}</td>
                <td className="px-5 py-4">{o.customer}</td>
                <td className="px-5 py-4">{o.type}</td>
                <td className="px-5 py-4">{o.items}</td>
                <td className="px-5 py-4 font-display text-primary">{o.total} LE</td>
                <td className="px-5 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusStyles[o.status]}`}>{o.status}</span>
                </td>
                <td className="px-5 py-4 text-muted-foreground">{o.time}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={7} className="px-5 py-12 text-center text-muted-foreground">No orders match.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

function Group<T extends string>({ label, value, setValue, options }: { label: string; value: T; setValue: (v: T) => void; options: readonly T[] }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card p-1">
      <span className="px-3 text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
      {options.map((o) => (
        <button
          key={o}
          onClick={() => setValue(o)}
          className={`px-3 h-8 rounded-full text-xs font-semibold transition ${
            value === o ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >{o}</button>
      ))}
    </div>
  );
}
