import type { PublishStatus } from "@/types/cms";

export function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function isValidOptionalUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("/")) {
    return true;
  }
  if (trimmed.startsWith("mailto:")) {
    return trimmed.length > 7;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function parseLineList(value: FormDataEntryValue | null): string[] {
  if (typeof value !== "string") {
    return [];
  }
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function parseCommaList(value: FormDataEntryValue | null): string[] {
  if (typeof value !== "string") {
    return [];
  }
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function getStringField(
  formData: FormData,
  key: string,
  fallback = "",
): string {
  const val = formData.get(key);
  return typeof val === "string" ? val.trim() : fallback;
}

export function getRequiredStringField(
  formData: FormData,
  key: string,
  label: string,
): string {
  const value = getStringField(formData, key);
  if (!value) {
    throw new Error(`${label} is required.`);
  }
  return value;
}

export function getIntField(
  formData: FormData,
  key: string,
  fallback = 0,
): number {
  const raw = getStringField(formData, key);
  const parsed = Number.parseInt(raw, 10);
  return Number.isNaN(parsed) ? fallback : parsed;
}

export function getBoolField(formData: FormData, key: string): boolean {
  const val = formData.get(key);
  return val === "on" || val === "true" || val === "1";
}

export function getStatusField(formData: FormData): PublishStatus {
  const intent = getStringField(formData, "intent");
  if (intent === "published") return "published";
  if (intent === "draft") return "draft";
  const status = getStringField(formData, "status");
  return status === "published" ? "published" : "draft";
}

export function assertValidUrlField(url: string, label: string): void {
  if (!isValidOptionalUrl(url)) {
    throw new Error(`${label} must be a valid http(s), relative, or mailto URL.`);
  }
}
