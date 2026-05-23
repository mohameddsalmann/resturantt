import { createContext, useContext, useEffect, useMemo, useRef, useState, ReactNode } from "react";

export type QueueMode = "Dine-in" | "Pickup";
export type QueueStatus = "waiting" | "called" | "seated" | "skipped" | "left";

export interface PreOrderLine {
  name: string;
  quantity: number;
  unitPrice: number;
  size?: string;
  sauce?: string;
}
export interface PreOrderSnapshot {
  id: string;
  lines: PreOrderLine[];
  subtotal: number;
  total: number;
  paymentMethod: string;
  placedAt: number;
}

export interface QueueTicket {
  id: string;             // ticket uuid
  number: number;         // ticket number, increments
  name: string;
  phone: string;
  partySize: number;
  mode: QueueMode;
  status: QueueStatus;
  createdAt: number;      // ms
  calledAt?: number;
  seatedAt?: number;
  arrived: boolean;       // "I'm here" pressed
  preOrderId?: string;    // links to a placed pre-order (cart snapshot)
  preOrder?: PreOrderSnapshot; // full snapshot of items ordered while in queue
  assignedTable?: number;
}

export interface ServiceLogEntry {
  ticketId: string;
  number: number;
  waitMs: number;          // calledAt - createdAt
  hour: number;            // 0–23, when seated
  seatedAt: number;
}

interface QueueState {
  enabled: boolean;            // rush-hour toggle
  nextNumber: number;          // auto-increment
  nowServing: number;          // last called ticket number (0 = none)
  tickets: QueueTicket[];
  log: ServiceLogEntry[];      // history for analytics
  avgServiceMin: number;       // staff-tunable; default 8 min per party
}

const DEFAULT_STATE: QueueState = {
  enabled: true,
  nextNumber: 1,
  nowServing: 0,
  tickets: [],
  log: [],
  avgServiceMin: 8,
};

interface QueueCtx extends QueueState {
  // customer
  joinQueue: (data: { name: string; phone: string; partySize: number; mode: QueueMode }) => QueueTicket;
  markArrived: (id: string) => void;
  leaveQueue: (id: string) => void;
  attachPreOrder: (id: string, preOrderId: string, snapshot?: PreOrderSnapshot) => void;
  // admin
  callNext: () => QueueTicket | null;
  skipTicket: (id: string) => void;
  assignTable: (id: string, tableId: number) => void;
  seatTicket: (id: string) => void;
  setEnabled: (v: boolean) => void;
  setAvgServiceMin: (m: number) => void;
  // helpers
  positionOf: (id: string) => number;          // 1-based, 0 if not waiting
  etaMinutesFor: (id: string) => number;
  myTicket: QueueTicket | null;
  setMyTicketId: (id: string | null) => void;
}

const Ctx = createContext<QueueCtx | null>(null);
const STORAGE_KEY = "kokio-queue-v1";
const MY_TICKET_KEY = "kokio-my-ticket";
const CHANNEL = "kokio-queue";

function loadState(): QueueState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch { return DEFAULT_STATE; }
}

export function QueueProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<QueueState>(() =>
    typeof window === "undefined" ? DEFAULT_STATE : loadState()
  );
  const [myTicketId, setMyTicketIdState] = useState<string | null>(() =>
    typeof window === "undefined" ? null : localStorage.getItem(MY_TICKET_KEY)
  );
  const channelRef = useRef<BroadcastChannel | null>(null);
  const writingRef = useRef(false);

  // Cross-tab realtime sync via BroadcastChannel + storage event fallback
  useEffect(() => {
    if (typeof window === "undefined") return;
    const ch = ("BroadcastChannel" in window) ? new BroadcastChannel(CHANNEL) : null;
    channelRef.current = ch;
    const onMsg = (e: MessageEvent) => {
      if (e.data?.type === "state") setState(e.data.state);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try { setState(JSON.parse(e.newValue)); } catch { /* ignore */ }
      }
    };
    ch?.addEventListener("message", onMsg);
    window.addEventListener("storage", onStorage);
    return () => {
      ch?.removeEventListener("message", onMsg);
      ch?.close();
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  // Persist + broadcast on every state change
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (writingRef.current) { writingRef.current = false; return; }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    channelRef.current?.postMessage({ type: "state", state });
  }, [state]);

  // Tick every 15s so ETAs update live (no real backend)
  const [, force] = useState(0);
  useEffect(() => {
    const t = setInterval(() => force((n) => n + 1), 15000);
    return () => clearInterval(t);
  }, []);

  const setMyTicketId = (id: string | null) => {
    setMyTicketIdState(id);
    if (typeof window !== "undefined") {
      if (id) localStorage.setItem(MY_TICKET_KEY, id);
      else localStorage.removeItem(MY_TICKET_KEY);
    }
  };

  const waitingSorted = useMemo(() => {
    const w = state.tickets.filter((t) => t.status === "waiting" || t.status === "called");
    // arrived customers get a small priority bump within the same number
    return w.sort((a, b) => {
      if (a.arrived !== b.arrived) return a.arrived ? -1 : 1;
      return a.number - b.number;
    });
  }, [state.tickets]);

  const positionOf = (id: string) => {
    const idx = waitingSorted.findIndex((t) => t.id === id);
    return idx < 0 ? 0 : idx + 1;
  };

  const etaMinutesFor = (id: string) => {
    const pos = positionOf(id);
    if (pos === 0) return 0;
    return Math.max(0, (pos - 1) * state.avgServiceMin);
  };

  const myTicket = useMemo(
    () => state.tickets.find((t) => t.id === myTicketId) ?? null,
    [state.tickets, myTicketId]
  );

  // ---------- Mutations ----------
  const joinQueue: QueueCtx["joinQueue"] = ({ name, phone, partySize, mode }) => {
    const ticket: QueueTicket = {
      id: crypto.randomUUID(),
      number: state.nextNumber,
      name, phone, partySize, mode,
      status: "waiting",
      createdAt: Date.now(),
      arrived: false,
    };
    setState((s) => ({ ...s, nextNumber: s.nextNumber + 1, tickets: [...s.tickets, ticket] }));
    setMyTicketId(ticket.id);
    return ticket;
  };

  const markArrived = (id: string) =>
    setState((s) => ({ ...s, tickets: s.tickets.map((t) => t.id === id ? { ...t, arrived: true } : t) }));

  const leaveQueue = (id: string) => {
    setState((s) => ({ ...s, tickets: s.tickets.map((t) => t.id === id ? { ...t, status: "left" } : t) }));
    if (myTicketId === id) setMyTicketId(null);
  };

  const attachPreOrder = (id: string, preOrderId: string, snapshot?: PreOrderSnapshot) =>
    setState((s) => ({ ...s, tickets: s.tickets.map((t) => t.id === id ? { ...t, preOrderId, preOrder: snapshot ?? t.preOrder } : t) }));

  const callNext = () => {
    const next = waitingSorted.find((t) => t.status === "waiting");
    if (!next) return null;
    setState((s) => ({
      ...s,
      nowServing: next.number,
      tickets: s.tickets.map((t) => t.id === next.id ? { ...t, status: "called", calledAt: Date.now() } : t),
    }));
    return next;
  };

  const skipTicket = (id: string) =>
    setState((s) => ({ ...s, tickets: s.tickets.map((t) => t.id === id ? { ...t, status: "skipped" } : t) }));

  const assignTable = (id: string, tableId: number) =>
    setState((s) => ({ ...s, tickets: s.tickets.map((t) => t.id === id ? { ...t, assignedTable: tableId, status: "called", calledAt: t.calledAt ?? Date.now() } : t) }));

  const seatTicket = (id: string) => {
    setState((s) => {
      const t = s.tickets.find((x) => x.id === id);
      if (!t) return s;
      const seatedAt = Date.now();
      const calledAt = t.calledAt ?? seatedAt;
      const waitMs = calledAt - t.createdAt;
      const entry: ServiceLogEntry = {
        ticketId: t.id, number: t.number, waitMs, hour: new Date(seatedAt).getHours(), seatedAt,
      };
      return {
        ...s,
        tickets: s.tickets.map((x) => x.id === id ? { ...x, status: "seated", seatedAt } : x),
        log: [...s.log, entry].slice(-200),
      };
    });
  };

  const setEnabled = (v: boolean) => setState((s) => ({ ...s, enabled: v }));
  const setAvgServiceMin = (m: number) => setState((s) => ({ ...s, avgServiceMin: Math.max(1, Math.min(60, m)) }));

  return (
    <Ctx.Provider value={{
      ...state,
      joinQueue, markArrived, leaveQueue, attachPreOrder,
      callNext, skipTicket, assignTable, seatTicket,
      setEnabled, setAvgServiceMin,
      positionOf, etaMinutesFor, myTicket, setMyTicketId,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function useQueue() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useQueue must be inside QueueProvider");
  return v;
}
