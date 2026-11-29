"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { NETWORK_ERROR_MESSAGE, authErrorMessage } from "./auth-error";

const labelClass = "eyebrow block";
const inputClass = "mt-2 h-12 w-full border border-border-strong bg-background px-4 text-body";

export function SignInForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError(null);
    setPending(true);

    try {
      const { error } = await authClient.signIn.email({
        email: String(form.get("email")),
        password: String(form.get("password")),
      });
      if (error) {
        setError(authErrorMessage(error));
        setPending(false);
        return;
      }
    } catch {
      setError(NETWORK_ERROR_MESSAGE);
      setPending(false);
      return;
    }

    // Stay pending through the navigation so the form can't be resubmitted.
    router.push("/account");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10">
      <div className="mt-6 first:mt-0">
        <label htmlFor="sign-in-email" className={labelClass}>
          Email address
        </label>
        <input
          id="sign-in-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={inputClass}
        />
      </div>
      <div className="mt-6 first:mt-0">
        <label htmlFor="sign-in-password" className={labelClass}>
          Password
        </label>
        <input
          id="sign-in-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClass}
        />
      </div>

      <div role="alert">{error && <p className="mt-6 text-danger">{error}</p>}</div>

      <button type="submit" className="btn btn-primary btn-block mt-8" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
