# The Hollow Union

The Hollow Union ist ein eigenständiges Musikprojekt. Diese Next.js-Anwendung bildet seine öffentliche Website und das private Studio in einem gemeinsamen Projekt ab.

## Stack

- Next.js 16 und React 19
- TypeScript 5
- Tailwind CSS 4
- ESLint und Prettier

## Voraussetzungen

- Node.js 20.9 oder neuer
- npm

## Lokal starten

```bash
npm ci
npm run dev
```

Die Entwicklungsseite ist anschließend unter [http://localhost:3000](http://localhost:3000) erreichbar.

## Prüfungen

```bash
npm run format:check
npm run lint
npx tsc --noEmit
npm run build
```

## Projektdokumentation

- [Entwicklungsregeln](AGENTS.md)
- [Website-Spezifikation](docs/THU-WEBSITE-SPEC.md)
- [Roadmap](docs/THU-WEBSITE-ROADMAP.md)
