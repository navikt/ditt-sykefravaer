# Tilgjengelighetsstatus for Ditt sykefravær

Dokumentet gjelder rapporten «Ditt sykefravær». Sykmeldingsflyten rapporteres separat i `tilgjengelighetsstatus-sykmelding.md`.

Nav bruker WCAG 2.1 A og AA. Status fra fjoråret er lest fra `uurapport ditt sykefravaer.pdf`. Status etter gjennomgangen bygger på kontroll av relevant kode. En planlagt fiks regnes ikke som ferdig før den er verifisert.

## Status som må endres i årets rapport

Fjorårets PDF har ingen kriterier som må flyttes fra `Oppfylt` til `Ikke oppfylt` eller omvendt etter 2026-gjennomgangen. Kriteriet under må fortsatt stå som ikke oppfylt.

| Prioritet | Kriterium | Status i fjorårets rapport | Status etter gjennomgangen | Status etter planlagt fiks |
|---|---|---|---|---|
| 1 | **1.1.1 Ikke-tekstlig innhold.** I seksjonen med arbeidsgiverinformasjon blir et bygningsikon lest opp som «Employer». Overskriften formidler allerede samme informasjon, så skjermleserbrukeren får en unødvendig opplesning. | Ikke oppfylt | **Ikke oppfylt.** `Buildings2Icon` har fortsatt `title="Employer"` i `Arbeidssituasjon.tsx`. | Oppfylt etter at ikonet er dekorativt, for eksempel med `aria-hidden`, og dette er retestet med skjermleser. |

## Status fra fjorårets rapport

- 1.1.1 er det eneste kriteriet markert **Ikke oppfylt**.
- Øvrige aktuelle kriterier var markert **Oppfylt**.
- Kriterier som ikke gjelder løsningen var markert **Ikke aktuelt**.

## Begrensninger

Statusene bygger på fjorårets PDF og statisk kodegjennomgang. Tastaturnavigasjon, skjermleser, kontrast, zoom og reflow må verifiseres i publiseringsversjonen.

## Validerte tekniske UU-punkter 18. desember 2026

| Punkt | Ny 2026 | Dagens kode og semantikk | Klassifisering | WCAG-mapping |
|---|---|---|---|---|
| 4. Dekorativt arbeidsgiverikon | Nei | `Arbeidssituasjon.tsx` rendrer `Buildings2Icon` med `title="Employer"`. Ikonkomponenten lager derfor `<svg role="img">` med det tilgjengelige navnet «Employer», selv om overskriften allerede formidler betydningen. | Kjent brudd | 1.1.1. Status er Ikke oppfylt. |
| 5. Ugyldige navneattributter | Ikke oppgitt | Arbeidssituasjonsseksjonen bruker `aria-label` på `<section>`, som får implicit regionrolle når seksjonen har et tilgjengelig navn. De berørte områdene har ikke `aria-label` eller `aria-labelledby` på generiske `<div>`- eller `<span>`-elementer. | Fikset | 4.1.2. |

## Endringslogg

| Dato | Endring |
|---|---|
| 18.12.2026 | Bekreftet at arbeidsgiverikonet fortsatt leses som «Employer».<br><br>Bekreftet at navneattributtene i arbeidssituasjonsområdet nå brukes på et navngitt `<section>` og ikke på generiske elementer. |
