import type { Metadata } from "next";
import Link from "next/link";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function SignInPage() {
  return (
    <div className="shell section-sm">
      <div className="mx-auto max-w-md">
        <p className="eyebrow text-muted">Account</p>
        <h1 className="mt-3">Sign in</h1>

        <SignInForm />

        <p className="mt-8 border-t border-border pt-6 text-muted">
          New to Atelier?{" "}
          <Link href="/sign-up" className="link">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
