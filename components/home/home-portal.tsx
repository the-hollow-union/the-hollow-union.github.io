import Link from "next/link";
import { Container } from "@/components/layout/container";
import { HomeWordmark } from "@/components/home/home-wordmark";
import { WebsiteEntryIntro } from "@/components/home/website-entry-intro";

export function HomePortal() {
  return (
    <WebsiteEntryIntro>
      <main className="flex flex-1 flex-col" id="main-content" tabIndex={-1}>
        <section
          aria-labelledby="portal-title"
          className="thu-portal-hero thu-home-portal relative flex min-h-[calc(100svh-10rem)] items-center overflow-hidden border-b border-border"
        >
          <Container className="thu-portal-layout relative z-10 w-full">
            <div className="thu-portal-text">
              <p className="thu-portal-kicker mb-6 font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
                A world in sound
                <span>THU / PORTAL</span>
              </p>
              <h1
                aria-label="The Hollow Union"
                className="thu-portal-title max-w-full text-4xl font-medium leading-tight text-text-primary sm:text-5xl 2xl:text-7xl"
                id="portal-title"
              >
                <HomeWordmark />
              </h1>
              <p className="thu-portal-copy mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
                The space between isolation and connection.
              </p>
              <nav
                aria-label="Explore The Hollow Union"
                className="thu-portal-nav mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
              >
                <Link className="thu-portal-link" href="/music">
                  Explore Music <span aria-hidden="true">↗</span>
                </Link>
                <Link className="thu-portal-link" href="/albums">
                  Enter The Vault <span aria-hidden="true">↗</span>
                </Link>
              </nav>
            </div>
            <div className="thu-portal-image-space" aria-hidden="true">
              <div className="thu-portal-artwork">
                <div className="thu-portal-artwork-meta">
                  <span>THE HOLLOW UNION</span>
                  <span>OPEN / SIGNAL</span>
                </div>
                <div className="thu-portal-aperture">
                  <span className="thu-portal-orbit thu-portal-orbit--outer" />
                  <span className="thu-portal-orbit thu-portal-orbit--inner" />
                  <span className="thu-portal-axis thu-portal-axis--horizontal" />
                  <span className="thu-portal-axis thu-portal-axis--vertical" />
                  <span className="thu-portal-rift" />
                  <span className="thu-portal-core" />
                </div>
                <div className="thu-portal-artwork-caption">
                  <span>ISOLATION</span>
                  <span className="thu-portal-connection" />
                  <span>CONNECTION</span>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="current-release-title"
          className="thu-home-section border-b border-border py-16 sm:py-20"
          data-portal-step="1"
          id="current-release"
        >
          <Container className="thu-home-section-layout grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="thu-home-section-copy">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
                Current / Relevant Release
              </p>
              <h2
                className="mt-4 text-2xl font-medium text-text-primary sm:text-3xl"
                id="current-release-title"
              >
                A release will appear here when available.
              </h2>
            </div>
            <Link className="thu-portal-link" href="/albums">
              Enter The Vault <span aria-hidden="true">↗</span>
            </Link>
          </Container>
        </section>

        <section
          aria-labelledby="featured-music-title"
          className="thu-home-section border-b border-border py-16 sm:py-20"
          data-portal-step="2"
        >
          <Container className="thu-home-section-layout grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="thu-home-section-copy">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
                Start here / Featured music
              </p>
              <h2
                className="mt-4 text-2xl font-medium text-text-primary sm:text-3xl"
                id="featured-music-title"
              >
                Selected music will appear here.
              </h2>
            </div>
            <Link className="thu-portal-link" href="/music">
              Explore Music <span aria-hidden="true">↗</span>
            </Link>
          </Container>
        </section>

        <section
          aria-labelledby="latest-transmission-title"
          className="thu-home-section border-b border-border py-16 sm:py-20"
          data-portal-step="3"
        >
          <Container className="thu-home-section-layout grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="thu-home-section-copy">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
                Latest Transmission
              </p>
              <h2
                className="mt-4 text-2xl font-medium text-text-primary sm:text-3xl"
                id="latest-transmission-title"
              >
                New transmissions will appear here.
              </h2>
            </div>
            <Link className="thu-portal-link" href="/journal">
              Open Journal <span aria-hidden="true">↗</span>
            </Link>
          </Container>
        </section>

        <section
          aria-label="Continue exploring"
          className="thu-home-section py-10 sm:py-14"
          data-portal-step="4"
        >
          <Container className="thu-home-explore flex flex-wrap items-center justify-end gap-6">
            <nav
              aria-label="Continue exploring"
              className="flex flex-wrap gap-x-6 gap-y-3"
            >
              <Link className="thu-portal-link" href="/music">
                Music
              </Link>
              <Link className="thu-portal-link" href="/albums">
                The Vault
              </Link>
              <Link className="thu-portal-link" href="/journal">
                Journal
              </Link>
            </nav>
          </Container>
        </section>
      </main>
    </WebsiteEntryIntro>
  );
}
