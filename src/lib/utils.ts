export function formatPrice(price: number): string {
  if (price >= 1_000_000_000) {
    return `${(price / 1_000_000_000).toFixed(2)} mlrd UZS`;
  }
  return `${(price / 1_000_000).toFixed(0)} mln UZS`;
}

export function formatPriceShort(price: number): string {
  if (price >= 1_000_000_000) {
    return `${(price / 1_000_000_000).toFixed(1)}B`;
  }
  return `${(price / 1_000_000).toFixed(0)}M`;
}

export function formatDate(dateStr: string): string {
  const [year, month] = dateStr.split("-");
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${months[parseInt(month, 10) - 1]} ${year}`;
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function sqmToSqft(sqm: number): number {
  return Math.round(sqm * 10.764);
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
