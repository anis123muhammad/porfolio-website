"use client";

import { useState } from "react";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import { toast } from "@/components/admin/Toaster";
import { useUploadGate } from "@/components/admin/upload-gate";

interface ImageUploadFieldProps {
  name: string;
  label: string;
  folder:
    | "profile"
    | "projects"
    | "achievements"
    | "certificates"
    | "research"
    | "education"
    | "experience";
  defaultValue?: string | null;
}

export function ImageUploadField({
  name,
  label,
  folder,
  defaultValue = "",
}: ImageUploadFieldProps) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const trackUpload = useUploadGate();

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    input.value = ""; // allow re-selecting the same file after a failure

    setError(null);
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be 5 MB or smaller.");
      return;
    }

    setUploading(true);
    const finishUpload = trackUpload();
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("kind", "image");
      formData.append("folder", folder);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as {
        publicUrl?: string;
        error?: string;
      };

      if (!res.ok || !json.publicUrl) {
        const message = json.error ?? "Upload failed.";
        setError(message);
        toast.error(message);
      } else {
        setUrl(json.publicUrl);
        toast.success("Image uploaded. Save or publish to apply it.");
      }
    } catch {
      setError("Network error while uploading image.");
      toast.error("Network error while uploading image.");
    } finally {
      setUploading(false);
      finishUpload();
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-zinc-700">{label}</label>
      <input type="hidden" name={name} value={url} />

      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50">
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <ImagePlus className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
          )}
          <span>{uploading ? "Uploading..." : url ? "Replace Image" : "Upload Image"}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/svg+xml"
            onChange={handleFileChange}
            disabled={uploading}
            className="sr-only"
          />
        </label>

        {url ? (
          <button
            type="button"
            onClick={() => setUrl("")}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-2 text-xs text-red-600 hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Remove</span>
          </button>
        ) : null}
      </div>

      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Or paste an existing image URL"
        className="w-full rounded-lg border border-zinc-200 bg-zinc-50/60 px-3 py-2 text-xs text-zinc-800 focus:border-zinc-400 focus:bg-white focus:outline-none"
      />

      {url ? (
        <div className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt={label}
            className="max-h-40 rounded object-contain"
          />
        </div>
      ) : null}

      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
