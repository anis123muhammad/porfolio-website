import { NextResponse, type NextRequest } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth/admin";
import {
  createSupabaseAdminClient,
  createSupabaseServerClient,
} from "@/lib/supabase/server";

const IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
]);

const DOC_MIME_TYPES = new Set(["application/pdf"]);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_PDF_BYTES = 10 * 1024 * 1024;

const ALLOWED_FOLDERS = new Set([
  "profile",
  "projects",
  "achievements",
  "certificates",
  "research",
  "education",
  "experience",
  "resume",
]);

function sanitizeFilename(name: string): string {
  const cleaned = name
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "-")
    .replace(/-+/g, "-");
  return cleaned || "file";
}

export async function POST(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const kind = formData.get("kind");
  const folderRaw = formData.get("folder");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }

  const folder =
    typeof folderRaw === "string" && ALLOWED_FOLDERS.has(folderRaw)
      ? folderRaw
      : "general";

  const isPdf = kind === "pdf";
  const bucket = isPdf ? "portfolio-documents" : "portfolio-images";
  const allowedMimes = isPdf ? DOC_MIME_TYPES : IMAGE_MIME_TYPES;
  const maxSize = isPdf ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;

  if (!allowedMimes.has(file.type)) {
    return NextResponse.json(
      {
        error: isPdf
          ? "Only PDF files are allowed."
          : "Only JPG, PNG, WebP, or SVG images are allowed.",
      },
      { status: 400 },
    );
  }

  if (file.size > maxSize) {
    return NextResponse.json(
      {
        error: isPdf
          ? "PDF file size must be 10 MB or less."
          : "Image file size must be 5 MB or less.",
      },
      { status: 400 },
    );
  }

  const client =
    createSupabaseAdminClient() ?? (await createSupabaseServerClient());

  if (!client) {
    return NextResponse.json(
      { error: "Supabase storage is not configured." },
      { status: 500 },
    );
  }

  const storagePath = `${folder}/${Date.now()}-${sanitizeFilename(file.name)}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadError } = await client.storage
    .from(bucket)
    .upload(storagePath, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json(
      { error: uploadError.message },
      { status: 500 },
    );
  }

  const { data: urlData } = client.storage
    .from(bucket)
    .getPublicUrl(storagePath);

  return NextResponse.json({
    publicUrl: urlData.publicUrl,
    storagePath,
    bucket,
    filename: file.name,
    size: file.size,
  });
}

export async function DELETE(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    bucket?: string;
    storagePath?: string;
  } | null;

  if (
    !body?.storagePath ||
    (body.bucket !== "portfolio-images" &&
      body.bucket !== "portfolio-documents")
  ) {
    return NextResponse.json(
      { error: "Invalid bucket or storagePath." },
      { status: 400 },
    );
  }

  const client =
    createSupabaseAdminClient() ?? (await createSupabaseServerClient());
  if (!client) {
    return NextResponse.json(
      { error: "Supabase storage is not configured." },
      { status: 500 },
    );
  }

  const { error } = await client.storage
    .from(body.bucket)
    .remove([body.storagePath]);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ deleted: true });
}
