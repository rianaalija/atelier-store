import type { Metadata } from "next";
import Link from "next/link";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = {
  title: "Create an account",
};

export default function SignUpPage() {
  return (
    <div className="shell section-sm">
      <div className="mx-auto max-w-md">
        <p className="eyebrow text-muted">Account</p>
        <h1 className="mt-3">Create an account</h1>

        <SignUpForm />

        <p className="mt-8 border-t border-border pt-6 text-muted">
          Already have an account?{" "}
          <Link href="/sign-in" className="link">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
