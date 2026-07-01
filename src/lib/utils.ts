export function formatPrice(price: number): string {
  if (!Number.isFinite(price) || price < 0) {
    return "Price unavailable";
  }
  if (price >= 1_000_000_000) {
    return `${(price / 1_000_000_000).toFixed(2)} mlrd UZS`;
  }
  return `${(price / 1_000_000).toFixed(0)} mln UZS`;
}

export function formatPriceShort(price: number): string {
  if (!Number.isFinite(price) || price < 0) {
    return "N/A";
  }
  if (price >= 1_000_000_000) {
    return `${(price / 1_000_000_000).toFixed(1)}B`;
  }
  return `${(price / 1_000_000).toFixed(0)}M`;
}

export function formatDate(dateStr: string): string {
  if (!dateStr || typeof dateStr !== "string") {
    return "Date unknown";
  }
  const parts = dateStr.split("-");
  if (parts.length < 2) {
    return dateStr;
  }
  const [year, month] = parts;
  const monthIndex = parseInt(month, 10) - 1;
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  if (monthIndex < 0 || monthIndex > 11 || !year) {
    return dateStr;
  }
  return `${months[monthIndex]} ${year}`;
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case "under_construction":
      return "Under Construction";
    case "ready":
      return "Ready to Move";
    case "available":
      return "Available";
    case "sold":
      return "Sold";
    case "reserved":
      return "Reserved";
    default:
      return status;
  }
}
