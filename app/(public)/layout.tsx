import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { RouteTransition } from "@/components/layout/route-transition";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-surface focus:px-4 focus:py-3"
        href="#main-content"
      >
        Skip to content
      </a>
      <SiteHeader />
      <RouteTransition>{children}</RouteTransition>
      <SiteFooter />
    </div>
  );
}
