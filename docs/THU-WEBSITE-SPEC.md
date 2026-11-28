# The Hollow Union — Website Specification

**Version:** 1.0  
**Status:** Living Specification  
**Project:** The Hollow Union  
**Type:** Artist Website + Private Studio  
**Language:** English content / German development documentation

---

# 1. Projektvision

Die Website von **The Hollow Union (THU)** ist nicht einfach eine klassische Musiker-Website.

Sie soll sich wie ein **eigener digitaler Ort** anfühlen.

Die Website soll Musik präsentieren, aber gleichzeitig die Welt, Atmosphäre und Identität von The Hollow Union transportieren. Sie soll nicht versuchen, möglichst viele Funktionen oder visuelle Effekte unterzubringen, sondern gezielt Momente schaffen, die sich eigenständig und erinnerbar anfühlen.

Die Website ist damit gleichzeitig:

- zentrale öffentliche Präsenz des Projekts
- Discography
- Plattform für Songs, Alben und Lyrics
- Journal / persönlicher Veröffentlichungsraum
- Kontaktmöglichkeit
- visuelle Erweiterung der Musik
- langfristige Heimat des Projekts
- privates Studio zur Verwaltung der öffentlichen Inhalte

Die Website soll sich **nicht wie ein Template**, ein typischer Musiker-Baukasten oder ein generisches CMS anfühlen.

Sie soll nach **The Hollow Union** aussehen.

---

# 2. Identität von The Hollow Union

The Hollow Union beschäftigt sich mit dem Spannungsfeld zwischen:

- Leere und Verbindung
- Isolation und Nähe
- Stille und Lärm
- innerer Welt und äußerer Welt
- Vergangenheit und Gegenwart
- dem, was gesagt wird, und dem, was unausgesprochen bleibt

"Hollow" steht für die Leere.

"Union" steht für den Wunsch nach Verbindung.

Die Musik soll Gefühle ausdrücken, für die Menschen manchmal selbst keine passenden Worte haben.

Die Website muss diese Grundidee nicht ständig erklären.

Sie soll sie **fühlbar machen**.

---

# 3. Grundprinzip

> The website should feel like a place, not a tech demo.

Die Website darf technisch beeindruckend sein.

Sie darf ungewöhnliche Interaktionen, Animationen, Übergänge, Verzerrungen und atmosphärische Elemente besitzen.

Aber diese Elemente müssen der Identität und dem Inhalt dienen.

Nicht jeder Abschnitt braucht einen Effekt.

Nicht jede Interaktion muss "wow" schreien.

Das Ziel ist eine Balance aus:

- Ruhe
- Atmosphäre
- Rohheit
- Präzision
- Spannung
- Überraschung

Die Website soll an manchen Stellen bewusst minimalistisch sein und an anderen Stellen einen echten **"Holy shit"-Moment** erzeugen.

---

# 4. Technische Architektur

Es wird **eine einzige Next.js-Anwendung** verwendet.

Öffentliche Website und privates Studio leben innerhalb desselben Projekts.

Grundidee:

```text
The Hollow Union
│
├── Public Website
│   ├── Home
│   ├── Music
│   ├── Albums
│   ├── Lyrics
│   ├── Journal
│   ├── About
│   ├── Media
│   └── Contact
│
└── Private Studio
    ├── Dashboard
    ├── Songs
    ├── Albums
    ├── Journal
    ├── Announcements
    ├── Media
    ├── Messages
    └── Settings
```

Es sollen **nicht zwei getrennte Websites** entstehen.

Public Site und Studio teilen:

- Datenbank
- Komponenten
- Designsystem
- Typen
- Authentifizierung
- Content-Modelle
- Business Logic

---

# 5. Technologie

Die konkrete Version soll bei Projektinitialisierung auf den jeweils aktuellen stabilen Versionen basieren.

Vorgesehener Stack:

- Next.js
- React
- TypeScript
- Tailwind CSS
- Motion
- PostgreSQL
- Supabase
- Prisma
- Authentifizierung
- Vercel
- GitHub

Technologien sollen nicht nur deshalb eingesetzt werden, weil sie verfügbar sind.

Jede Technologie muss einen konkreten Zweck erfüllen.

---

# 6. Content-System

Es gibt zwei unterschiedliche Arten von Content.

## 6.1 Kreative Wahrheit

Notion bleibt der Ort für:

- Songideen
- unfertige Lyrics
- Konzepte
- Gedanken
- Produktionsnotizen
- Moodboards
- persönliche Notizen
- unfertige Ideen
- Experimente

Notion ist **nicht** Teil des öffentlichen Website-CMS.

Es muss nicht versucht werden, Notion vollständig in das Studio zu kopieren.

---

## 6.2 Website-Wahrheit

Die Datenbank enthält ausschließlich Informationen, die für die Website beziehungsweise das Studio relevant sind.

Dazu gehören beispielsweise:

- Songs
- Releases
- Tracklists
- Journal Entries
- Announcements
- Media Assets
- Kontaktanfragen
- Veröffentlichungszeitpunkte
- öffentliche Metadaten

Das Studio ist die zentrale Verwaltungsoberfläche für diesen Content.

---

# 7. Single Source of Truth

Für öffentlich angezeigte Website-Inhalte gilt:

> Die Datenbank ist die zentrale Quelle.

Es sollen keine wichtigen Inhalte gleichzeitig manuell in mehreren Dateien gepflegt werden.

Beispiel:

Ein Songtitel darf nicht gleichzeitig

- in einer React-Datei,
- in einer JSON-Datei,
- in einer Markdown-Datei
- und in der Datenbank

manuell gepflegt werden.

Der öffentliche Content kommt aus der vorgesehenen Datenquelle.

---

# 8. Öffentliche Routes

Vorgesehene Struktur:

```text
/
 /music
 /albums
/albums/[release]
 /lyrics
 /journal
 /about
 /media
 /contact
 /imprint
 /privacy
```

Die konkrete Struktur darf während der Entwicklung angepasst werden, wenn sich dadurch eine bessere Architektur ergibt.

Keine unnötigen Seiten nur um der Vollständigkeit willen.

Die Informationsarchitektur trennt musikalischen Einstieg und Archiv:

- `/music` ist die musikalische Experience- und Einstiegsseite, kein vollständiges Songarchiv.
- `/albums` ist das vollständige Archiv aller veröffentlichten Releases.
- `/albums/[release]` zeigt die Release-Details einschließlich Tracklist.
- Ein Song kann aus einer Release-Tracklist ausgewählt werden und später eine eigene Detailansicht erhalten. Der konkrete Pfad wird bei der Umsetzung festgelegt; ein separates Songarchiv ist nicht vorgesehen.
- Eine spätere Suche oder Filterung des Release-Archivs darf Songs auffindbar machen, ohne ein redundantes Songarchiv einzuführen.

Visuelle Rollen der öffentlichen Routes:

- `/` ist Portal und Einstieg in die Welt von The Hollow Union.
- `/music` ist der kuratierte musikalische Einstieg, kein vollständiges Archiv.
- `/albums` ist **The Vault**, das spätere Release-Archiv mit Artwork-Fokus.
- `/journal` ist editorial und textorientiert.
- `/about` ist ruhig-editorial und erklärt das Projekt, ohne es zu übererklären.
- `/media` ist bildorientiert, sobald echtes freigegebenes Material vorhanden ist.
- `/contact` ist funktional und klar.
- `/imprint` und `/privacy` sind sachlich, gut lesbar und funktional.

Diese Rollen teilen Typografie, Abstände, Linien und Interaktionsregeln, verlangen aber keine identischen Seitenlayouts.

---

# 9. Home

Die Startseite ist der wichtigste atmosphärische Einstieg.

Sie soll nicht einfach bestehen aus:

```text
Logo
Bio
Latest Single
Social Links
Footer
```

Stattdessen soll sie sich wie ein **Portal in die Welt von THU** anfühlen.

Mögliche Elemente:

- zentrale visuelle Fläche
- interaktives Signal
- subtile Bewegung
- aktuelle Veröffentlichung
- kurze Journal-/Transmission-Elemente
- optionaler Countdown
- dezente Navigation

Die Startseite darf ungewöhnlich sein.

Sie darf beispielsweise mit einer zentralen Form, einem Signal, einer verzerrten Fläche oder einem anderen wiedererkennbaren visuellen Element arbeiten.

Die genaue Umsetzung soll erst während der Entwicklung entschieden werden.

---

# 10. Visuelle Identität

Grundrichtung:

## DARK & RAW

Die Website soll dunkel, atmosphärisch und modern wirken.

Aber nicht:

- generisches Cyberpunk
- übertriebener Glitch-Look
- "Hacker-Website"
- reine Tech-Ästhetik
- künstlich düster

Die visuelle Sprache soll eher an eine Mischung aus:

- analogem Material
- digitaler Oberfläche
- Musiksoftware
- Fotografien
- Papier
- Signalstörungen
- Dunkelheit
- Licht
- Texturen

erinnern.

---

# 11. Farbgrundsystem

Default-Farben:

```css
--bg-primary: #0a0a0b;
--bg-secondary: #121214;

--border-color: rgba(255, 255, 255, 0.08);

--text-primary: #f3f4f6;
--text-secondary: #9ca3af;

--accent-color: #4f1196;
--accent-interactive: #a78bfa;

--grain-opacity: 0.03;
```

Die dunkle Basis und neutralen Textfarben bleiben die globale Grundwelt. `#4F1196` ist der bevorzugte THU-Markenakzent für gezielte Flächen, Signale und dekorative Akzente; er ist kein kleiner Text- oder Fokusfarbton auf Schwarz. Für kleine interaktive Texte und Fokusindikatoren wird die kontrastreiche hellere Variante `#A78BFA` verwendet. `#3B82F6` und `#22D3EE` bleiben verfügbare Farben für passende elektronische Musik- und Visual-Kontexte, sind aber keine globalen Themes.

---

# 12. Release-spezifische Farben

Singles und Alben dürfen später eigene, vom Künstler festgelegte Akzentfarben besitzen.

Beispielsweise:

```text
Default THU
→ neutral / dunkel

Release A
→ kaltes Blau

Release B
→ warmes Rot

Release C
→ entsättigtes Grün
```

Diese Farben sollen **artist-controlled** sein und innerhalb des jeweiligen Releases bleiben. Der globale THU-Akzent ist neutraler Fallback; ein Release färbt nicht automatisch das globale UI um.

Die Website soll nicht automatisch eine beliebige Farbe aus einem Cover ziehen und diese ungefragt als Theme verwenden.

Automatische Farbanalyse kann später als Hilfsfunktion verwendet werden, aber die finale Entscheidung liegt beim Künstler. Cover-Farben dürfen nicht ungeprüft automatisch als Theme übernommen werden.

---

# 13. Typografie

Die Typografie soll eine klare Hierarchie besitzen.

Grundidee:

### Content

Eine moderne, gut lesbare Sans-Serif.

### UI / Metadaten

Monospace kann gezielt eingesetzt werden für:

- BPM
- Key
- Datum
- Status
- technische Informationen
- kleine Labels
- Navigationselemente

### Lyrics

Lyrics dürfen eine eigene typografische Behandlung bekommen.

Courier New oder eine ähnliche Schreibmaschinenästhetik kann gezielt eingesetzt werden, muss aber nicht überall verwendet werden.

Monospace darf nicht zum Selbstzweck werden.

Geist Sans bleibt die primäre Schrift für Überschriften und lesbare Inhalte. Geist Mono wird gezielt für Metadaten, technische Kennzeichnungen und ausgewählte Navigation verwendet. Kleine Versalien sollen nicht den Großteil der Oberfläche prägen.

---

# 14. Grain / Textur

Eine sehr subtile globale Körnung darf als wiederkehrendes visuelles Element verwendet werden.

Sie soll:

- Tiefe erzeugen
- digitale Perfektion brechen
- die analoge Seite der Ästhetik unterstützen

Sie darf niemals die Lesbarkeit beeinträchtigen.

---

# 15. Animation und Motion

Animation ist ein wichtiger Bestandteil der Website.

Sie soll aber eine Hierarchie besitzen.

## Ebene 1 — Ambient

Sehr subtile permanente Effekte:

- Grain
- leichte Bewegungen
- minimale Hintergrundveränderungen
- Signalbewegungen

Diese Effekte sollen kaum bewusst wahrgenommen werden.

---

## Ebene 2 — Interactive

Reaktionen auf Benutzerinteraktion:

- Artwork Hover
- Navigation
- Buttons
- kleine Verzerrungen
- Signal-/Waveform-Reaktionen
- Seitenübergänge

---

## Ebene 3 — Signature Moments

Stärkere Effekte werden nur an ausgewählten Stellen verwendet.

Beispiele:

- Opening / Portal
- Release Transition
- immersive Lyrics
- besondere Announcements
- spezielle Home-Interaktionen

Diese Momente sollen bewusst besonders wirken.

---

# 16. Navigation

Die Navigation soll minimal bleiben.

Sie darf teilweise als feste Micro-Navigation umgesetzt werden.

Ein mögliches Prinzip:

```text
THU                         MENU
```

oder eine ähnlich reduzierte Struktur.

Die Navigation soll nicht permanent große Teile des Bildschirms einnehmen.

---

# 17. Overlay-Menü

Das Hauptmenü darf als Fullscreen-Overlay erscheinen.

Mögliche Eigenschaften:

- große Typografie
- viel negativer Raum
- subtile Bewegungen
- kleine Verzerrungen
- Hover-Interaktionen
- visuelle Verbindung zur Musik

Es soll sich nicht wie ein Standard-Mobile-Menü anfühlen.

---

# 18. Music und Discography — The Vault

## 18.1 Music — musikalischer Einstieg

`/music` führt in die musikalische Welt von The Hollow Union. Die Seite kann später aktuelle oder neueste Releases, ausgewählte Songs oder Releases und einen „Start here“-Bereich enthalten. Weitere musikalische Experience-Elemente sind möglich.

`/music` ist ausdrücklich kein vollständiges Songarchiv. Die konkrete Experience wird in der Home-/Portal- und Discography-Entwicklung ausgestaltet.

## 18.2 Albums — The Vault

`/albums` ist das vollständige Archiv der veröffentlichten Releases, darunter Alben, EPs, Singles und weitere veröffentlichte Release-Typen.

Das Archiv enthält:

- Singles
- EPs
- Alben
- weitere veröffentlichte Release-Typen

Jedes Release besitzt eine eigene Detailseite mit seiner Tracklist. Songs werden innerhalb eines Releases ausgewählt; ein einzelner Song kann später zusätzlich eine eigene Detailansicht erhalten.

Die Release-Übersicht soll später sinnvoll durchsuch- oder filterbar sein. Eine Suche kann auch Songs auffindbar machen, ohne ein separates Songarchiv aufzubauen.

Releases sollen visuell prominent dargestellt werden.

Artwork ist ein zentraler Bestandteil.

Artwork und Fotos müssen aus tatsächlichem, freigegebenem Material stammen. Beschnitt und Kontrast sind für den jeweiligen Einsatz zu prüfen; Alt-Texte beschreiben den relevanten Bildinhalt. Text wird nicht ohne ausreichende Kontrastfläche über Bildmaterial gelegt. Leere Zustände verwenden keine erfundenen Cover, Fotos oder Release-Inhalte.

Die Discography darf mit:

- Überlappungen
- ungewöhnlichen Grids
- kontrollierter Verzerrung
- Release-spezifischen Farben

arbeiten.

Die Funktionalität muss trotzdem klar bleiben.

---

# 19. Release Detail

Eine Release-Seite enthält beispielsweise:

- Cover
- Titel
- Release Date
- Release Type
- Beschreibung
- Tracklist
- Streaming Links
- Credits
- optionale Zusatzinformationen

Die Tracklist besitzt eine definierte Reihenfolge.

Diese Reihenfolge wird in der Datenbank gespeichert.

---

# 20. Song Detail

Eine Song-Detailansicht ist einem Release zugeordnet und kann aus dessen Tracklist erreichbar sein. Sie ist kein separates vollständiges Songarchiv.

Eine Song-Seite kann enthalten:

- Artwork
- Titel
- Release
- Release Date
- BPM
- Key
- Genre / Era
- Vocal Atmosphere
- Streaming Links
- Credits
- Lyrics
- zusätzliche Notes

Nicht jede Information muss öffentlich sichtbar sein.

Öffentliche und interne Informationen müssen klar getrennt werden.

---

# 21. Vibe Scale

Songs können eine kleine visuelle Skala besitzen.

Beispielsweise:

```text
DISTORTION
████████░░

EMPTINESS
██████░░░░

NOISE
█████████░
```

Diese Werte sind keine wissenschaftlichen Messwerte.

Sie dienen ausschließlich als künstlerische / visuelle Beschreibung eines Songs.

Die Bezeichnungen und Skalen können später angepasst werden.

---

# 22. Immersive Lyrics Mode

Lyrics dürfen eine eigene immersive Darstellung besitzen.

Ziel:

Nicht einfach:

```text
Songtitel

Strophe
...
```

sondern eine Darstellung, die sich eher wie ein Teil des Songs anfühlt.

Mögliche Elemente:

- große Typografie
- dunkler Raum
- dezente Bewegung
- synchronisierte Animation
- einzelne Textzeilen
- kontrollierte Verzerrung
- optionale Audio-Verbindung

Die Lyrics müssen trotzdem zugänglich und lesbar bleiben.

Accessibility hat Vorrang vor dem Effekt.

---

# 23. Journal — Transmission Logs

Das Journal ist kein klassischer Blog.

Es darf als **"Transmission Logs"** bezeichnet werden.

Es kann enthalten:

- Gedanken
- Entstehungsprozesse
- kleine Updates
- Einblicke in Songs
- Veröffentlichungsinformationen
- persönliche Beobachtungen
- kurze Texte

Der Ton darf persönlicher sein als die restliche Website.

Journal Entries besitzen mindestens:

- Titel
- Slug
- Datum
- Inhalt
- Status
- optionales Cover
- optionales Excerpt

---

# 24. About

Die About-Seite soll nicht einfach einen Standard-Künstlertext enthalten.

Sie soll die Idee hinter The Hollow Union erklären, ohne sie totzuerklären.

Mögliche Inhalte:

- Bedeutung von The Hollow Union
- musikalische Philosophie
- Entstehung des Projekts
- Timeline
- künstlerische Entwicklung

Die Seite darf editorial gestaltet sein.

---

# 25. Contact

Die Kontaktseite soll einfach und direkt sein.

Mögliche Kategorien:

- General
- Music
- Collaboration
- Press
- Other

Kontaktanfragen werden in der Datenbank gespeichert und können im Studio verwaltet werden.

---

# 26. Newsletter

Ein Newsletter kann Teil der Website werden.

Newsletter-Anmeldungen werden gespeichert.

Wichtig:

Das bloße Speichern eines Announcement-Eintrags darf niemals automatisch eine E-Mail an alle Abonnenten versenden.

Stattdessen soll der Versand einen bewussten Prozess besitzen:

```text
Draft
→ Preview
→ Confirm
→ Send / Schedule
```

Damit wird verhindert, dass ein versehentlich gespeicherter Inhalt sofort versendet wird.

---

# 27. Studio

Das Studio ist der private Verwaltungsbereich von The Hollow Union.

Route:

```text
/studio
```

Mögliche Bereiche:

```text
/studio
/studio/songs
/studio/albums
/studio/journal
/studio/announcements
/studio/media
/studio/messages
/studio/settings
```

Das Studio muss kein vollständiges Enterprise-CMS sein.

Es soll genau die Funktionen bereitstellen, die für THU sinnvoll sind.

---

# 28. Studio Dashboard

Das Dashboard kann beispielsweise zeigen:

- aktuelle Veröffentlichungen
- bevorstehende Releases
- Drafts
- geplante Veröffentlichungen
- neue Kontaktanfragen
- aktuelle Journal Entries
- Systemstatus

Es soll schnell erfassbar sein.

---

# 29. Content Management

Im Studio können öffentliche Inhalte erstellt und bearbeitet werden.

Beispielsweise:

### Songs

- Titel
- Slug
- Status
- Release
- BPM
- Key
- Lyrics
- Beschreibung
- Artwork
- Streaming Links
- Credits
- Vibe-Werte

### Releases

- Titel
- Typ
- Artwork
- Release Date
- Tracklist
- Beschreibung
- Links

### Journal

- Titel
- Slug
- Content
- Excerpt
- Cover
- Veröffentlichungsdatum
- Status

### Announcements

- Titel
- Content
- Veröffentlichungsdatum
- optional Newsletter
- Status

---

# 30. Publishing System

Content besitzt einen eindeutigen Veröffentlichungsstatus.

Beispielsweise:

```text
DRAFT
SCHEDULED
PUBLISHED
ARCHIVED
```

Veröffentlichungen können für einen exakten Zeitpunkt geplant werden.

Zeitzone:

```text
Europe/Berlin
```

Die Website darf geplante Inhalte erst anzeigen, wenn deren Veröffentlichungszeitpunkt erreicht wurde.

---

# 31. Studio Security

Die Sicherheit darf niemals darauf basieren, dass die Studio-URL schwer zu erraten ist.

Kein:

```text
/studio-admin-secret-xyz
```

als Sicherheitsmechanismus.

Stattdessen:

- echte Authentifizierung
- serverseitige Autorisierung
- geschützte Daten
- geschützte API-/Server-Actions
- keine privaten Daten im Client

Nicht authentifizierte Benutzer dürfen keine privaten Studio-Daten abrufen.

---

# 32. Creative Privacy

Nicht alles, was intern existiert, gehört auf die Website.

Insbesondere:

- unfertige Songs
- private Notizen
- interne Gedanken
- unveröffentlichte Lyrics
- Produktionsnotizen
- persönliche Informationen

dürfen niemals versehentlich über öffentliche APIs, Server Components oder Client Bundles zugänglich werden.

Das Studio muss zwischen öffentlichen und privaten Daten unterscheiden.

---

# 33. Media Manager

Das Studio kann einen Media Manager besitzen.

Er verwaltet beispielsweise:

- Cover
- Fotos
- Website-Grafiken
- Logos
- Social Assets
- Journal-Bilder

Der Media Manager ist **kein Ersatz für ein DAW-/Projektarchiv**.

Große Rohdateien wie:

- DAW-Projekte
- Multitracks
- große Sample-Libraries
- Backups

gehören nicht in das Website-CMS.

---

# 34. Feature Flags

Experimentelle Funktionen können über Feature Flags aktiviert oder deaktiviert werden.

Beispiele:

```text
lyricsMode
homePortal
countdown
newJournalLayout
experimentalTransitions
```

Damit können neue Funktionen getestet werden, ohne den gesamten Code entfernen zu müssen.

---

# 35. Countdown

Ein Countdown kann für zukünftige Veröffentlichungen verwendet werden.

Er darf unterschiedliche Modi besitzen.

Beispielsweise:

```text
Manual
Linked Release
Scheduled Release
```

Der Countdown muss nicht zwingend auf jeder Veröffentlichung vorhanden sein.

Er soll nur verwendet werden, wenn er dramaturgisch sinnvoll ist.

Technisch dürfen keine unnötig aggressiven Timer verwendet werden.

Eine visuelle Aktualisierung im Millisekundenbereich ist nicht notwendig.

---

# 36. Responsive Design

Die Website muss von Anfang an für verschiedene Bildschirmgrößen entwickelt werden.

Priorität:

- Desktop
- Tablet
- Mobile

Aber:

Mobile darf nicht einfach eine zusammengestauchte Desktop-Version sein.

Navigation, Animationen, Layout und Interaktionen müssen auf Touch-Geräten sinnvoll funktionieren.

Hover darf niemals die einzige Möglichkeit sein, eine wichtige Funktion zu erreichen.

---

# 37. Accessibility

Accessibility ist Bestandteil des Designs und kein späteres Add-on.

Die Website muss unter anderem berücksichtigen:

- semantisches HTML
- Keyboard Navigation
- sichtbare Focus States
- ausreichender Kontrast
- sinnvolle Überschriftenhierarchie
- Screenreader-Unterstützung
- `prefers-reduced-motion`
- verständliche Formulare
- alternative Texte für relevante Bilder

Starke Animationen müssen bei reduziertem Bewegungsmodus entsprechend abgeschwächt oder deaktiviert werden.

---

# 38. Performance

Performance ist wichtig.

Die Website soll:

- möglichst wenig unnötiges JavaScript laden
- Server Components nutzen, wo sinnvoll
- Bilder optimieren
- Lazy Loading verwenden, wo sinnvoll
- Animationen effizient umsetzen
- unnötige Libraries vermeiden
- große Assets nicht unnötig laden

Visuelle Komplexität darf nicht automatisch technische Ineffizienz bedeuten.

---

# 39. SEO und Sharing

Jede öffentliche Seite soll sinnvolle Metadata besitzen.

Dazu gehören unter anderem:

- Title
- Description
- Canonical URL
- Open Graph
- Social Preview
- passende strukturierte Metadaten, wenn sinnvoll

Songs, Releases und Journal Entries sollen sauber über ihre individuellen URLs teilbar sein.

---

# 40. Analytics

Analytics dürfen verwendet werden, wenn sie einen konkreten Nutzen haben.

Sie sollen:

- möglichst datensparsam
- transparent
- privacy-conscious

umgesetzt werden.

Es soll nicht jeder Klick nur deshalb getrackt werden, weil Tracking technisch möglich ist.

---

# 41. Design System

Wiederkehrende Elemente werden als Komponenten aufgebaut.

Beispielsweise:

```text
Button
Link
Artwork
ReleaseCard
TrackList
Metadata
SectionHeading
Navigation
OverlayMenu
Modal
Input
Textarea
Toast
StatusBadge
```

Komponenten sollen wiederverwendbar sein.

Aber nicht jede minimale Textstruktur muss zwanghaft eine eigene Komponente werden.

---

# 42. Code Quality

TypeScript soll möglichst streng verwendet werden.

Grundregeln:

- keine unnötigen `any`
- klare Typen
- kleine, verständliche Komponenten
- Server/Client-Grenzen bewusst setzen
- keine Secrets im Client
- keine unnötigen Abhängigkeiten
- keine duplizierte Business Logic

Code soll verständlich bleiben.

---

# 43. Animation Rules

Animationen sollen bewusst gestaltet werden.

Grundprinzip:

```text
Function first.
Atmosphere second.
Decoration third.
```

Eine Animation darf nicht existieren, nur weil sie technisch möglich ist.

Wenn eine Animation die Orientierung oder Bedienbarkeit verschlechtert, wird sie reduziert oder entfernt.

---

# 44. Entwicklungsprinzip

Das Projekt wird **inkrementell** entwickelt.

Nicht alles gleichzeitig bauen.

Empfohlene Reihenfolge:

```text
1. Projektstruktur
2. Design System
3. Global Layout
4. Navigation
5. Home
6. Music / Discography
7. Datenmodelle
8. Release Pages
9. Publishing Logic
10. Studio
11. Journal
12. Announcements
13. Contact
14. Media
15. Lyrics Mode
16. Advanced Interactions
17. Performance / Accessibility / SEO
18. Final Polish
```

Jeder Schritt soll funktionierend bleiben.

---

# 45. Umgang mit zukünftigen Features

Features, die noch nicht benötigt werden, sollen nicht voreilig vollständig implementiert werden.

Die Architektur muss zukünftige Erweiterungen ermöglichen.

Aber:

> Future-proofing darf nicht zu unnecessary complexity führen.

Ein einfaches System, das heute funktioniert, ist besser als eine riesige Architektur für hypothetische Anforderungen.

---

# 46. Entwicklungs-KI

Eine Coding-KI wie GitHub Copilot soll dieses Dokument als zentrale Produkt- und Architektur-Referenz betrachten.

Vor größeren Änderungen soll sie die relevante Spezifikation berücksichtigen.

Sie soll:

- bestehende Architektur respektieren
- bestehende Komponenten wiederverwenden
- nicht ohne Grund neue Libraries hinzufügen
- keine Features erfinden
- keine privaten Daten öffentlich machen
- keine Architektur ohne Grund neu schreiben
- Änderungen klein und nachvollziehbar halten

Wenn eine technische Entscheidung der Spezifikation widerspricht, soll zunächst geprüft werden, ob die Spezifikation oder die Implementierung angepasst werden muss.

Nicht einfach stillschweigend die Architektur ändern.

---

# 47. Verhältnis von Design und Technik

Technik soll das Design ermöglichen.

Design soll aber nicht unnötig technische Komplexität erzwingen.

Beispiel:

Ein komplexer visueller Effekt ist gerechtfertigt, wenn er einen wichtigen Moment der Website unterstützt.

Er ist nicht gerechtfertigt, wenn er lediglich beweisen soll, dass die Website technisch etwas kann.

---

# 48. Verhältnis von Musik und Website

Die Website ist eine Erweiterung von The Hollow Union.

Sie soll sich musikalisch anfühlen, ohne selbst Musik machen zu müssen.

Die Website darf mit Konzepten arbeiten wie:

- Signal
- Stille
- Rauschen
- Unterbrechung
- Wiederholung
- Distortion
- Leere
- Verbindung
- Übergang

Diese Konzepte dürfen visuell interpretiert werden.

Sie sollen aber nicht überall gleichzeitig auftauchen.

---

# 49. Signature Principle

Die Website soll einige wenige Dinge besitzen, an die man sich erinnert.

Nicht:

> "Da war überall Glitch."

Sondern eher:

> "Diese Website hatte etwas Eigenes."

Die visuelle Identität soll deshalb aus einer Kombination von:

- Typografie
- Raum
- Bewegung
- Textur
- Musik
- Artwork
- Interaktion

entstehen.

Nicht aus einem einzigen Effekt.

---

# 50. Wichtigste Regel

> **The Hollow Union's website should never feel like a template with an artist's name placed on top.**

Sie soll sich wie ein Teil desselben Projekts anfühlen wie:

- die Musik
- die Lyrics
- das Artwork
- das Journal
- die Videos
- die Social-Media-Präsenz

Alles gehört zur selben Welt.

---

# 51. Abschließende kreative Leitlinie

Die Website darf technisch ambitioniert sein.

Sie darf ungewöhnlich sein.

Sie darf dunkel sein.

Sie darf roh sein.

Sie darf manchmal laut sein.

Sie darf manchmal fast leer sein.

Sie darf den Besucher überraschen.

Aber sie soll immer einen Grund dafür haben.

**Nicht:**

> "Was können wir noch einbauen?"

Sondern:

> **"Was soll der Besucher an dieser Stelle fühlen oder verstehen?"**

Das ist die zentrale kreative Leitfrage der gesamten Website.
