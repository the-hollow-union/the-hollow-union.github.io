"use client";

import type { ReactNode } from "react";
import { flushSync } from "react-dom";
import {
  createContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";

export type RouteEntryIntent = {
  id: number;
  pathname: string;
  expiresAt: number;
};

type PageTransition = {
  id: number;
  destinationPath: string;
  label: string;
  stage: "signal" | "seal" | "crack" | "reveal" | "reduced" | "reduced-exit";
};

type RouteEntryIntentContextValue = {
  intent: RouteEntryIntent | null;
  consume: (id: number) => void;
};

const routeLabels: Record<string, string> = {
  "/": "Home",
  "/music": "Music",
  "/albums": "The Vault",
  "/journal": "Journal",
  "/about": "About",
  "/media": "Media",
  "/contact": "Contact",
  "/imprint": "Imprint",
  "/privacy": "Privacy",
};

function getRouteLabel(pathname: string) {
  return (
    routeLabels[pathname] ??
    pathname
      .split("/")
      .filter(Boolean)
      .at(-1)
      ?.replace(/-/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase()) ??
    "The Hollow Union"
  );
}

export const RouteEntryIntentContext =
  createContext<RouteEntryIntentContextValue | null>(null);

export function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const currentPath = useRef(pathname);
  const nextIntentId = useRef(0);
  const [entryIntent, setEntryIntent] = useState<RouteEntryIntent | null>(null);
  const [pageTransition, setPageTransition] = useState<PageTransition | null>(
    null,
  );

  useLayoutEffect(() => {
    const previousPath = currentPath.current;
    currentPath.current = pathname;
    if (previousPath !== pathname && pathname !== "/") {
      setEntryIntent(null);
    }
  }, [pathname]);

  useEffect(() => {
    if (!entryIntent) return;

    const timeout = window.setTimeout(
      () => {
        setEntryIntent((current) =>
          current?.id === entryIntent.id ? null : current,
        );
      },
      Math.max(0, entryIntent.expiresAt - Date.now()),
    );

    return () => window.clearTimeout(timeout);
  }, [entryIntent]);

  useEffect(() => {
    if (!pageTransition) return;

    if (pageTransition.stage === "reduced") {
      if (pathname === pageTransition.destinationPath) {
        const timeout = window.setTimeout(
          () =>
            setPageTransition((current) =>
              current?.id === pageTransition.id
                ? { ...current, stage: "reduced-exit" }
                : current,
            ),
          360,
        );
        return () => window.clearTimeout(timeout);
      }

      const timeout = window.setTimeout(
        () =>
          setPageTransition((current) =>
            current?.id === pageTransition.id ? null : current,
          ),
        5000,
      );
      return () => window.clearTimeout(timeout);
    }

    if (pageTransition.stage === "reduced-exit") {
      const timeout = window.setTimeout(
        () =>
          setPageTransition((current) =>
            current?.id === pageTransition.id ? null : current,
          ),
        220,
      );
      return () => window.clearTimeout(timeout);
    }

    if (
      pageTransition.stage === "crack" &&
      pathname === pageTransition.destinationPath
    ) {
      const timeout = window.setTimeout(
        () =>
          setPageTransition((current) =>
            current?.id === pageTransition.id
              ? { ...current, stage: "reveal" }
              : current,
          ),
        320,
      );
      return () => window.clearTimeout(timeout);
    }

    const nextStage = {
      signal: "seal",
      seal: "crack",
      reveal: null,
      crack: null,
    } as const;
    const next = nextStage[pageTransition.stage];
    if (!next) {
      if (pageTransition.stage === "reveal") {
        const timeout = window.setTimeout(
          () =>
            setPageTransition((current) =>
              current?.id === pageTransition.id ? null : current,
            ),
          760,
        );
        return () => window.clearTimeout(timeout);
      }
      return;
    }

    const duration = pageTransition.stage === "signal" ? 480 : 520;
    const timeout = window.setTimeout(
      () =>
        setPageTransition((current) =>
          current?.id === pageTransition.id
            ? { ...current, stage: next }
            : current,
        ),
      duration,
    );
    return () => window.clearTimeout(timeout);
  }, [pageTransition, pathname]);

  function consumeEntryIntent(id: number) {
    setEntryIntent((current) => (current?.id === id ? null : current));
  }

  useEffect(() => {
    function recordDestination(destinationPath: string) {
      const intent =
        destinationPath === "/" && currentPath.current !== "/"
          ? {
              id: ++nextIntentId.current,
              pathname: destinationPath,
              expiresAt: Date.now() + 10_000,
            }
          : null;

      const shouldAnimate = !window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const transition = {
        id: ++nextIntentId.current,
        destinationPath,
        label: getRouteLabel(destinationPath),
        stage: shouldAnimate ? ("signal" as const) : ("reduced" as const),
      };

      flushSync(() => {
        setEntryIntent(intent);
        setPageTransition(transition);
      });
    }

    function handleInternalLink(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (
        !link ||
        link.hasAttribute("download") ||
        (link.target && link.target !== "_self")
      ) {
        return;
      }

      const destination = new URL(link.href, window.location.href);
      if (
        destination.origin !== window.location.origin ||
        (destination.pathname === window.location.pathname &&
          destination.search === window.location.search)
      ) {
        return;
      }

      recordDestination(destination.pathname);
    }

    function handleHistoryNavigation() {
      recordDestination(window.location.pathname);
    }

    document.addEventListener("click", handleInternalLink, true);
    window.addEventListener("popstate", handleHistoryNavigation, true);

    return () => {
      document.removeEventListener("click", handleInternalLink, true);
      window.removeEventListener("popstate", handleHistoryNavigation, true);
    };
  }, []);

  return (
    <RouteEntryIntentContext.Provider
      value={{ intent: entryIntent, consume: consumeEntryIntent }}
    >
      <div
        className="thu-route-content flex flex-1 flex-col"
        data-route={pathname}
        key={pathname}
      >
        {children}
      </div>
      {pageTransition && (
        <div
          aria-hidden="true"
          className="thu-route-transition"
          data-stage={pageTransition.stage}
        >
          <span className="thu-route-shutter thu-route-shutter--top" />
          <span className="thu-route-shutter thu-route-shutter--bottom" />
          <span className="thu-route-signal-line" />
          <span className="thu-route-crack" />
          <span className="thu-route-title">{pageTransition.label}</span>
        </div>
      )}
    </RouteEntryIntentContext.Provider>
  );
}
