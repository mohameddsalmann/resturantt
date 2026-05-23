import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { MenuItem } from "@/data/menu";

export type Size = "5pcs" | "10pcs";
export interface CartLine {
  id: string;          // unique line id (item + size + sauce)
  item: MenuItem;
  size: Size;
  sauce?: string;
  quantity: number;
  unitPrice: number;
}

export type FulfillmentMode = "Delivery" | "Pickup" | "Table";

interface CartCtx {
  lines: CartLine[];
  addLine: (item: MenuItem, size: Size, sauce: string | undefined, quantity: number) => void;
  setQuantity: (id: string, qty: number) => void;
  removeLine: (id: string) => void;
  clear: () => void;
  subtotal: number;
  itemCount: number;
  mode: FulfillmentMode;
  setMode: (m: FulfillmentMode) => void;
  tableId: number | null;
  setTableId: (id: number | null) => void;
}

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [mode, setMode] = useState<FulfillmentMode>("Delivery");
  const [tableId, setTableId] = useState<number | null>(null);

  // hydrate from localStorage so cart survives navigation
  useEffect(() => {
    try {
      const raw = localStorage.getItem("kokio-cart");
      if (raw) {
        const data = JSON.parse(raw);
        if (data.lines) setLines(data.lines);
        if (data.mode) setMode(data.mode);
        if (data.tableId !== undefined) setTableId(data.tableId);
      }
    } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    localStorage.setItem("kokio-cart", JSON.stringify({ lines, mode, tableId }));
  }, [lines, mode, tableId]);

  const addLine: CartCtx["addLine"] = (item, size, sauce, quantity) => {
    const lineId = `${item.id}__${size}__${sauce ?? "none"}`;
    const unit = size === "5pcs" ? item.price5 : item.price10;
    setLines((prev) => {
      const existing = prev.find((l) => l.id === lineId);
      if (existing) {
        return prev.map((l) => (l.id === lineId ? { ...l, quantity: l.quantity + quantity } : l));
      }
      return [...prev, { id: lineId, item, size, sauce, quantity, unitPrice: unit }];
    });
  };

  const setQuantity: CartCtx["setQuantity"] = (id, qty) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, quantity: qty } : l))
    );
  };

  const removeLine = (id: string) => setLines((prev) => prev.filter((l) => l.id !== id));
  const clear = () => setLines([]);

  const subtotal = useMemo(() => lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0), [lines]);
  const itemCount = useMemo(() => lines.reduce((s, l) => s + l.quantity, 0), [lines]);

  return (
    <Ctx.Provider value={{ lines, addLine, setQuantity, removeLine, clear, subtotal, itemCount, mode, setMode, tableId, setTableId }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCart must be used within CartProvider");
  return v;
}
