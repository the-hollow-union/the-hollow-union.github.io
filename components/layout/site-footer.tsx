import Link from "next/link";
import { Container } from "@/components/layout/container";

const legalNavigation = [
  { href: "/imprint", label: "Imprint" },
  { href: "/privacy", label: "Privacy" },
] as const;

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 py-8">
        <nav aria-label="Legal navigation">
          <ul className="flex flex-wrap gap-x-5 gap-y-3">
            {legalNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  className="text-sm text-text-secondary hover:text-text-primary"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="font-mono text-xs text-text-secondary">
          &copy; The Hollow Union {currentYear}
        </p>
      </Container>
    </footer>
  );
}
