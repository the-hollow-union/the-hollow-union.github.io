import Link from "next/link";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { publicNavigation } from "@/components/layout/public-navigation";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <Container className="flex min-h-20 items-center justify-between gap-8">
        <Link
          aria-label="The Hollow Union home"
          className="shrink-0 text-text-primary"
          href="/"
        >
          <Logo />
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {publicNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  className="font-mono text-xs uppercase tracking-wide text-text-secondary hover:text-text-primary"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <MobileNavigation />
      </Container>
    </header>
  );
}
