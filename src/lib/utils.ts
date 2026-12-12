/**
 * Joins conditional CSS class names into a single space-separated string.
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * next/image throws for hosts missing from `images.remotePatterns`, so only
 * local files and Supabase Storage URLs go through the optimizer.
 */
export function canOptimizeImage(src: string): boolean {
  return (
    (src.startsWith("/") && !src.startsWith("//")) ||
    /^https:\/\/[^/]+\.supabase\.co\/storage\/v1\/object\//.test(src)
  );
}
