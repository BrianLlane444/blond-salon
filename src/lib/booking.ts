export type BookingDestination =
  | { kind: "instagram"; href: string }
  | { kind: "provider"; href: string };

// Accept a configured booking URL, never a redirect destination from a visitor.
// Invalid configuration falls back to the salon's existing enquiry channel.
export function getBookingDestination(
  configuredUrl: string | undefined,
  instagramUrl: string,
): BookingDestination {
  if (configuredUrl?.trim()) {
    try {
      const url = new URL(configuredUrl.trim());
      if (url.protocol === "https:" && !url.username && !url.password) {
        return { kind: "provider", href: url.href };
      }
    } catch {
      // Continue to the contact fallback for malformed URLs.
    }
  }
  return { kind: "instagram", href: instagramUrl };
}
