"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Logo } from "@/components/layout/logo";
import { publicNavigation } from "@/components/layout/public-navigation";

export function MobileNavigation() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  function openMenu() {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    setIsClosing(false);
    setIsVisible(false);
    dialog.showModal();
    setIsOpen(true);
    requestAnimationFrame(() => setIsVisible(true));
  }

  function closeMenu() {
    const dialog = dialogRef.current;

    if (!dialog?.open || isClosing) return;

    setIsClosing(true);
    setIsVisible(false);
  }

  function finishClosing() {
    dialogRef.current?.close();
  }

  return (
    <div className="lg:hidden">
      <button
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="min-h-11 px-3 font-mono text-xs uppercase tracking-[0.12em] text-text-primary focus-visible:outline-offset-4"
        onClick={openMenu}
        type="button"
      >
        Menu
      </button>

      <dialog
        aria-label="Site navigation"
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-0 text-text-primary"
        data-closing={isClosing ? "" : undefined}
        id="mobile-navigation"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeMenu();
          }
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClose={() => {
          setIsOpen(false);
          setIsClosing(false);
          setIsVisible(false);
        }}
        ref={dialogRef}
      >
        <div
          className={`thu-menu-panel flex min-h-full flex-col bg-surface ${
            isVisible ? "scale-100 opacity-100" : "scale-[0.985] opacity-0"
          }`}
          onTransitionEnd={(event) => {
            const reducedMotion = window.matchMedia(
              "(prefers-reduced-motion: reduce)",
            ).matches;

            if (
              event.target === event.currentTarget &&
              event.propertyName === (reducedMotion ? "opacity" : "scale") &&
              isClosing
            ) {
              finishClosing();
            }
          }}
        >
          <div className="flex min-h-20 items-center justify-between border-b border-border px-page-gutter">
            <Link
              aria-label="The Hollow Union home"
              className="text-text-primary"
              href="/"
              onClick={closeMenu}
            >
              <Logo />
            </Link>
            <button
              autoFocus
              className="min-h-11 px-3 font-mono text-xs uppercase tracking-[0.12em] text-text-primary"
              onClick={closeMenu}
              type="button"
            >
              Close
            </button>
          </div>

          <nav
            aria-label="Mobile main navigation"
            className="flex flex-1 items-center"
          >
            <ul className="w-full space-y-5 px-page-gutter py-12">
              {publicNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    className="block w-fit text-3xl font-medium text-text-primary focus-visible:outline-offset-4 sm:text-4xl"
                    href={item.href}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </div>
  );
}
