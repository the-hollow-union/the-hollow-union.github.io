import { Container } from "@/components/layout/container";

export function PublicPage({ title }: { title: string }) {
  return (
    <main className="flex flex-1 items-center" id="main-content" tabIndex={-1}>
      <Container className="w-full py-24 sm:py-32">
        <h1 className="max-w-4xl break-words text-4xl font-medium leading-tight text-text-primary sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 font-mono text-xs uppercase tracking-wide text-text-secondary">
          This section is being prepared.
        </p>
      </Container>
    </main>
  );
}
