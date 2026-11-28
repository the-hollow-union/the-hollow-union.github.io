"use client";

import type { ReactNode } from "react";
import { useContext, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/layout/logo";
import { HomeWordmark } from "@/components/home/home-wordmark";
import { RouteEntryIntentContext } from "@/components/layout/route-transition";

type IntroStage =
  "logo" | "signal" | "wordmark" | "seal" | "crack" | "reveal" | "complete";

const stageOrder: Record<Exclude<IntroStage, "complete">, IntroStage> = {
  logo: "signal",
  signal: "wordmark",
  wordmark: "seal",
  seal: "crack",
  crack: "reveal",
  reveal: "complete",
};

const stageDurations = {
  standard: {
    logo: 1900,
    signal: 620,
    wordmark: 1550,
    seal: 780,
    crack: 340,
    reveal: 760,
  },
  reduced: {
    logo: 500,
    signal: 220,
    wordmark: 520,
    seal: 260,
    crack: 120,
    reveal: 280,
  },
} as const;

export function WebsiteEntryIntro({ children }: { children: ReactNode }) {
  const routeEntry = useContext(RouteEntryIntentContext);
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const entryIntent = routeEntry?.intent;
  const isSoftEntry = entryIntent?.pathname === "/";
  const [stage, setStage] = useState<IntroStage>(() =>
    isSoftEntry ? "complete" : "logo",
  );
  const introIsActive = stage !== "complete";

  useEffect(() => {
    if (isSoftEntry && entryIntent) routeEntry?.consume(entryIntent.id);
  }, [entryIntent, isSoftEntry, routeEntry]);

  useEffect(() => {
    if (stage === "complete") return;

    const isReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const duration = isReducedMotion
      ? stageDurations.reduced[stage]
      : stageDurations.standard[stage];
    const timeout = window.setTimeout(
      () => setStage(stageOrder[stage]),
      duration,
    );

    return () => window.clearTimeout(timeout);
  }, [stage]);

  function skipIntro() {
    setStage("complete");
    window.requestAnimationFrame(() => {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    });
  }

  useEffect(() => {
    if (!introIsActive) return;

    skipButtonRef.current?.focus();

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        skipIntro();
        return;
      }

      if (event.key !== "Tab") return;

      const focusTargets = [
        skipButtonRef.current,
        document.querySelector<HTMLAnchorElement>('a[href="#main-content"]'),
      ].filter(
        (target): target is HTMLButtonElement | HTMLAnchorElement =>
          target !== null,
      );
      const currentIndex = focusTargets.findIndex(
        (target) => target === document.activeElement,
      );
      const direction = event.shiftKey ? -1 : 1;
      const nextIndex =
        currentIndex === -1
          ? direction < 0
            ? focusTargets.length - 1
            : 0
          : (currentIndex + direction + focusTargets.length) %
            focusTargets.length;

      event.preventDefault();
      focusTargets[nextIndex]?.focus();
    }

    function handleSkipLinkClick(event: MouseEvent) {
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest('a[href="#main-content"]')
      ) {
        skipIntro();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleSkipLinkClick, true);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleSkipLinkClick, true);
    };
  }, [introIsActive]);

  return (
    <div className="thu-home-shell">
      <div
        aria-hidden={introIsActive || undefined}
        className="thu-home-content"
        data-entry-stage={stage}
        inert={introIsActive}
      >
        {children}
      </div>

      {introIsActive && (
        <div
          aria-label="The Hollow Union introduction"
          aria-describedby="entry-intro-description"
          aria-modal="true"
          className="thu-entry-intro"
          data-stage={stage}
          role="dialog"
        >
          <span
            className="thu-entry-shutter thu-entry-shutter--top"
            aria-hidden="true"
          />
          <span
            className="thu-entry-shutter thu-entry-shutter--bottom"
            aria-hidden="true"
          />
          <span className="thu-entry-signal-line" aria-hidden="true" />
          <span className="thu-entry-crack" aria-hidden="true" />
          <div className="thu-entry-identity" aria-hidden="true">
            {(stage === "logo" || stage === "signal") && (
              <span className="thu-entry-mark" data-stage={stage}>
                <Logo className="thu-entry-logo" />
              </span>
            )}
            <span className="thu-entry-wordmark" data-stage={stage}>
              <HomeWordmark
                state={
                  stage === "wordmark" || stage === "seal" || stage === "crack"
                    ? "expanding"
                    : stage === "reveal"
                      ? undefined
                      : "compact"
                }
              />
            </span>
          </div>
          <p className="sr-only" id="entry-intro-description">
            The Hollow Union. Press Escape or choose Skip intro to continue.
          </p>
          <button
            className="thu-entry-skip"
            onClick={skipIntro}
            ref={skipButtonRef}
            type="button"
          >
            Skip intro
          </button>
        </div>
      )}
    </div>
  );
}
