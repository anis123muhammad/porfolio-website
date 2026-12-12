"use client";

import {
  useCallback,
  useRef,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import { unstable_rethrow } from "next/navigation";
import { DraftPublishControls } from "@/components/admin/DraftPublishControls";
import { PublishConfirmationDialog } from "@/components/admin/PublishConfirmationDialog";
import { ErrorState } from "@/components/admin/StateViews";
import { toast } from "@/components/admin/Toaster";
import { UploadGateContext } from "@/components/admin/upload-gate";
import type { ActionState } from "@/lib/cms/actions";
import type { PublishStatus } from "@/types/cms";

interface ContentEditorFormProps {
  title: string;
  description?: string;
  action: (prevState: ActionState, formData: FormData) => Promise<ActionState>;
  currentStatus?: PublishStatus;
  /** One-record pages (profile, about, ...) keep their values after the first save. */
  singleton?: boolean;
  children: ReactNode;
}

const initialState: ActionState = { ok: false, message: "" };

export function ContentEditorForm({
  title,
  description,
  action,
  currentStatus = "draft",
  singleton = false,
  children,
}: ContentEditorFormProps) {
  // The action is called directly rather than via <form action>, because React
  // resets such forms afterwards, which discards what was typed.
  const formRef = useRef<HTMLFormElement>(null);
  const [saving, setSaving] = useState<PublishStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [fieldsVersion, setFieldsVersion] = useState(0);
  const [uploads, setUploads] = useState(0);
  const [, startTransition] = useTransition();

  const trackUpload = useCallback(() => {
    setUploads((n) => n + 1);
    return () => setUploads((n) => n - 1);
  }, []);

  const closeDialog = useCallback(() => {
    setConfirming(false);
    setError(null);
  }, []);

  function save(intent: PublishStatus) {
    const form = formRef.current;
    if (!form || saving || uploads > 0) return;

    const formData = new FormData(form);
    formData.set("intent", intent);
    const isNewRecord = !formData.get("id");

    setSaving(intent);
    setError(null);
    startTransition(async () => {
      try {
        const result = await action(initialState, formData);
        if (!result.ok) {
          setError(result.message);
          toast.error(result.message);
          return;
        }
        setConfirming(false);
        toast.success(
          `${result.message} ${
            intent === "published"
              ? "It is now live on your portfolio."
              : "Saved as a draft, so it is hidden from the public site."
          }`,
        );
        if (isNewRecord && !singleton) {
          setFieldsVersion((v) => v + 1);
        }
      } catch (err) {
        unstable_rethrow(err);
        const message = "Could not reach the server. Your changes were not saved.";
        setError(message);
        toast.error(message);
      } finally {
        setSaving(null);
      }
    });
  }

  const busy = saving !== null || uploads > 0;

  return (
    <form
      ref={formRef}
      method="post"
      onSubmit={(e) => {
        e.preventDefault();
        save("draft");
      }}
      onKeyDown={(e) => {
        // Enter would otherwise "Save as Draft" and take a published item offline.
        if (e.key === "Enter" && e.target instanceof HTMLInputElement) {
          e.preventDefault();
        }
      }}
      className="space-y-6 rounded-xl border border-zinc-200/90 bg-white p-6 shadow-2xs"
    >
      <div className="space-y-1 border-b border-zinc-100 pb-4">
        <h2 className="text-base font-semibold text-zinc-950">{title}</h2>
        {description ? (
          <p className="text-xs text-zinc-500">{description}</p>
        ) : null}
      </div>

      {error && !confirming ? (
        <ErrorState title="Validation / Save Error" message={error} />
      ) : null}

      <UploadGateContext value={trackUpload}>
        <div key={fieldsVersion} className="space-y-5">
          {children}
        </div>
      </UploadGateContext>

      <DraftPublishControls
        currentStatus={currentStatus}
        savingDraft={saving === "draft"}
        disabled={busy}
        uploading={uploads > 0}
        onPublish={() => {
          if (formRef.current?.reportValidity()) {
            setError(null);
            setConfirming(true);
          }
        }}
      />

      <PublishConfirmationDialog
        open={confirming}
        itemLabel={title.replace(/^(Add|Edit)[^:]*:\s*/, "")}
        pending={saving === "published"}
        error={error}
        onCancel={closeDialog}
        onConfirm={() => save("published")}
      />
    </form>
  );
}
