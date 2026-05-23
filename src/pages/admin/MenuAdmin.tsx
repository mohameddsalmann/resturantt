import { Pencil, Trash2, Plus } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { menu } from "@/data/menu";

export default function AdminMenu() {
  return (
    <AdminLayout title="Menu Management">
      <div className="flex justify-end mb-5">
        <button className="inline-flex items-center gap-2 px-5 h-11 rounded-full gradient-neon text-primary-foreground font-bold glow-neon">
          <Plus className="h-4 w-4" /> Add item
        </button>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {menu.map((m) => (
          <div key={m.id} className="rounded-2xl border border-border bg-card overflow-hidden">
            <img src={m.image} alt={m.name} width={1024} height={1024} loading="lazy" className="w-full aspect-[16/10] object-cover" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg">{m.name}</h3>
                  <p className="text-xs text-muted-foreground">{m.category}</p>
                </div>
                <div className="flex gap-1">
                  <button aria-label="Edit" className="h-8 w-8 grid place-items-center rounded-full border border-border hover:border-primary/50 hover:text-primary"><Pencil className="h-3.5 w-3.5" /></button>
                  <button aria-label="Delete" className="h-8 w-8 grid place-items-center rounded-full border border-border hover:border-destructive hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm">
                <div className="flex gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-muted text-xs">5 pcs · {m.price5}</span>
                  <span className="px-2 py-0.5 rounded-full bg-muted text-xs">10 pcs · {m.price10}</span>
                </div>
                <span className={`h-2 w-2 rounded-full ${m.badge ? "bg-accent" : "bg-primary"}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
