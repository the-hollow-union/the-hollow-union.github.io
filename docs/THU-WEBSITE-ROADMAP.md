# The Hollow Union — Website Roadmap

**Version:** 1.0  
**Status:** Living Roadmap  
**Project:** The Hollow Union

---

# 1. Zweck dieses Dokuments

Diese Roadmap definiert die empfohlene Reihenfolge, in der die Website von The Hollow Union entwickelt wird.

Die Roadmap ist bewusst phasenbasiert.

Nicht alle geplanten Funktionen müssen sofort implementiert werden. Jede Phase soll einen funktionierenden, testbaren Zustand des Projekts herstellen.

Die zentrale Produkt- und Designreferenz bleibt:

`docs/THU-WEBSITE-SPEC.md`

Wenn Roadmap und technische Realität voneinander abweichen, soll die bestehende Implementierung nicht blind überschrieben werden. Zuerst soll geprüft werden, ob die Roadmap angepasst werden muss.

---

# 2. Grundprinzip

Das Projekt wird von innen nach außen aufgebaut:

text
Foundation
↓
Design System
↓
Public Shell
↓
Content & Database
↓
Discography
↓
Publishing
↓
Studio
↓
Journal / Contact / Media
↓
Advanced Experiences
↓
Polish

Dabei gilt:

Jede Phase soll möglichst einen funktionierenden Zustand hinterlassen.

Keine riesigen Änderungen über das gesamte Projekt hinweg, wenn sie nicht notwendig sind.

## Phase 0 — Projektgrundlage

Ziel:
Eine saubere technische Basis schaffen.

Aufgaben

- Next.js-Projekt initialisieren
- TypeScript konfigurieren
- Tailwind CSS einrichten
- grundlegende Ordnerstruktur definieren
- Git-Repository einrichten
- .gitignore prüfen
- Environment-Variablen vorbereiten
- Basis-Linting / Formatting einrichten
- Entwicklungsserver testen
- Production Build testen

Ergebnis
Die Anwendung startet sauber und kann gebaut werden.

Noch keine komplexen Website-Funktionen.

## Phase 1 — Architektur & Design System

Ziel:
Die visuellen und technischen Grundlagen schaffen, auf denen später die gesamte Website aufbaut.

Aufgaben

- [x] Globale CSS-Struktur
- [x] Farbvariablen für Hintergrund, Text, Border, Overlay, Accent und Grain
- [x] Typografie mit vorhandener Sans- und Mono-Schrift
- [x] Abstände und Content-Breite
- [x] Border-System
- [x] Grundlegender Container
- [x] Breakpoints über Tailwind-Standardsystem
- [x] Button-System
- [x] Link-System
- [x] Grundlegende UI-Komponente: Container
- [x] Grain-Layer
- [x] Dark Theme
- [x] Grundlegende Motion-Konventionen und Reduced Motion
- [x] Erste Komponente: Container

Beispielsweise:

Button
Link
Container
Section
SectionHeading
Artwork
Metadata
StatusBadge
Ergebnis

Es existiert ein kleines, konsistentes THU-Designsystem.

Noch keine vollständige Website.

## Phase 2 — Public Website Shell

Ziel:
Die grundlegende Struktur der öffentlichen Website bauen.

Aufgaben

- [x] Gemeinsames Public-Layout innerhalb der bestehenden Next.js-App
- [x] Wiederverwendbare Logo-Komponente für Header und Footer
- [x] Globale Desktop-Navigation
- [x] Mobile Navigation als tastaturbedienbares Overlay mit Reduced-Motion-Unterstützung
- [x] Footer mit Imprint, Privacy und dynamischem Copyright
- [x] Grundlegende Seitenübergänge für öffentliche Inhalte mit Reduced-Motion-Unterstützung
- [x] Responsive Layout-Grundlage
- [x] Globale Metadata
- [x] Grundlegende Accessibility-Struktur
- [x] Strukturelle Platzhalter-Routes:
  - [x] /
  - [x] /music
  - [x] /albums
  - [x] /journal
  - [x] /about
  - [x] /media
  - [x] /contact
  - [x] /imprint
  - [x] /privacy

Weitere Detailseiten kommen später.

Ergebnis

Alle Hauptbereiche sind erreichbar und besitzen eine gemeinsame visuelle Sprache.

## Phase 3 — Home / Portal

Ziel:
Die Startseite als zentralen Einstieg in die THU-Welt entwickeln.

Aufgaben
Hero / Portal
aktuelle Veröffentlichung
zentrale visuelle Interaktion
erste atmosphärische Motion
Journal-/Transmission-Bereich
responsive Verhalten

### Phase 3.1 — Home Structure + Portal

- [x] Homepage mit Portal, Current / Relevant Release, Featured Music, Latest Transmission und reduziertem Abschluss
- [x] Datenfreie, neutrale Zustände ohne erfundene Releases, Songs oder Journal-Beiträge
- [x] Direktaufruf-Intro mit einmaligem, flüchtigem Marker für interne Home-Navigation
- [x] Skip, Fokusführung, Tastaturbedienung und Reduced-Motion-Unterstützung
- [x] Responsive Prüfung, Lint, TypeScript, Format und Production Build

Ergebnis

Phase 3.1 ist abgeschlossen. Phase 3 bleibt für mögliche spätere Portal-Arbeit offen.

### Phase 3.2 — THU Visual Language

Ziel:
Eine gemeinsame, wiedererkennbare visuelle Sprache für die öffentlichen Bereiche definieren und in der bestehenden Designbasis konsolidieren.

Aufgaben

- [x] Rollen für dunkle Grundflächen, sekundäre Flächen, Linien, Textstufen, Metadaten und Akzente festlegen
- [x] Bestehende Farb-Tokens verwenden; THU-Violett bleibt Markenakzent, zugängliche helle Variante dient kleinen Interaktions- und Fokustexten
- [x] Geist Sans als primäre Inhalts- und Überschriftenschrift, Geist Mono gezielt für Metadaten einsetzen
- [x] Route-Rollen für Home, Music, The Vault, Journal, About, Media, Contact und Rechtsseiten abstimmen
- [x] Logo-Einsatz und The-Vault-Benennung konsistent halten
- [x] Regeln für echte Artworks, Beschnitt, Kontrast und Alt-Texte festhalten
- [x] Intro aus Phase 3.1 und bestehende Motion-Dramaturgie unverändert erhalten
- [x] Format-Check, Lint, TypeScript, Production Build und gezielte Desktop-/Mobile-Browserprüfung

Ergebnis

Phase 3.2 ist abgeschlossen. Die öffentliche Website besitzt eine konsistente visuelle Grundlage, ohne zusätzliche Release-Themes oder neue Motion-Systeme.

### Phase 3.3 — Signature Motion

Ziel:
Wenige, bewusst gewählte zusätzliche Signature-Interaktionen ergänzen.

Abgrenzung

Keine permanenten Glitches oder Effekte ohne funktionalen beziehungsweise dramaturgischen Zweck. Das Intro aus Phase 3.1 bleibt bestehen.

### Phase 3.4 — Responsive, Accessibility & Polish

Ziel:
Die fertigen öffentlichen Bereiche systematisch über Viewports und Bedienarten hinweg prüfen und verfeinern.

Prüfen
Desktop, Tablet und Mobile
Keyboard und Touch
Kontrast und Fokus
Screenreader und semantische Hierarchie
Reduced Motion
Textumbruch und Überlauf
Performance und visuelle Konsistenz

Grundlegende Accessibility bleibt bereits in allen früheren Phasen verpflichtend.

Wichtig

In dieser Phase noch nicht sämtliche spektakulären Effekte implementieren.

Zuerst muss die Startseite als Layout und Erlebnis funktionieren.

Danach werden gezielt Signature-Interaktionen ergänzt.

Ergebnis

Die Startseite fühlt sich eindeutig nach The Hollow Union an.

## Phase 4 — Datenbank & Content Model

Ziel:
Die technische Grundlage für dynamische Inhalte schaffen.

Aufgaben
PostgreSQL / Supabase einrichten
Prisma einrichten
Datenbankschema entwickeln
Migrationen erstellen
zentrale Typen definieren
Server-seitige Datenzugriffe entwickeln
Zentrale Modelle

Mindestens:

Song
Release
ReleaseTrack
JournalEntry
Announcement
MediaAsset
ContactMessage
NewsletterSubscriber
User

Die endgültigen Modelle sollen anhand der tatsächlichen Anforderungen entwickelt werden.

Nicht jedes denkbare Feld muss von Anfang an existieren.

Ergebnis

Die Website kann Content aus einer echten Datenquelle beziehen.

## Phase 5 — Discography / The Vault

Ziel:
Die Musik zum zentralen dynamischen Content-System machen.

Aufgaben

- `/music` als musikalische Experience und Einstieg, nicht als Songarchiv
- `/albums` als vollständiges Archiv aller veröffentlichten Release-Typen („The Vault“)
- `/albums/[release]` als Release-Detailseite mit Tracklist
- Songs sind einem Release zugeordnet; eine Song-Detailansicht kann später aus einer Tracklist erreichbar sein
- Eine spätere Suche/Filterung kann Releases und Songs auffindbar machen, ohne ein separates Songarchiv
- Release Cards
- Artwork
- Tracklists
- Release Metadata
- Streaming Links
- Release-spezifische Farben
- Song Metadata
- Responsive Discography Layout
  Ergebnis

Songs und Releases können über das Studio bzw. die Datenbank verwaltet und öffentlich dargestellt werden.

## Phase 6 — Publishing System

Ziel:
Veröffentlichungen zeitgesteuert und zuverlässig verwalten.

Aufgaben
Draft Status
Scheduled Status
Published Status
Archived Status
publishedAt
Zeitzone Europe/Berlin
Server-seitige Prüfung des Veröffentlichungszeitpunkts
zukünftige Inhalte vorzeitig ausblenden
Wichtig

Die Veröffentlichung darf nicht nur clientseitig kontrolliert werden.

Private bzw. noch nicht veröffentlichte Inhalte dürfen niemals bereits über öffentliche Datenzugriffe verfügbar sein.

Ergebnis

Ein Release kann vorbereitet und für einen exakten Zeitpunkt geplant werden.

## Phase 7 — Studio Foundation

Ziel:
Das private Studio als echte Verwaltungsoberfläche aufbauen.

Aufgaben
Authentifizierung
Autorisierung
/studio
geschützte Layouts
Studio Navigation
Dashboard
grundlegende Form-Komponenten
Loading States
Error States
Empty States
Ergebnis

Ein sicherer privater Bereich existiert.

## Phase 8 — Studio: Songs & Releases

Ziel:
Musik vollständig über das Studio verwalten können.

Aufgaben
Songs
erstellen
bearbeiten
löschen / archivieren
Status ändern
Lyrics verwalten
Metadaten bearbeiten
Artwork zuweisen
Streaming Links verwalten
Releases
erstellen
bearbeiten
Artwork
Release Date
Beschreibung
Tracklist verwalten
Reihenfolge ändern
Publishing Status
Ergebnis

Die Discography kann ohne direkte Datenbankbearbeitung gepflegt werden.

## Phase 9 — Journal

Ziel:
Das Journal als eigenständigen Content-Bereich implementieren.

Aufgaben
/journal
Journal Detail Pages
Drafts
Publishing
Excerpts
Cover Images
Datum
Slugs
Studio CRUD
Ergebnis

Transmission Logs können vollständig über das Studio veröffentlicht werden.

## Phase 10 — Announcements

Ziel:
Ankündigungen zentral verwalten.

Aufgaben
Announcement Model
Studio CRUD
Draft / Scheduled / Published
öffentliche Darstellung
optionale Verknüpfung mit Releases
Vorbereitung für Newsletter
Newsletter

Zunächst nur Content- und Versandlogik vorbereiten.

Kein automatischer Versand beim bloßen Speichern.

## Phase 11 — Contact

Ziel:
Kontaktformular und Nachrichtenverwaltung implementieren.

Aufgaben
Kontaktformular
Kategorien
Validierung
Spam-Schutz
Speicherung
Studio Messages
gelesen / ungelesen
Archivierung
Ergebnis

Kontaktanfragen können sicher empfangen und im Studio verwaltet werden.

## Phase 12 — Media Manager

Ziel:
Öffentliche Medien zentral verwalten.

Aufgaben
Media Assets
Upload
Metadaten
Alt Text
Zuordnung zu Songs / Releases / Journal Entries
öffentliche / private Kennzeichnung
Wichtig

Der Media Manager ist kein allgemeines Dateiarchiv.

Keine DAW-Projekte oder riesigen Produktionsdateien hochladen.

## Phase 13 — Lyrics

Ziel:
Lyrics als eigener Bestandteil der Website ausbauen.

Aufgaben
/lyrics
Song-Zuordnung
Lyrics Darstellung
Suche / Filter, falls sinnvoll
Lyrics auf Song-Seiten
immersive Lyrics Mode
Reihenfolge

Zuerst:

Lesbare Lyrics

danach:

Immersive Lyrics Experience

Der immersive Modus darf erst gebaut werden, wenn die normale Darstellung vollständig funktioniert.

## Phase 14 — Advanced Visuals

Ziel:
Die charakteristischen THU-Erlebnisse ergänzen.

Mögliche Features:

Home Portal
Signal Wave
Release Transitions
Artwork Distortion
Lyrics Animation
Countdown
besondere Announcement Experiences
experimentelle Navigation
subtile Audio-Reaktionen
Wichtig

Diese Phase ist bewusst spät.

Erst muss die Website funktionieren.

Dann darf sie anfangen, verrückt zu werden.

## Phase 15 — Feature Flags & Experimente

Ziel:
Experimentelle Funktionen kontrolliert entwickeln.

Aufgaben
Feature Flag System
experimentelle Layouts
alternative Interaktionen
neue Animationen
Test einzelner Features

Beispiele:

homePortal
lyricsMode
countdown
experimentalTransitions
newJournalLayout

Features können zunächst deaktiviert bleiben.

## Phase 16 — Accessibility Pass

Ziel:
Die gesamte Website systematisch auf Accessibility prüfen.

Prüfen
Keyboard Navigation
Focus States
Screenreader
Kontrast
Form Labels
Alt Texte
semantische HTML-Struktur
prefers-reduced-motion
Touch-Bedienung
Fehlerzustände
Navigation ohne Hover
Ergebnis

Die Website bleibt auch ohne visuelle Effekte vollständig nutzbar.

## Phase 17 — Performance Pass

Ziel:
Die fertige Website technisch optimieren.

Prüfen
unnötige Client Components
Bundle Size
Bildgrößen
Lazy Loading
Fonts
Animation Performance
Datenbankabfragen
Caching
unnötige Requests
große Assets
Grundsatz

Nicht blind optimieren.

Zuerst messen, dann optimieren.

## Phase 18 — SEO & Sharing

Ziel:
Die Website sauber auffindbar und teilbar machen.

Aufgaben
Metadata für alle relevanten Seiten
Canonical URLs
Open Graph
Social Images
strukturierte Daten, wenn sinnvoll
Sitemap
Robots
saubere Slugs

Songs, Releases und Journal Entries sollen direkt teilbar sein.

## Phase 19 — Security Pass

Ziel:
Die gesamte Anwendung auf Sicherheitsprobleme prüfen.

Prüfen
Authentifizierung
Autorisierung
Server Actions
API Routes
Datenbankzugriffe
Input Validation
Uploads
Environment Variables
private Daten
Studio-Routen
öffentlich erreichbare Endpoints

Besonders wichtig:

Private Studio-Daten dürfen niemals durch öffentliche Endpoints abrufbar sein.

## Phase 20 — Final Polish

Ziel:
Die Website als zusammenhängendes Produkt betrachten.

Prüfen
visuelle Konsistenz
Typografie
Abstände
Animationen
Seitenübergänge
Mobile Layouts
Desktop Layouts
leere Zustände
Fehlerzustände
Loading States
Texte
Links
Navigation
Artwork
Performance

Hier geht es nicht mehr darum, möglichst viele Features einzubauen.

Es geht darum, die vorhandenen Features sauber miteinander zu verbinden.

## Phase 21 — Launch Preparation

Ziel:
Die Website produktionsbereit machen.

Aufgaben
Production Build
Environment Variables
Datenbank Migration
Domain
SSL
Sitemap
Robots
Metadata
Open Graph
Kontaktformular testen
Studio Login testen
Publishing testen
Mobile Test
Desktop Test
Accessibility Test
Performance Test
Error Monitoring
Ergebnis

Die Website ist bereit für den ersten öffentlichen Launch.

## 25. Nach dem Launch

Nach dem Launch wird nicht sofort alles umgebaut.

Stattdessen:

Observe
→ Identify
→ Improve
→ Test
→ Release

Neue Features werden anhand tatsächlicher Bedürfnisse entwickelt.

Mögliche spätere Erweiterungen:

Newsletter-Versand
zusätzliche Release-Experiences
Audio-Player
erweiterte Lyrics Experience
weitere Journal-Funktionen
neue Studio-Tools
Statistiken
experimentelle visuelle Features

Diese sind nicht Bestandteil des initialen Launch-Scope, solange sie nicht ausdrücklich benötigt werden.

## 26. Prioritäten

Wenn mehrere Aufgaben gleichzeitig möglich wären, gilt folgende Priorität:

1. Funktionalität
   Die Website muss funktionieren.

2. Datenintegrität
   Content muss korrekt und sicher gespeichert werden.

3. Sicherheit
   Private Daten müssen geschützt sein.

4. Accessibility
   Die Website muss benutzbar bleiben.

5. Performance
   Die Website muss schnell und effizient sein.

6. Design
   Die Website muss wie The Hollow Union aussehen.

7. Advanced Effects
   Erst danach kommen zusätzliche visuelle Experimente.

## 27. Was nicht vorgezogen werden soll

Folgende Dinge sollen nicht die grundlegende Entwicklung blockieren:

perfekte Animationen
komplexe Glitch-Effekte
ausgefeilte Countdown-Systeme
experimentelle Shader
umfangreiche Analytics
zukünftige Studio-Funktionen
hypothetische Integrationen
nicht benötigte Abstraktionen

Erst die Basis.

Dann die Identität.

Dann die Magie.

## 28. Definition of Done

Eine Phase gilt nicht als abgeschlossen, nur weil der Code funktioniert.

Vor Abschluss einer Phase soll geprüft werden:

[ ] Funktioniert technisch?
[ ] Funktioniert auf Mobile?
[ ] Funktioniert auf Desktop?
[ ] Sind Fehlerzustände berücksichtigt?
[ ] Ist die Accessibility ausreichend?
[ ] Ist die Lösung performant genug?
[ ] Passt sie zur THU-Spezifikation?
[ ] Wurde unnötige Komplexität vermieden?
[ ] Wurde bestehender Code sinnvoll wiederverwendet?

Nicht jede Frage muss bei jeder kleinen Änderung vollständig neu geprüft werden.

Bei abgeschlossenen größeren Phasen jedoch schon.

## 29. Aktueller Entwicklungsstatus

Der aktuelle Status wird hier gepflegt.

Phase 0 — Projektgrundlage ☐
Phase 1 — Design System ☑
Phase 2 — Public Shell ☑
Phase 3 — Home / Portal ☐
Phase 3.1 — Home Structure + Portal ☑
Phase 3.2 — THU Visual Language ☑
Phase 3.3 — Signature Motion ☐
Phase 3.4 — Responsive / A11y / Polish ☐
Phase 4 — Datenbank ☐
Phase 5 — Discography ☐
Phase 6 — Publishing ☐
Phase 7 — Studio Foundation ☐
Phase 8 — Studio Content ☐
Phase 9 — Journal ☐
Phase 10 — Announcements ☐
Phase 11 — Contact ☐
Phase 12 — Media ☐
Phase 13 — Lyrics ☐
Phase 14 — Advanced Visuals ☐
Phase 15 — Feature Flags ☐
Phase 16 — Accessibility ☐
Phase 17 — Performance ☐
Phase 18 — SEO / Sharing ☐
Phase 19 — Security ☐
Phase 20 — Final Polish ☐
Phase 21 — Launch ☐

## 30. Wichtigste Entwicklungsregel

Do not build the whole website at once.

Jede Phase soll einen klaren Zweck haben.

Die Website soll Schritt für Schritt wachsen:

funktional
↓
konsistent
↓
dynamisch
↓
persönlich
↓
immersiv
↓
fertig

Das Ziel ist nicht, möglichst schnell möglichst viel Code zu produzieren.

Das Ziel ist eine Website, die sich am Ende so anfühlt, als hätte sie schon immer zu The Hollow Union gehört.
