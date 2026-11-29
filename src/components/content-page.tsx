import type { ReactNode } from "react";

type ContentPageProps = {
  eyebrow: string;
  title: string;
  children: ReactNode;
};

/** Shell for text-led information pages: header, draft note, reading measure. */
export function ContentPage({ eyebrow, title, children }: ContentPageProps) {
  return (
    <div className="shell section-sm">
      {/* Not `max-w-prose`: Tailwind's static utility is 65ch and ignores the token. */}
      <div className="max-w-(--container-prose)">
        <p className="eyebrow text-muted">{eyebrow}</p>
        <h1 className="mt-3">{title}</h1>
        <p className="mt-3 text-muted">
          This page is a draft preview. Details may change before launch.
        </p>
        <div className="mt-10 space-y-10 lg:mt-14">{children}</div>
      </div>
    </div>
  );
}
