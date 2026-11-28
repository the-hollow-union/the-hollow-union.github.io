import { Container } from "@/components/layout/container";

const sectionNumbers: Record<string, string> = {
  Music: "01",
  "THE VAULT": "02",
  Journal: "03",
  About: "04",
  Media: "05",
  Contact: "06",
};

export function PublicPage({ title }: { title: string }) {
  const sectionNumber = sectionNumbers[title] ?? "—";
  const isDocumentPage = sectionNumber === "—";

  return (
    <main
      className="thu-section-page flex flex-1 items-center"
      data-page-kind={isDocumentPage ? "document" : "section"}
      id="main-content"
      tabIndex={-1}
    >
      <Container className="thu-section-layout w-full">
        <section aria-labelledby="section-title" className="thu-section-copy">
          <div className="thu-section-kicker">
            <span>THU / PUBLIC TRANSMISSION</span>
            <span>{sectionNumber}</span>
          </div>
          <h1
            className="thu-section-title break-words font-medium leading-tight text-text-primary"
            id="section-title"
          >
            {title}
          </h1>
          <div className="thu-section-rule" aria-hidden="true">
            <span />
          </div>
          <p className="thu-section-status">
            <span className="thu-section-status-mark" aria-hidden="true" />
            This section is being prepared.
          </p>
          <p className="thu-section-signature">
            The Hollow Union / {sectionNumber}
          </p>
        </section>

        <div className="thu-section-signal" aria-hidden="true">
          <div className="thu-section-signal-head">
            <span>Signal field</span>
            <span>THU — {sectionNumber}</span>
          </div>
          <div className="thu-section-signal-aperture">
            <span className="thu-section-signal-ring thu-section-signal-ring--outer" />
            <span className="thu-section-signal-ring thu-section-signal-ring--middle" />
            <span className="thu-section-signal-ring thu-section-signal-ring--inner" />
            <span className="thu-section-signal-axis thu-section-signal-axis--horizontal" />
            <span className="thu-section-signal-axis thu-section-signal-axis--vertical" />
            <span className="thu-section-signal-core" />
            <span className="thu-section-signal-cut" />
          </div>
          <div className="thu-section-signal-foot">
            <span>Independent music project</span>
            <span>{isDocumentPage ? "DOCUMENT" : "TRANSMISSION"}</span>
          </div>
        </div>
      </Container>
    </main>
  );
}
