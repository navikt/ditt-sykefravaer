# Tilgjengelighetsstatus for sykmelding

Dette dokumentet samler punktene om sykmelding fra tilgjengelighetsrapporten fra 2025. Ditt sykefravær rapporteres separat i `tilgjengelighetsstatus-ditt-sykefravaer.md`. Nav bruker WCAG 2.1 A og AA for tilgjengelighetserklæringen. «Status i fjorårets rapport» gjengir tidligere statusmarkering. Status etter gjennomgangen bygger på statisk kodegjennomgang og dokumenterte dynamiske kontroller. En planlagt fiks regnes ikke som ferdig før den er verifisert.

## Statusforklaring

- **Åpent**: Vi har dokumentert et brudd eller et punkt som fortsatt må kontrolleres.
- **Planlagt**: Det finnes en konkret plan for å fikse eller omskrive løsningen.
- **Retest**: Fiksen må kontrolleres dynamisk med tastatur eller skjermleser.
- **Oppfylt**: Fiksen er gjort og gjeldende kode støtter vurderingen.
- **Ikke et problem**: Punktet er vurdert til å være i samsvar eller ikke relevant.

## Status som må endres i årets rapport

Tabellen er sortert etter styrken i endringen. Den viser bare kriterier der årets status avviker fra tidligere rapportering.

| Prioritet | Kriterium | Status i fjorårets rapport | Status etter gjennomgangen | Status etter planlagt fiks |
|---|---|---|---|---|
| 1 | **4.1.3 Statusmeldinger.** Når noe går galt i «Om din rett til å søke om sykepenger», får skjermleserbrukeren ikke beskjed om feilen.<br><br>Når «Jeg vil søke om sykepenger» feiler, forsvinner knappen og tastaturbrukeren mister plasseringen på siden.<br><br>Fisker med lott får ikke beskjed om at informasjon lastes.<br><br>For frilanser vises «Henter ekstra informasjon», men skjermleseren leser ikke opp meldingen. Brukeren får ikke nødvendig tilbakemelding når innholdet oppdateres. | Oppfylt | **Ikke oppfylt, fiks planlagt.** Brudd er bekreftet dynamisk med simulert skjermleser.<br><br>Opplesning av innsatte live-regioner og VoiceOver er ikke testet. | Oppfylt etter retest av feilmelding, fokus og lastestatus med skjermleser. |
| 2 | **1.3.1 Informasjon og relasjoner.** Under «Hva skjer videre?» leser skjermleseren «Hvis du er syk i mindre enn 17 dager», «Vil du søke om sykepenger?» og «Hvis du er syk i mer enn 16 dager» som vanlig tekst. Brukeren kan ikke finne og skille delene ved å navigere mellom overskrifter.<br><br>En åpen sykmelding som er eldre enn ett år vises under «Tidligere sykmeldinger» uten tekst som sier at den fortsatt er åpen. Brukeren kan tro at saken er ferdig.<br><br>Den synlige ledeteksten over egenmeldingskalenderen blir ikke lest opp når du går til kalenderen. Det er uklart hvilke datoer du skal velge. | Oppfylt | **Ikke oppfylt, fiks planlagt.** | Oppfylt når overskrifter, sykmeldingsstatus og kalenderens ledetekst er programmatisk og synlig tilgjengelige. |
| 3 | **4.1.2 Navn, rolle, verdi.** Knappen «Avbryt sykmeldingen» åpner og lukker en boks, men sier ikke om boksen er åpen. Brukeren vet ikke hvilken tilstand kontrollen har.<br><br>Den synlige ledeteksten over egenmeldingskalenderen blir ikke lest opp når du går til kalenderen. Det er uklart hvilke datoer du skal velge.<br><br>For fire «Les mer»-bokser er det ikke kontrollert hvordan skjermleseren leser innholdet. | Ikke oppfylt | **Ikke oppfylt.** | Oppfylt når utløseren formidler åpen-tilstand og kalenderen får et programmatisk navn. |
| 4 | **2.5.3 Ledetekst i navn.** Den synlige ledeteksten over egenmeldingskalenderen blir ikke lest opp når du går til kalenderen. Det er uklart hvilke datoer du skal velge. | Oppfylt | **Ikke oppfylt.** | Oppfylt når kalendergruppen har et navn som inneholder den synlige ledeteksten. |
| 5 | **4.1.1 Parsing.** I «Om din rett til å søke om sykepenger» på kvitteringssiden kan du nå alle tre avsnittene og knappen når du bruker tastatur eller skjermleser.<br><br>For de andre «Les mer»-boksene er det ikke kontrollert om all tekst blir lest opp og om tastaturrekkefølgen følger innholdet. Brukeren kan derfor gå glipp av tekst eller komme i en uventet rekkefølge. | Ikke oppfylt | **Ikke testet.** | Oppfylt først når HTML og skjermleserrekkefølge er verifisert for de andre «Les mer»-boksene og med ekte skjermleser. |

## Status som beholdes, men må begrunnes på nytt

Tabellen viser bare kriterier der årets status er uendret, men der gammelt funn eller gammel begrunnelse må erstattes før rapporten sendes inn.

| Prioritet | Kriterium | Status i fjorårets rapport | Status etter gjennomgangen | Status etter planlagt fiks |
|---|---|---|---|---|
| 1 | **2.4.6 Overskrifter og ledetekster.** Flere overskrifter mangler kontekst: «Sykmelding» gjentas for ulike sykmeldinger,<br><br>egenmeldingsperioder kan ha samme overskrift når antall dager er likt,<br><br>og «Bidiagnose» og «Beskrivelse» brukes om ulike felt under «Flere opplysninger». | Ikke oppfylt | **Ikke oppfylt.** | Oppfylt når overskriftene identifiserer riktig sykmelding, periode og felt når de leses alene. |
| 2 | **1.3.2 Meningsbærende rekkefølge.** | Ikke oppfylt | **Ikke oppfylt.** Rekken for avbryt-handlingen må vurderes separat fra 2.4.3. | Ikke fastsatt. |

## Validerte tekniske UU-punkter 18. desember 2026

| Punkt | Ny 2026 | Dagens kode og semantikk | Klassifisering | WCAG-mapping |
|---|---|---|---|---|
| 1. Gamle Aksel-selektorer | Ja | `ArbeidssituasjonHelpAccordion.tsx` har `.navds-accordion__header-content`. Kvitteringsskjelettet bruker `navds-guide-panel` og `navds-guide`. Aksel 8.23.2 rendrer `aksel-accordion__header` og `aksel-guide-panel`, så selektorene treffer ikke. | Kjent brudd | Ingen dokumentert WCAG 2.1 A- eller AA-virkning alene. |
| 2. Målet for lenken og sidens språk | Nei | `StatusInfo.tsx` bruker `target="_bland"` i stedet for det reserverte `_blank`.<br><br>`_document.tsx` bruker `lang="no"`, som er en gyldig språkverdi for norsk. `nb` er mer presist. | Kjent brudd for lenkemålet. Ikke gjeldende for språk. | Ingen A- eller AA-brudd fra lenkemålet alene. 3.1.1 er oppfylt. |
| 3. Dialogrolle og fokus | Nei | Avbryt-boksen er inline. Den har `role="dialog"`, `aria-labelledby` og fokus ved åpning. Den har ikke `aria-modal` eller fokusfelle, men dette kreves ikke for en ikke-modal inline-visning. Escape lukker boksen og fokus går tilbake.<br><br>Utløseren mangler åpen-tilstand. | Fikset for modalrisikoen. Kjent brudd for åpen-tilstand. | 2.4.3 og 2.1.2 er oppfylt. 4.1.2 er ikke oppfylt. |
| 5. Ugyldige navneattributter | Ikke oppgitt | `SectionWrapper` bruker `aria-label` på et navngitt `<section>`, og `InformationBanner` bruker `aria-labelledby` på `<section>` med tilhørende overskrift. Ingen generisk `<div>` eller `<span>` i de berørte områdene bruker disse attributtene. | Fikset | 4.1.2. Samlet status er fortsatt Ikke oppfylt på grunn av andre kontroller. |
| 6. Egenmeldingsfeltets ledetekst | Ikke oppgitt | `<Label>` står før `DatePicker.Standalone`, men har ikke `htmlFor`. Standalone-komponenten har ingen `id` eller annen tilknytning som binder ledeteksten til kalendergruppen. | Kjent brudd | 1.3.1, 2.5.3 og 4.1.2. |
| 7. Lenke i ny fane | Ikke oppgitt | `StatusInfo.tsx` bruker Aksel `Link` og `ExternalLinkIcon`, og ikonet er skjult for hjelpemidler. Aksels dokumentasjon viser dette som et eksempel, men formulerer ikke `ExternalLinkIcon` som et obligatorisk krav for alle lenker i ny fane. Andre lenker i repoet følger ikke samme ikonmønster. | Ikke verifisert | 2.4.4 gjelder lenkens formål. Ingen dokumentert A- eller AA-brudd fra ikonvalget. Bruk av `_bland` registreres under punkt 2. |

## Begrensninger

Verdiene i dokumentet bygger ikke på en full dynamisk retest etter alle planlagte endringer. Kontrast, zoom, reflow, tastaturnavigasjon, fokusflyt og opplesning med skjermleser må verifiseres i løsningen som skal publiseres.

## Endringslogg

| Dato | Endring |
|---|---|
| 18.12.2026 | 2.5.3 og 4.1.2 er ikke oppfylt på grunn av manglende navn på egenmeldingskalenderen,<br><br>og manglende åpen-tilstand på avbryt-utløseren.<br><br>Arbeidsgiverikonet er omtalt i statusen for Ditt sykefravær. |
