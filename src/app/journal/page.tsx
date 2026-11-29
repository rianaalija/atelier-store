import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Journal",
};

export default function JournalPage() {
  return (
    <ContentPage eyebrow="The house" title="Journal">
      <section>
        <h2 className="sr-only">Stories</h2>
        <ul className="divide-y divide-border border-y border-border">
          <li className="py-8">
            <p className="eyebrow text-muted">Craft</p>
            <h3 className="mt-2">
              <Link href="/journal/a-study-in-black" className="link-nav">
                A study in black
              </Link>
            </h3>
            <p className="mt-3 text-muted">
              One coat, eleven metres of hand-gathered ruffle and three weeks at
              the bench. Inside the workroom where our signature outerwear is
              cut, pressed and finished by hand.
            </p>
          </li>
        </ul>
      </section>
    </ContentPage>
  );
}
