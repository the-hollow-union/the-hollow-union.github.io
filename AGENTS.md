# The Hollow Union — Development Instructions

## 1. Projekt

Dieses Repository enthält die Website und das private Studio des Musikprojekts **The Hollow Union (THU)**.

The Hollow Union ist ein eigenständiges Musikprojekt. Die Website soll nicht wie ein generisches Template, ein Standard-CMS oder eine gewöhnliche Musiker-Website wirken.

Die technische Umsetzung soll die künstlerische Identität unterstützen, ohne unnötige technische Komplexität zu erzeugen.

---

# 2. Verbindliche Projektdokumentation

Vor größeren Änderungen sind diese Dokumente zu berücksichtigen:

docs/THU-WEBSITE-SPEC.md
docs/THU-WEBSITE-ROADMAP.md

### THU-WEBSITE-SPEC.md
Definiert:

Produktvision
Design
Architektur
Funktionen
Content-System
technische Grundprinzipien
visuelle Identität

### THU-WEBSITE-ROADMAP.md
Definiert:

Entwicklungsphasen
Reihenfolge der Umsetzung
Prioritäten
Definition of Done
aktuellen Projektfortschritt

Diese Dokumente sind die zentrale Referenz für die Entwicklung.


## 3. Grundregel

Do not build the whole website at once.

Arbeite schrittweise.

Wenn eine Aufgabe nur einen Teil einer Phase betrifft, implementiere nur diesen Teil.

Baue nicht ungefragt zukünftige Features, nur weil die Architektur sie bereits ermöglichen könnte.


## 4. Vor jeder größeren Änderung

Bevor größere Änderungen vorgenommen werden:

relevante Dateien im Projekt prüfen
bestehende Architektur verstehen
relevante Abschnitte der Spec berücksichtigen
aktuelle Roadmap-Phase berücksichtigen
vorhandene Komponenten und Utilities wiederverwenden
prüfen, ob die Änderung mit der bestehenden Architektur kompatibel ist

Nicht einfach neue Dateien oder Libraries erstellen, wenn bereits eine passende Lösung existiert.


## 5. Änderungen klein halten

Bevorzuge:

kleine Änderung
→ testen
→ prüfen
→ nächste Änderung

statt:

gesamte Anwendung umstrukturieren
→ hunderte Dateien ändern
→ hoffen, dass alles funktioniert

Wenn eine Aufgabe mehrere unabhängige Schritte besitzt, sollen diese möglichst nachvollziehbar getrennt bleiben.


## 6. Bestehenden Code respektieren

Bestehender funktionierender Code soll nicht ohne Grund neu geschrieben werden.

Vor einem Refactoring muss klar sein:

welches Problem dadurch gelöst wird
warum die bestehende Lösung nicht ausreicht
welche Auswirkungen das Refactoring hat

Kein "Rewrite", nur weil eine andere Architektur theoretisch schöner wäre.


## 7. Architektur

Die Anwendung besteht aus einer gemeinsamen Next.js-App.

Public Website und Studio gehören zum selben Projekt.

Die Architektur soll grundsätzlich folgende Trennung beibehalten:

Public Website
        │
        ├── gemeinsame Komponenten
        ├── gemeinsame Typen
        ├── gemeinsame Datenmodelle
        │
        └── Private Studio

Keine zweite unabhängige Website erstellen.

Keine parallele Architektur aufbauen, wenn die bestehende Architektur die Anforderung bereits erfüllen kann.


## 8. Technologieentscheidungen

Verwende die im Projekt bereits etablierten Technologien.

Grundsätzlich vorgesehen:

Next.js
React
TypeScript
Tailwind CSS
Motion
PostgreSQL
Supabase
Prisma

Neue Libraries dürfen nur hinzugefügt werden, wenn sie einen konkreten Vorteil bieten.

Vor dem Hinzufügen einer neuen Dependency prüfen:

Wird sie wirklich benötigt?
Kann die Funktion mit bestehenden Mitteln umgesetzt werden?
Erhöht sie langfristig Wartungsaufwand?
Passt sie zur bestehenden Architektur?

Keine Dependency nur für eine sehr kleine Funktion hinzufügen, wenn diese problemlos selbst umgesetzt werden kann.


## 9. TypeScript

TypeScript soll konsequent verwendet werden.

Vermeide unnötiges:

any

Bevorzuge:

klare Interfaces
Type Aliases
sichere Rückgabewerte
typisierte Props
typisierte Datenbankzugriffe

Typfehler sollen nicht einfach durch any oder ähnliche Workarounds versteckt werden.


## 10. React / Next.js

Server Components sollen verwendet werden, wenn keine Client-Interaktion notwendig ist.

"use client" nur verwenden, wenn tatsächlich Client-Funktionalität benötigt wird.

Beispiele:

Client Component sinnvoll bei:

Interaktionen
Animationen
Browser APIs
lokalen UI States
Audio-/Visualisierungslogik

Server Component bevorzugen bei:

statischem Content
Datenbankabfragen
Metadata
serverseitigem Rendering
öffentlichen Content-Seiten ohne Client-State

Client JavaScript soll nicht unnötig vergrößert werden.


## 11. Datenbank

Die Datenbank ist die zentrale Quelle für öffentlich verwalteten Website-Content.

Keine wichtigen Content-Daten hart in mehreren Komponenten duplizieren.

Beispiel:

Nicht:

<h1>Somewhere Between</h1>

an fünf verschiedenen Stellen manuell pflegen, wenn der Titel aus dem Content-System stammt.

Stattdessen soll die entsprechende Datenquelle verwendet werden.


## 12. weggefallen


## 13. Private Daten

Private Daten müssen serverseitig geschützt werden.

Insbesondere:

Studio-Daten
interne Notizen
unveröffentlichte Songs
unveröffentlichte Lyrics
Kontaktanfragen
Newsletter-Daten
Authentifizierungsdaten
interne Media Assets

dürfen nicht versehentlich in öffentliche Responses oder Client Bundles gelangen.


## 14. Studio Security

Die Sicherheit des Studios darf niemals auf einer geheimen oder schwer erratbaren URL basieren.

Nicht:

/studio-super-secret-123

als Sicherheitsmechanismus verwenden.

Stattdessen:

Authentifizierung
serverseitige Autorisierung
geschützte Datenzugriffe
sichere Server Actions / APIs

Eine Route allein ist keine Zugriffskontrolle.


## 15. Secrets

Secrets dürfen niemals in den Quellcode geschrieben werden.

Keine:

API keys
passwords
tokens
database credentials

in:

React Components
Git
öffentlichen Config-Dateien
Client Code

verwenden.

Environment Variables nutzen.

Wenn eine Environment Variable clientseitig benötigt wird, muss geprüft werden, ob sie tatsächlich öffentlich sein darf.


## 16. Content Publishing

Content besitzt definierte Veröffentlichungszustände.

Grundsätzlich:

DRAFT
SCHEDULED
PUBLISHED
ARCHIVED

Unveröffentlichte Inhalte dürfen nicht auf der öffentlichen Website erscheinen.

Die Veröffentlichungslogik muss serverseitig zuverlässig funktionieren.

Zeitzone:

Europe/Berlin

Zeitabhängige Logik darf nicht ausschließlich vom Browser abhängen.


## 17. Design

Die Website soll der visuellen Sprache aus der Spec folgen.

Grundrichtung:

dark
raw
atmospheric
minimal
precise
occasionally intense

Vermeide:

generische SaaS-Layouts
Standard-Dashboard-Ästhetik auf der Public Site
unnötiges Cyberpunk
übermäßigen Glitch
visuelle Effekte ohne Funktion
zufällige Farbverläufe
überladene Interfaces

Die Website darf technisch beeindruckend sein.

Sie soll aber nie wie eine Demonstration technischer Fähigkeiten wirken.


## 18. THU-Ästhetik

Die zentralen visuellen Ideen sind unter anderem:

Stille
Signal
Rauschen
Distortion
Leere
Verbindung
Übergang
Dunkelheit
Licht
analoges Material
digitale Oberfläche

Diese Elemente müssen nicht überall gleichzeitig verwendet werden.

Wenige starke Ideen sind besser als eine Ansammlung von Effekten.


## 19. Animation

Animationen sollen eine klare Funktion besitzen.

Bevor eine Animation implementiert wird, sollte klar sein, ob sie:

Orientierung verbessert
Feedback gibt
Atmosphäre erzeugt
einen wichtigen Moment hervorhebt
einen Übergang unterstützt

Animation nur zur Dekoration soll sparsam eingesetzt werden.


## 20. Motion Hierarchy

Bevorzuge folgende Hierarchie:

Ambient

Sehr subtil:

Grain
kleine Hintergrundbewegungen
minimale Signalbewegungen
Interactive

Bei Interaktionen:

Hover
Focus
Navigation
Artwork
Buttons
kleine Verzerrungen
Signature

Seltene starke Momente:

Home Portal
Release Transitions
Lyrics Mode
besondere Ankündigungen

Nicht jede Komponente soll ein Signature Effect besitzen.


## 21. Reduced Motion

Animationen müssen prefers-reduced-motion berücksichtigen.

Bei reduziertem Bewegungsmodus:

unnötige Bewegungen deaktivieren oder reduzieren
keine wichtigen Informationen ausschließlich durch Animation vermitteln
Inhalte weiterhin vollständig zugänglich halten


## 22. Responsive Design

Die Website muss auf:

Desktop
Tablet
Mobile

funktionieren.

Mobile darf nicht einfach nur eine verkleinerte Desktop-Version sein.

Touch-Geräte müssen sinnvoll berücksichtigt werden.

Hover darf niemals die einzige Möglichkeit sein, wichtige Funktionen zu bedienen.


## 23. Accessibility

Accessibility ist Bestandteil der Implementierung.

Achte auf:

semantisches HTML
korrekte Überschriften
Labels
Focus States
Keyboard Navigation
ausreichenden Kontrast
Alt Texte
verständliche Fehlermeldungen
Screenreader-Unterstützung
Reduced Motion

Keine visuelle Entscheidung darf die grundlegende Bedienbarkeit zerstören.


## 24. Performance

Performance ist bei jeder größeren UI-Entscheidung mitzudenken.

Bevorzuge:

Server Components
optimierte Bilder
Lazy Loading
kleine Client Bundles
effiziente Animationen
sinnvolle Caches
wenige unnötige Requests

Vermeide:

unnötige Client Components
riesige Libraries für Kleinigkeiten
dauerhaft laufende teure Animationen
unnötige Datenbankabfragen
große Assets ohne Grund

Nicht vorzeitig optimieren.

Zuerst funktionierende Implementierung, anschließend gezielte Optimierung.


## 25. Komponenten

Wiederkehrende UI-Elemente sollen als Komponenten umgesetzt werden.

Beispiele:

Button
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
StatusBadge

Aber:

Nicht jede einzelne HTML-Struktur benötigt eine eigene Komponente.

Komponenten sollen echte Wiederverwendung oder klare Abstraktion bieten.


## 26. Tailwind / Styling

Bestehende Design Tokens und Utility-Strukturen wiederverwenden.

Nicht für jedes Element neue individuelle Werte erfinden.

Wenn ein bestimmter Wert häufig verwendet wird, prüfen, ob er Teil des Design Systems werden sollte.

Hardcoded Werte sind nicht grundsätzlich verboten.

Sie sollen aber bewusst eingesetzt werden.


## 27. Datenzugriff

Datenbankzugriffe sollen möglichst an einer klaren Stelle der Architektur stattfinden.

Keine unnötigen direkten Datenbankzugriffe aus UI-Komponenten.

Keine sensiblen Queries in Client Components.

Öffentliche Queries müssen nur Daten zurückgeben, die tatsächlich öffentlich sein dürfen.


## 28. Fehlerzustände

Jede größere Funktion soll sinnvolle Zustände berücksichtigen:

Loading
Success
Empty
Error

Beispielsweise darf eine leere Discography nicht einfach wie ein kaputter Server aussehen.

Das Studio soll ebenfalls klare Empty States besitzen.


## 29. Formulare

Formulare müssen:

validiert werden
verständliche Fehlermeldungen anzeigen
Loading States besitzen
Erfolg / Fehler eindeutig kommunizieren

Nutzer sollen nicht rätseln müssen, ob eine Aktion funktioniert hat.


## 30. SEO

Öffentliche Seiten sollen sinnvolle Metadata besitzen.

Bei neuen öffentlichen Routes prüfen:

Title
Description
Canonical
Open Graph
Social Preview

Keine neue öffentliche Seite ohne passende Metadata-Struktur erstellen.


## 31. Dateien und Assets

Dateien sollen sinnvoll organisiert werden.

Keine zufällige Ablage von Assets im Repository.

Große oder dynamische Medien sollen über das vorgesehene Storage-System verwaltet werden.

DAW-Projekte und Produktionsarchive gehören nicht in das Website-Repository.


## 32. Keine erfundenen Anforderungen

Wenn eine Aufgabe nicht eindeutig aus:

der aktuellen Unterhaltung
der Spec
der Roadmap
dem bestehenden Code

hervorgeht, soll nicht einfach eine umfangreiche neue Funktion erfunden werden.

Bei kleinen, ungefährlichen UI-Entscheidungen darf sinnvoll entschieden werden.

Bei Architektur-, Sicherheits- oder Datenmodellentscheidungen soll bei echter Unklarheit zuerst nachgefragt werden.


## 33. Widersprüche

Wenn zwei Anforderungen miteinander kollidieren:

konkrete aktuelle Anforderung prüfen
Spec prüfen
Roadmap prüfen
bestehende Architektur prüfen

Nicht stillschweigend eine wichtige Design- oder Architekturentscheidung treffen.

Bei einem echten Konflikt die Entscheidung transparent machen.


## 34. Keine unnötigen Refactorings

Wenn eine Aufgabe beispielsweise lautet:

"Füge den Release-Button hinzu."

dann soll nicht gleichzeitig:

die gesamte Navigation umgebaut
das Datenmodell neu geschrieben
das Styling-System ersetzt
die Ordnerstruktur verändert

werden.

Nur notwendige Änderungen vornehmen.


## 35. Keine unnötigen Dependencies

Vor:

npm install ...

prüfen, ob die Funktion bereits mit vorhandenen Mitteln umgesetzt werden kann.

Eine Dependency soll einen nachvollziehbaren Nutzen haben.

Keine Library hinzufügen, nur weil sie eine bequeme Abkürzung für wenige Zeilen Code bietet.


## 36. Keine Dummy-Architektur

Keine großen Platzhalter-Systeme für Features bauen, die erst Monate später benötigt werden.

Beispielsweise kein vollständiges Newsletter-System, wenn aktuell nur eine Announcement-Seite benötigt wird.

Architektur soll erweiterbar sein, aber nicht hypothetische Zukunft vorwegnehmen.


## 37. Testen

Nach relevanten Änderungen:

TypeScript prüfen
Linter prüfen
Build prüfen
relevante Funktion testen
responsive Verhalten prüfen

Bei UI-Änderungen nach Möglichkeit mindestens:

Desktop
Mobile
Keyboard
Reduced Motion

berücksichtigen.


## 38. Vor Abschluss einer Aufgabe

Vor dem Abschluss prüfen:

[ ] Aufgabe vollständig umgesetzt
[ ] Keine unnötigen Dateien erstellt
[ ] Keine unnötigen Dependencies hinzugefügt
[ ] TypeScript sauber
[ ] Keine offensichtlichen Fehler
[ ] Bestehende Architektur respektiert
[ ] Public / Private Trennung eingehalten
[ ] Responsive Verhalten berücksichtigt
[ ] Accessibility berücksichtigt
[ ] Spec eingehalten
[ ] Roadmap eingehalten


## 39. Umgang mit der Roadmap

Die Roadmap beschreibt die empfohlene Reihenfolge.

Wenn aktuell beispielsweise:

Phase 3 — Home / Portal

bearbeitet wird, sollen nicht ungefragt bereits vollständige Systeme für:

Phase 14 — Advanced Visuals

oder

Phase 21 — Launch

implementiert werden.

Ausnahmen sind erlaubt, wenn eine spätere Funktion technisch notwendig ist, um die aktuelle Phase sinnvoll umzusetzen.

In diesem Fall die Abhängigkeit kurz erklären.


## 40. Umgang mit der Spec

Die Spec ist verbindlich für die Produktvision.

Sie ist aber kein Grund, schlechte technische Entscheidungen blind zu verteidigen.

Wenn sich während der Entwicklung herausstellt, dass eine Vorgabe:

technisch problematisch
unnötig komplex
veraltet
widersprüchlich

ist, soll dies erkannt und angesprochen werden.

Nicht einfach ignorieren.


## 41. Priorität bei Entscheidungen

Wenn mehrere Lösungen möglich sind, gilt grundsätzlich:

1. Sicherheit
2. Funktionalität
3. Datenintegrität
4. Accessibility
5. Performance
6. Wartbarkeit
7. THU Design / Experience
8. technische Eleganz

Eine schöne Animation rechtfertigt beispielsweise keine unsichere Datenarchitektur.


## 42. Kommunikation bei Änderungen

Wenn eine Änderung größer ist als erwartet, soll kurz erklärt werden:

was geändert wurde
warum es geändert wurde
welche Dateien betroffen sind
ob weitere Schritte notwendig sind

Keine langen technischen Erklärungen für triviale Änderungen.


## 43. Entwicklungsstil

Der Code soll:

verständlich
wartbar
konsistent
pragmatisch

sein.

Nicht jede Lösung muss maximal abstrakt oder "enterprise-ready" sein.

Für ein Solo-Musikprojekt ist eine einfache, robuste Lösung häufig besser als ein überengineertes System.


## 44. Zentrale Regel

Build what The Hollow Union needs — not what a generic CMS could theoretically do.

Das Projekt soll die tatsächlichen Anforderungen von The Hollow Union lösen.

Nicht die Anforderungen eines hypothetischen großen Unternehmens.


## 45. Kreative Leitfrage

Bei visuellen und interaktiven Entscheidungen:

Was soll der Besucher an dieser Stelle fühlen oder verstehen?

Wenn ein Effekt diese Frage nicht sinnvoll beantwortet, ist er wahrscheinlich nicht notwendig.


## 46. Letzte Regel

Die Website soll sich nicht so anfühlen, als hätte eine KI ein generisches Musiker-Template gebaut.

Sie soll sich so anfühlen, als hätte jemand bewusst eine digitale Welt für The Hollow Union geschaffen.

Technische Qualität ist wichtig.

Aber die Technik ist das Werkzeug.

The Hollow Union ist das Produkt.

Wichtig ist außerdem: gehe möglichst sparsam mit Credits um. Das heißt, verschwende nicht einfach wertvolle Copilot-Credits.