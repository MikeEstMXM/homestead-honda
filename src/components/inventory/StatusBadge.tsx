import { cn } from "@/lib/utils";
import { VEHICLE_STATUS_LABELS } from "@/lib/constants";

const STATUS_STYLES: Record<string, string> = {
  for_sale: "border-hh-green text-hh-green",
  parting_out: "border-hh-amber text-hh-amber",
  sold: "border-hh-gray-medium text-hh-gray-text",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-block px-2 py-0.5 text-xs font-bold uppercase tracking-wider border rounded font-mono",
        STATUS_STYLES[status] || STATUS_STYLES.sold
      )}
    >
      {VEHICLE_STATUS_LABELS[status] || status}
    </span>
  );
}
