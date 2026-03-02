interface StatusBadgeProps {
  status: string;
  size?: "sm" | "md";
}

const statusColors: Record<string, string> = {
  passed: "bg-green-100 text-green-800",
  failed: "bg-red-100 text-red-800",
  blocked: "bg-yellow-100 text-yellow-800",
  notapplicable: "bg-gray-100 text-gray-600",
  inprogress: "bg-blue-100 text-blue-800",
  active: "bg-blue-100 text-blue-800",
  inactive: "bg-gray-100 text-gray-600",
  completed: "bg-green-100 text-green-800",
  aborted: "bg-red-100 text-red-800",
  waiting: "bg-yellow-100 text-yellow-800",
  needsinvestigation: "bg-orange-100 text-orange-800",
  notexecuted: "bg-gray-100 text-gray-600",
  notstarted: "bg-gray-100 text-gray-600",
};

export default function StatusBadge({ status, size = "sm" }: StatusBadgeProps) {
  const key = status.toLowerCase().replace(/\s+/g, "");
  const colorClass = statusColors[key] ?? "bg-gray-100 text-gray-700";
  const sizeClass = size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm";

  return (
    <span className={`inline-flex items-center rounded-full font-medium ${colorClass} ${sizeClass}`}>
      {status}
    </span>
  );
}
