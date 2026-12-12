import "server-only";

import {
  createSupabaseAdminClient,
  type createSupabaseServerClient,
} from "@/lib/supabase/server";

type ServerClient = NonNullable<
  Awaited<ReturnType<typeof createSupabaseServerClient>>
>;

const BUCKET = "portfolio-images";
const FOLDER = "experience/";

/** Storage path of a file uploaded for experience entries, otherwise null. */
function toExperiencePath(url: string): string | null {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
  const prefix = `${base}/storage/v1/object/public/${BUCKET}/`;
  if (!base || !url.startsWith(prefix)) return null;

  const path = url.slice(prefix.length).split(/[?#]/)[0];
  return path.startsWith(FOLDER) && !path.includes("..") ? path : null;
}

/**
 * Deletes experience images that no content refers to any more. Call it only
 * after the database change has succeeded. When in doubt the file is kept.
 * Returns false if a file should have been deleted but was not.
 */
export async function removeUnusedExperienceImages(
  supabase: ServerClient,
  tables: Iterable<string>,
  urls: string[],
): Promise<boolean> {
  const paths = [...new Set(urls.map(toExperiencePath))].filter(
    (path): path is string => path !== null,
  );
  if (!paths.length) return true;

  // The same URL can be pasted into any other entry, so search all content.
  const results = await Promise.all(
    [...tables].map((table) => supabase.from(table).select("*")),
  );
  const failed = results.find((result) => result.error);
  if (failed) {
    console.error("[cms] image cleanup skipped:", failed.error?.message);
    return false;
  }

  const content = JSON.stringify(results.map((result) => result.data));
  const unused = paths.filter((path) => !content.includes(path));
  if (!unused.length) return true;

  const storage = (createSupabaseAdminClient() ?? supabase).storage;
  const { data, error } = await storage.from(BUCKET).remove(unused);
  if (error || !data?.length) {
    console.error(
      "[cms] could not delete images:",
      unused.join(", "),
      error?.message ?? "",
    );
    return false;
  }
  return true;
}
