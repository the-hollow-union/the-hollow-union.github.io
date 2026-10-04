"use client";

import type { ReactNode } from "react";
import { flushSync } from "react-dom";
import { createContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export type RouteEntryIntent = {
  id: number;
  pathname: string;
};

export const RouteEntryIntentContext =
  createContext<RouteEntryIntent | null>(null);

export function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const currentPath = useRef(pathname);
  const nextIntentId = useRef(0);
  const [entryIntent, setEntryIntent] = useState<RouteEntryIntent | null>(null);

  useLayoutEffect(() => {
    currentPath.current = pathname;
  }, [pathname]);

  useEffect(() => {
    function recordDestination(destinationPath: string) {
      const intent =
        destinationPath === "/" && currentPath.current !== "/"
          ? { id: ++nextIntentId.current, pathname: destinationPath }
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
    <RouteEntryIntentContext.Provider value={entryIntent}>
      <div className="thu-route-content flex flex-1 flex-col" key={pathname}>
        {children}
      </div>
    </RouteEntryIntentContext.Provider>
  );
}
