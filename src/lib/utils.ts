/**
 * Build a stable Unsplash image URL with auto-format, fit-crop, and quality params.
 * Accepts either a full `images.unsplash.com` URL or a photo ID (with or without `photo-` prefix).
 */
export function unsplashUrl(
  input: string,
  width = 1200,
  height?: number,
): string {
  const defaults: Record<string, string> = {
    auto: "format",
    fit: "crop",
    w: String(width),
    q: "80",
  };
  if (height) defaults.h = String(height);

  if (input.startsWith("https://images.unsplash.com/")) {
    const url = new URL(input);
    for (const [k, v] of Object.entries(defaults)) {
      if (!url.searchParams.has(k)) url.searchParams.set(k, v);
    }
    return url.toString();
  }

  const photoId = input.startsWith("photo-") ? input : `photo-${input}`;
  const params = new URLSearchParams(defaults);
  return `https://images.unsplash.com/${photoId}?${params}`;
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
