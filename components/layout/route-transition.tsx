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

type RouteEntryIntentContextValue = {
  intent: RouteEntryIntent | null;
  consume: (id: number) => void;
};

export const RouteEntryIntentContext =
  createContext<RouteEntryIntentContextValue | null>(null);

export function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const currentPath = useRef(pathname);
  const nextIntentId = useRef(0);
  const [entryIntent, setEntryIntent] = useState<RouteEntryIntent | null>(null);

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

      flushSync(() => setEntryIntent(intent));
    }

    function preserveOutgoingPage() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const currentPage =
        document.querySelector<HTMLElement>(".thu-route-content");
      if (!currentPage) return;

      document.querySelectorAll("[data-route-snapshot]").forEach((snapshot) => {
        snapshot.remove();
      });

      const bounds = currentPage.getBoundingClientRect();
      const snapshot = currentPage.cloneNode(true) as HTMLElement;
      snapshot.classList.remove("thu-route-content");
      snapshot.dataset.routeSnapshot = "";
      snapshot.setAttribute("aria-hidden", "true");
      snapshot.inert = true;
      snapshot.removeAttribute("id");
      snapshot.querySelectorAll("[id]").forEach((element) => {
        element.removeAttribute("id");
      });
      Object.assign(snapshot.style, {
        position: "fixed",
        top: `${bounds.top}px`,
        left: `${bounds.left}px`,
        width: `${bounds.width}px`,
        height: `${bounds.height}px`,
        margin: "0",
        zIndex: "40",
        pointerEvents: "none",
      });

      document.body.appendChild(snapshot);
      const animation = snapshot.animate(
        [
          { filter: "blur(0)", opacity: 1, transform: "translateX(0)" },
          {
            filter: "blur(1px)",
            opacity: 0.08,
            transform: "translateX(-12px)",
          },
        ],
        {
          duration: 180,
          easing: "cubic-bezier(0.4, 0, 1, 1)",
          fill: "forwards",
        },
      );
      void animation.finished.then(
        () => snapshot.remove(),
        () => snapshot.remove(),
      );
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
      preserveOutgoingPage();
    }

    function handleHistoryNavigation() {
      recordDestination(window.location.pathname);
      preserveOutgoingPage();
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
    </RouteEntryIntentContext.Provider>
  );
}
