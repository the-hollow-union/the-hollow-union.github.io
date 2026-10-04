"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { useContext, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/layout/logo";
import { RouteEntryIntentContext } from "@/components/layout/route-transition";

type IntroStage = "logo" | "signal" | "wordmark" | "reveal" | "complete";

const stageOrder: Record<Exclude<IntroStage, "complete">, IntroStage> = {
  logo: "signal",
  signal: "wordmark",
  wordmark: "reveal",
  reveal: "complete",
};

const stageDurations = {
  standard: {
    logo: 380,
    signal: 440,
    wordmark: 540,
    reveal: 420,
  },
  reduced: {
    logo: 220,
    signal: 140,
    wordmark: 260,
    reveal: 200,
  },
} as const;

export function WebsiteEntryIntro({ children }: { children: ReactNode }) {
  const routeEntry = useContext(RouteEntryIntentContext);
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const isSoftEntry = routeEntry?.pathname === "/";
  const [stage, setStage] = useState<IntroStage>(() =>
    isSoftEntry ? "complete" : "logo",
  );
  const introIsActive = stage !== "complete";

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
      document
        .getElementById("main-content")
        ?.focus({ preventScroll: true });
    });
  }

  function handleIntroKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      skipIntro();
    } else if (event.key === "Tab") {
      event.preventDefault();
      skipButtonRef.current?.focus();
    }
  }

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
          aria-modal="true"
          className="thu-entry-intro"
          data-stage={stage}
          onKeyDown={handleIntroKeyDown}
          role="dialog"
        >
          <span className="thu-entry-signal-line" aria-hidden="true" />
          <div className="thu-entry-identity" aria-hidden="true">
            {(stage === "logo" || stage === "signal") && (
              <span className="thu-entry-mark" data-copy="THU">
                <Logo className="thu-entry-logo" />
              </span>
            )}
            {(stage === "wordmark" || stage === "reveal") && (
              <span className="thu-entry-wordmark">The Hollow Union</span>
            )}
          </div>
          <p className="sr-only">
            The Hollow Union. Press Escape or choose Skip intro to continue.
          </p>
          <button
            autoFocus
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