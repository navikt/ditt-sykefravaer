# Tilgjengelighetsstatus for Ditt sykefravær

Dokumentet gjelder rapporten «Ditt sykefravær». Sykmeldingsflyten rapporteres separat i `tilgjengelighetsstatus-sykmelding.md`.

Nav bruker WCAG 2.1 A og AA. Status fra fjoråret er lest fra `uurapport ditt sykefravaer.pdf`. Status etter gjennomgangen bygger på kontroll av relevant kode. En planlagt fiks regnes ikke som ferdig før den er verifisert.

## Status som må endres i årets rapport

Fjorårets PDF har ingen kriterier som må flyttes fra `Oppfylt` til `Ikke oppfylt` eller omvendt etter 2026-gjennomgangen. Kriteriet under må fortsatt stå som ikke oppfylt.

| Prioritet | Kriterium | Status i fjorårets rapport | Status etter gjennomgangen | Status etter planlagt fiks |
|---|---|---|---|---|
| 1 | **1.1.1 Ikke-tekstlig innhold.** Arbeidsgiverikonet leses opp som «Employer». Ikonet gir ingen informasjon utover overskriften og bør skjules for hjelpemidler. | Ikke oppfylt | **Ikke oppfylt.** `Buildings2Icon` har fortsatt `title="Employer"` i `Arbeidssituasjon.tsx`. | Oppfylt etter at ikonet er dekorativt, for eksempel med `aria-hidden`, og dette er retestet med skjermleser. |

## Status fra fjorårets rapport

- 1.1.1 er det eneste kriteriet markert **Ikke oppfylt**.
- Øvrige aktuelle kriterier var markert **Oppfylt**.
- Kriterier som ikke gjelder løsningen var markert **Ikke aktuelt**.

## Begrensninger

Statusene bygger på fjorårets PDF og statisk kodegjennomgang. Tastaturnavigasjon, skjermleser, kontrast, zoom og reflow må verifiseres i publiseringsversjonen.
