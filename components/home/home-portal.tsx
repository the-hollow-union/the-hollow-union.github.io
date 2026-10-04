import Link from "next/link";
import { Container } from "@/components/layout/container";
import { WebsiteEntryIntro } from "@/components/home/website-entry-intro";

export function HomePortal() {
  return (
    <WebsiteEntryIntro>
      <main
        className="flex flex-1 flex-col"
        id="main-content"
        tabIndex={-1}
      >
        <section
          aria-labelledby="portal-title"
          className="thu-portal-hero relative flex min-h-[calc(100svh-10rem)] items-center overflow-hidden border-b border-border"
        >
          <div className="thu-portal-frame" aria-hidden="true">
            <span className="thu-portal-signal" />
          </div>
          <Container className="relative z-10 w-full py-24 text-center sm:py-32">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
              A world in sound
            </p>
            <h1
              className="thu-portal-title mx-auto max-w-5xl text-4xl font-medium leading-tight text-text-primary sm:text-6xl lg:text-7xl"
              id="portal-title"
            >
              The Hollow Union
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              The space between isolation and connection.
            </p>
            <nav
              aria-label="Explore The Hollow Union"
              className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
            >
              <Link className="thu-portal-link" href="/music">
                Explore Music <span aria-hidden="true">↗</span>
              </Link>
              <Link className="thu-portal-link" href="/albums">
                Enter The Vault <span aria-hidden="true">↗</span>
              </Link>
            </nav>
          </Container>
        </section>

        <section aria-labelledby="latest-release-title" className="border-b border-border py-20 sm:py-28">
          <Container className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
                The Vault / Latest signal
              </p>
              <h2
                className="mt-4 text-2xl font-medium text-text-primary sm:text-3xl"
                id="latest-release-title"
              >
                Latest release
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary">
                The latest published release will appear here.
              </p>
            </div>
            <Link className="thu-portal-link" href="/albums">
              Browse The Vault <span aria-hidden="true">↗</span>
            </Link>
          </Container>
        </section>

        <section aria-labelledby="start-here-title" className="border-b border-border py-20 sm:py-28">
          <Container className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
                A way in
              </p>
              <h2
                className="mt-4 text-2xl font-medium text-text-primary sm:text-3xl"
                id="start-here-title"
              >
                Start here
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary">
                A considered entry into the music of The Hollow Union.
              </p>
            </div>
            <Link className="thu-portal-link" href="/music">
              Explore selected music <span aria-hidden="true">↗</span>
            </Link>
          </Container>
        </section>

        <section aria-labelledby="latest-transmission-title" className="border-b border-border py-20 sm:py-28">
          <Container className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
                Transmission
              </p>
              <h2
                className="mt-4 text-2xl font-medium text-text-primary sm:text-3xl"
                id="latest-transmission-title"
              >
                Latest transmission
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary">
                The latest transmission will appear here.
              </p>
            </div>
            <Link className="thu-portal-link" href="/journal">
              Open Journal <span aria-hidden="true">↗</span>
            </Link>
          </Container>
        </section>

        <section aria-label="Continue exploring" className="py-14 sm:py-20">
          <Container className="flex flex-wrap items-center justify-between gap-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
              The space between isolation and connection.
            </p>
            <a className="thu-portal-link" href="#main-content">
              Return to the portal <span aria-hidden="true">↑</span>
            </a>
          </Container>
        </section>
      </main>
    </WebsiteEntryIntro>
  );
}