"use client";

import { useActionState } from "react";
import { Lock } from "lucide-react";
import { ErrorState } from "@/components/admin/StateViews";
import { loginAdminAction, type ActionState } from "@/lib/cms/actions";
import { inputClass } from "@/components/admin/AdminFormFields";

const initialState: ActionState = { ok: false, message: "" };

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const [state, formAction, pending] = useActionState(
    loginAdminAction,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      {!configured ? (
        <ErrorState
          title="Supabase Not Configured"
          message="Create .env.local from .env.example with your Supabase URL, anon key, service role key, and ADMIN_EMAIL, then run the SQL migrations in supabase/migrations/."
        />
      ) : null}

      {state.message ? (
        <ErrorState title="Authentication Failed" message={state.message} />
      ) : null}

      <div className="space-y-1.5">
        <label
          htmlFor="admin-email"
          className="block text-xs font-medium text-zinc-700"
        >
          Admin Email
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          disabled={!configured || pending}
          placeholder="admin@example.com"
          className={inputClass}
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="admin-password"
          className="block text-xs font-medium text-zinc-700"
        >
          Password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          disabled={!configured || pending}
          placeholder="••••••••••••"
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={!configured || pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Lock className="h-4 w-4" aria-hidden="true" />
        <span>{pending ? "Signing in..." : "Sign in to Admin"}</span>
      </button>
    </form>
  );
}
