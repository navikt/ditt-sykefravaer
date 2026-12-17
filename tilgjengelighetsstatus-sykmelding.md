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
| 1 | **4.1.3 Statusmeldinger.** Feilmeldingen i OptIn har ingen `role` eller `aria-live`, og knappen byttes ut ved feil slik at fokus går til `body`. Fisker-lasting har ingen lastetekst, og lastetekst for frilanser blir ikke lest opp. Feilmeldinger med `role="alert"` er riktig markert. | Oppfylt | **Ikke oppfylt, fiks planlagt.** Brudd er bekreftet dynamisk med simulert skjermleser. Opplesning av innsatte live-regioner og VoiceOver er ikke testet. | Oppfylt etter retest av feilmelding, fokus og lastestatus med skjermleser. |
| 2 | **1.3.1 Informasjon og relasjoner.** «Hvis du er syk i mindre enn 17 dager», «Vil du søke om sykepenger?» og «Hvis du er syk i mer enn 16 dager» mangler overskriftssemantikk. En åpen sykmelding eldre enn ett år vises også under «Tidligere sykmeldinger» uten status som sier at den fortsatt er åpen. | Oppfylt | **Ikke oppfylt, fiks planlagt.** | Oppfylt når overskrifter og sykmeldingsstatus er programmatisk og synlig tilgjengelige. |
| 3 | **4.1.2 Navn, rolle, verdi.** Lenkene til nye og tidligere sykmeldinger har ingen `aria-label`. Navnet er den synlige teksten, og hver lenke er ett tabstopp. «Les mer»-boksene tar ikke fokus selv. Bare knappen og lenker i innholdet gjør det, og knappen formidler om boksen er åpen. Tab-rekkefølgen følger skjermbildet. I lenkene leser en simulert skjermleser først hele lenketeksten og så innholdet en gang til. Det kan forklare den gamle observasjonen om rar navigering, men er ikke et brudd på 4.1.2. Knappen «Avbryt sykmeldingen» åpner og lukker avbryt-boksen, men formidler ikke om boksen er åpen. | Ikke oppfylt | **Ikke testet.** Gammel begrunnelse er ikke gjenskapt. Det må avgjøres om avbryt-knappen bryter kravet. Fire «Les mer»-bokser og VoiceOver er ikke testet. | Oppfylt når «Avbryt sykmeldingen» formidler om boksen er åpen, eller når dagens løsning er vurdert som i samsvar. |
| 4 | **4.1.1 Parsing.** Dagens «Les mer»-bokser bruker Aksel `ReadMore`; `tabIndex=0` og `<br>` finnes ikke i de berørte komponentene. I «Om din rett til å søke om sykepenger» på kvitteringen leste en simulert skjermleser alle tre avsnittene og knappen i panelet uten å hoppe over noe, og Tab-rekkefølgen fulgte panelet. Den gamle observasjonen er ikke kontrollert for de andre «Les mer»-boksene eller med ekte skjermleser som VoiceOver. | Ikke oppfylt | **Ikke testet.** | Oppfylt først når HTML og skjermleserrekkefølge er verifisert for de andre «Les mer»-boksene og med ekte skjermleser. |

## Status som beholdes, men må begrunnes på nytt

Tabellen viser bare kriterier der årets status er uendret, men der gammelt funn eller gammel begrunnelse må erstattes før rapporten sendes inn.

| Prioritet | Kriterium | Status i fjorårets rapport | Status etter gjennomgangen | Status etter planlagt fiks |
|---|---|---|---|---|
| 1 | **2.4.6 Overskrifter og ledetekster.** Flere overskrifter mangler kontekst: «Sykmelding» gjentas for ulike sykmeldinger, egenmeldingsperioder kan ha samme overskrift når antall dager er likt, og «Bidiagnose» og «Beskrivelse» brukes om ulike felt under «Flere opplysninger». | Ikke oppfylt | **Ikke oppfylt.** | Oppfylt når overskriftene identifiserer riktig sykmelding, periode og felt når de leses alene. |
| 2 | **1.3.2 Meningsbærende rekkefølge.** | Ikke oppfylt | **Ikke oppfylt.** Rekken for avbryt-handlingen må vurderes separat fra 2.4.3. | Ikke fastsatt. |

## Begrensninger

Verdiene i dokumentet bygger ikke på en full dynamisk retest etter alle planlagte endringer. Kontrast, zoom, reflow, tastaturnavigasjon, fokusflyt og opplesning med skjermleser må verifiseres i løsningen som skal publiseres.
