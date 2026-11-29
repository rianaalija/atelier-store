"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

/** Renders only when there is a session; signs out and returns home. */
export function SignOutButton() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!session) return null;

  async function handleSignOut() {
    setPending(true);
    setFailed(false);
    try {
      const { error } = await authClient.signOut();
      if (error) throw error;
    } catch {
      setFailed(true);
      setPending(false);
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={handleSignOut}
        disabled={pending}
        className="btn btn-secondary btn-sm"
      >
        {pending ? "Signing out…" : "Sign out"}
      </button>
      <div role="alert">
        {failed && (
          <p className="mt-3 text-danger">We couldn&apos;t sign you out. Please try again.</p>
        )}
      </div>
    </div>
  );
}
