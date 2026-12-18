import { Map as MapIcon, MapPin, ShieldCheck, Truck } from "lucide-react";
import type { ComponentType } from "react";
import { TRUST_POINTS } from "@/lib/eca";

const ICONS: Record<(typeof TRUST_POINTS)[number]["key"], ComponentType<{ className?: string }>> = {
  counters: MapPin,
  dispatch: Truck,
  counties: MapIcon,
  warranty: ShieldCheck,
};

/**
 * The four standing promises (counters, dispatch cut-off, county reach, warranty), as a
 * quiet spec-sheet strip. Static: no carousel, no animation, fixed layout.
 */
export function TrustBar({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <ul
      className={`trust-bar grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-[var(--border)] lg:grid-cols-4 ${className}`}
      aria-label="Why buyers order from ECA Networks"
    >
      {TRUST_POINTS.map((point) => {
        const Icon = ICONS[point.key];
        return (
          <li
            key={point.key}
            data-trust={point.key}
            className={`flex gap-3 bg-card ${compact ? "p-4" : "p-5 sm:p-6"}`}
          >
            <Icon className="mt-0.5 size-5 shrink-0 text-[var(--link)]" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold leading-snug text-foreground">{point.title}</p>
              {compact ? null : (
                <p className="mt-1 text-[13px] leading-snug text-muted-foreground">{point.body}</p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
