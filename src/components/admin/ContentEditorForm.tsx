"use client";

import { useActionState, type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { DraftPublishControls } from "@/components/admin/DraftPublishControls";
import { ErrorState } from "@/components/admin/StateViews";
import type { ActionState } from "@/lib/cms/actions";

interface ContentEditorFormProps {
  title: string;
  description?: string;
  action: (prevState: ActionState, formData: FormData) => Promise<ActionState>;
  currentStatus?: "draft" | "published";
  children: ReactNode;
}

const initialState: ActionState = { ok: false, message: "" };

export function ContentEditorForm({
  title,
  description,
  action,
  currentStatus = "draft",
  children,
}: ContentEditorFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-xl border border-zinc-200/90 bg-white p-6 shadow-2xs"
    >
      <div className="space-y-1 border-b border-zinc-100 pb-4">
        <h2 className="text-base font-semibold text-zinc-950">{title}</h2>
        {description ? (
          <p className="text-xs text-zinc-500">{description}</p>
        ) : null}
      </div>

      {state.message ? (
        state.ok ? (
          <div
            role="status"
            className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs font-medium text-emerald-800"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{state.message}</span>
          </div>
        ) : (
          <ErrorState title="Validation / Save Error" message={state.message} />
        )
      ) : null}

      <div className="space-y-5">{children}</div>

      <DraftPublishControls currentStatus={currentStatus} pending={pending} />
    </form>
  );
}
