"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { NavLink } from "@/lib/navigation";
import { CloseIcon, MenuIcon } from "./icons";

type MobileMenuProps = {
  primary: NavLink[];
  secondary: NavLink[];
};

const MENU_ID = "mobile-menu";

/**
 * Below lg the primary nav lives in a full-screen modal <dialog>.
 * showModal() gives us the focus trap, an inert page behind it and Escape
 * handling; we add body scroll lock and return focus to the toggle.
 */
export function MobileMenu({ primary, secondary }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!open) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    // The toggle is hidden from lg up; don't leave an orphaned modal open
    // if the viewport grows past the breakpoint.
    const desktop = window.matchMedia("(width >= 64rem)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      root.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  const close = () => setOpen(false);

  // Fires for every way the dialog closes (Escape, close button, link,
  // breakpoint change), so focus always lands back on the toggle.
  const handleDialogClose = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className="inline-flex size-11 items-center justify-center lg:hidden"
        aria-expanded={open}
        aria-controls={MENU_ID}
        onClick={() => setOpen(true)}
      >
        <MenuIcon />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        ref={dialogRef}
        id={MENU_ID}
        aria-label="Menu"
        onClose={handleDialogClose}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-background p-0 text-foreground open:flex open:flex-col backdrop:bg-transparent"
      >
        <div className="shell flex h-14 shrink-0 items-center border-b border-border">
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center"
            onClick={close}
            autoFocus
          >
            <CloseIcon />
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <nav aria-label="Mobile" className="shell flex-1 overflow-y-auto py-8">
          <ul className="space-y-1">
            {primary.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="heading-3 block py-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <hr className="divider my-8" />
          <ul className="space-y-4">
            {secondary.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} className="link-nav">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </>
  );
}
