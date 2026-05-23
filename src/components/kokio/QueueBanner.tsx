import { Link } from "react-router-dom";
import { Bell, Users } from "lucide-react";
import { useQueue } from "@/context/QueueContext";

/** Sticky banner shown on customer pages when the user holds an active queue ticket. */
export function QueueBanner() {
  const { myTicket, positionOf, etaMinutesFor, nowServing } = useQueue();
  if (!myTicket || myTicket.status === "seated" || myTicket.status === "left") return null;

  const pos = positionOf(myTicket.id);
  const eta = etaMinutesFor(myTicket.id);
  const isNext = pos === 1 || myTicket.status === "called";

  return (
    <div className={`border-b ${isNext ? "bg-accent/15 border-accent/40" : "bg-primary/10 border-primary/30"}`}>
      <div className="container py-2.5 flex items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-3 min-w-0">
          <div className={`h-9 w-9 grid place-items-center rounded-full font-display ${isNext ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"}`}>
            #{myTicket.number}
          </div>
          <div className="min-w-0">
            <p className="font-semibold truncate">
              {isNext ? "Almost your turn!" : `You're #${pos} in line`}
              <span className="text-muted-foreground font-normal"> · now serving #{nowServing || "—"}</span>
            </p>
            <p className="text-xs text-muted-foreground flex items-center gap-2">
              <Users className="h-3 w-3" /> party of {myTicket.partySize} · ETA ~{eta} min
            </p>
          </div>
        </div>
        <Link to="/queue/status" className="inline-flex items-center gap-1.5 px-3 h-9 rounded-full bg-foreground text-background text-xs font-bold shrink-0">
          <Bell className="h-3.5 w-3.5" /> View status
        </Link>
      </div>
    </div>
  );
}
