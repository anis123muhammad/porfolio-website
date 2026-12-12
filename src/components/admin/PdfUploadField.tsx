"use client";

import { useState } from "react";
import { FileUp, FileText, Loader2, Trash2 } from "lucide-react";
import { toast } from "@/components/admin/Toaster";
import { useUploadGate } from "@/components/admin/upload-gate";

interface PdfUploadFieldProps {
  urlName: string;
  filenameName?: string;
  storagePathName?: string;
  sizeName?: string;
  label: string;
  folder: "resume" | "certificates";
  defaultUrl?: string | null;
  defaultFilename?: string;
  defaultStoragePath?: string;
  defaultSize?: number | null;
  onUploaded?: (filename: string) => void;
}

export function PdfUploadField({
  urlName,
  filenameName,
  storagePathName,
  sizeName,
  label,
  folder,
  defaultUrl = "",
  defaultFilename = "",
  defaultStoragePath = "",
  defaultSize,
  onUploaded,
}: PdfUploadFieldProps) {
  const [url, setUrl] = useState(defaultUrl ?? "");
  const [filename, setFilename] = useState(defaultFilename);
  const [storagePath, setStoragePath] = useState(defaultStoragePath);
  const [size, setSize] = useState<number>(defaultSize ?? 0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const trackUpload = useUploadGate();

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    input.value = ""; // allow re-selecting the same file after a failure

    setError(null);
    if (file.type !== "application/pdf") {
      setError("Only PDF files are supported.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("PDF must be 10 MB or smaller.");
      return;
    }

    setUploading(true);
    const finishUpload = trackUpload();
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("kind", "pdf");
      formData.append("folder", folder);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as {
        publicUrl?: string;
        storagePath?: string;
        filename?: string;
        size?: number;
        error?: string;
      };

      if (!res.ok || !json.publicUrl) {
        const message = json.error ?? "Upload failed.";
        setError(message);
        toast.error(message);
      } else {
        setUrl(json.publicUrl);
        setFilename(json.filename ?? file.name);
        setStoragePath(json.storagePath ?? "");
        setSize(json.size ?? file.size);
        onUploaded?.(json.filename ?? file.name);
        toast.success("PDF uploaded. Save or publish to apply it.");
      }
    } catch {
      setError("Network error while uploading PDF.");
      toast.error("Network error while uploading PDF.");
    } finally {
      setUploading(false);
      finishUpload();
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-zinc-700">{label}</label>
      <input type="hidden" name={urlName} value={url} />
      {filenameName ? (
        <input type="hidden" name={filenameName} value={filename} />
      ) : null}
      {storagePathName ? (
        <input type="hidden" name={storagePathName} value={storagePath} />
      ) : null}
      {sizeName ? <input type="hidden" name={sizeName} value={String(size)} /> : null}

      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50">
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <FileUp className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
          )}
          <span>{uploading ? "Uploading PDF..." : url ? "Replace PDF" : "Upload PDF"}</span>
          <input
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            disabled={uploading}
            className="sr-only"
          />
        </label>

        {url ? (
          <button
            type="button"
            onClick={() => {
              setUrl("");
              setFilename("");
              setStoragePath("");
              setSize(0);
            }}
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
        placeholder="Or paste an existing PDF URL"
        className="w-full rounded-lg border border-zinc-200 bg-zinc-50/60 px-3 py-2 text-xs text-zinc-800 focus:border-zinc-400 focus:bg-white focus:outline-none"
      />

      {url ? (
        <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs">
          <span className="inline-flex items-center gap-2 text-zinc-700">
            <FileText className="h-4 w-4 text-zinc-500" aria-hidden="true" />
            <span>{filename || "Uploaded PDF"}</span>
          </span>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-900 underline underline-offset-4"
          >
            Preview
          </a>
        </div>
      ) : null}

      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
