import { Suspense, type ReactNode } from "react";

/**
 * Admin pages read the session cookie, which Cache Components only allows
 * beneath a Suspense boundary. Access control stays in the proxy and
 * `requireAdmin()`.
 */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fafafa]" />}>
      {children}
    </Suspense>
  );
}
