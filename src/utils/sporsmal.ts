import { ArbeidssituasjonType, Blad, LottOgHyre } from '../types/sykmelding/sykmeldingCommon'
import { UriktigeOpplysningerType } from '../types/sykmelding/sykmeldingBrukerSvar'

import { prettifyOrgName } from './orgUtils'
import { toReadableDate } from './dato-utils'

export const sporsmal = {
    erOpplysningeneRiktige: 'Stemmer opplysningene?',
    arbeidssituasjon: 'Jeg er sykmeldt som',
    arbeidsgiverOrgnummer: 'Hvilken arbeidsgiver er du sykmeldt fra?',
    riktigNarmesteLeder: (narmesteLederNavn: string) =>
        `Er det ${narmesteLederNavn} som skal følge deg opp på jobben mens du er syk?`,
    sykFoerSykmeldingen: (sykmeldingStartDato: string, createDate = () => toReadableDate(sykmeldingStartDato)) =>
        `Var du syk og borte fra jobb før du ble sykmeldt ${createDate()}?`,
    harBruktEgenmelding: () => `Ga du beskjed til Nav om at du var syk, før du fikk sykmelding?`,
    egenmeldingsperioder: () => `Når ga du beskjed?`,
    harForsikring: 'Har du forsikring som gjelder for de første 16 dagene av sykefraværet?',
    uriktigeOpplysninger: 'Hvilke opplysninger stemmer ikke?',
    harBruktEgenmeldingsdager: (arbeidsgiverNavn?: string) =>
        `Brukte du egenmelding${arbeidsgiverNavn ? ` hos ${prettifyOrgName(arbeidsgiverNavn)}` : ''}`,
    egenmeldingsdager: 'Velg dagene du brukte egenmelding',
    fisker: {
        velgBlad: 'Er du registrert på blad B i Fiskerregisteret?',
        lottEllerHyre: 'Hvordan får du betalt for fisket?',
    },
    arbeidsledigFra: (sykmeldtAs: ArbeidssituasjonType = ArbeidssituasjonType.ARBEIDSLEDIG) =>
        `Hvilken arbeidsgiver har du blitt ${arbeidsSituasjonEnumToText(sykmeldtAs)} fra?`,
    erSykmeldtFraFlereArbeidsforhold: 'Er du syk fra flere arbeidsforhold i denne perioden?',
}

export function arbeidsSituasjonEnumToText(arbeidssituasjon: ArbeidssituasjonType): string {
    switch (arbeidssituasjon) {
        case ArbeidssituasjonType.ARBEIDSTAKER:
            return 'ansatt'
        case ArbeidssituasjonType.FRILANSER:
            return 'frilanser'
        case ArbeidssituasjonType.NAERINGSDRIVENDE:
            return 'selvstendig næringsdrivende'
        case ArbeidssituasjonType.FISKER:
            return 'fisker'
        case ArbeidssituasjonType.JORDBRUKER:
            return 'jordbruker'
        case ArbeidssituasjonType.ARBEIDSLEDIG:
            return 'arbeidsledig'
        case ArbeidssituasjonType.PERMITTERT:
            return 'permittert'
        case ArbeidssituasjonType.VERNEPLIKTIG:
            return 'vernepliktig'
        case ArbeidssituasjonType.ANNET:
            return 'annet'
    }
}

export function arbeidssituasjonLabel(arbeidssituasjon: ArbeidssituasjonType): string {
    switch (arbeidssituasjon) {
        case ArbeidssituasjonType.ARBEIDSTAKER:
            return 'Ansatt'
        case ArbeidssituasjonType.FRILANSER:
            return 'Frilanser'
        case ArbeidssituasjonType.NAERINGSDRIVENDE:
            return 'Selvstendig næringsdrivende'
        case ArbeidssituasjonType.FISKER:
            return 'Fisker'
        case ArbeidssituasjonType.JORDBRUKER:
            return 'Jordbruker'
        case ArbeidssituasjonType.ARBEIDSLEDIG:
            return 'Arbeidsledig'
        case ArbeidssituasjonType.PERMITTERT:
            return 'Permittert'
        case ArbeidssituasjonType.VERNEPLIKTIG:
            return 'Vernepliktig'
        case ArbeidssituasjonType.ANNET:
            return 'Annet'
    }
}

export function arbeidssituasjonDescription(arbeidssituasjon: ArbeidssituasjonType): string | undefined {
    switch (arbeidssituasjon) {
        case ArbeidssituasjonType.ARBEIDSTAKER:
            return 'Fulltid, deltid, vikar, lærling, tilkallingsvikar'
        case ArbeidssituasjonType.FRILANSER:
            return 'Oppdrag uten registrert foretak'
        case ArbeidssituasjonType.NAERINGSDRIVENDE:
            return 'Enkeltpersonforetak (ENK), ansvarlig selskap (ANS), selskap med delt ansvar (DA)'
        case ArbeidssituasjonType.FISKER:
            return 'Du har hyre, lott eller begge deler, blad A eller B'
        case ArbeidssituasjonType.JORDBRUKER:
            return 'Du driver med gårdsbruk, skogbruk eller reindrift'
        case ArbeidssituasjonType.ARBEIDSLEDIG:
            return 'Du er uten jobb nå - med eller uten dagpenger fra Nav'
        case ArbeidssituasjonType.PERMITTERT:
            return 'Du er midlertidig ute av arbeid, men har fortsatt en arbeidsgiver'
        case ArbeidssituasjonType.VERNEPLIKTIG:
            return 'Du er i førstegangstjeneste eller annen tjeneste som vernepliktig. Ikke ansatt.'
        case ArbeidssituasjonType.ANNET:
            return undefined
    }
}

export function uriktigeOpplysningerEnumToText(uriktigeOpplysninger: UriktigeOpplysningerType): string {
    switch (uriktigeOpplysninger) {
        case UriktigeOpplysningerType.PERIODE:
            return 'Periode'
        case UriktigeOpplysningerType.SYKMELDINGSGRAD_FOR_LAV:
            return 'Sykmeldingsgraden er for lav'
        case UriktigeOpplysningerType.SYKMELDINGSGRAD_FOR_HOY:
            return 'Sykmeldingsgraden er for høy'
        case UriktigeOpplysningerType.ARBEIDSGIVER:
            return 'Arbeidsgiver'
        case UriktigeOpplysningerType.DIAGNOSE:
            return 'Diagnose'
        case UriktigeOpplysningerType.ANDRE_OPPLYSNINGER:
            return 'Andre opplysninger'
    }
}

export function bladbeskrivelse(bladtype: Blad): string {
    switch (bladtype) {
        case Blad.A:
            return 'Du har fiske som binæring og har som regel en annen jobb i tillegg'
        case Blad.B:
            return 'Du har fiske som hovednæring'
        case Blad.Ingen:
            return ''
    }
}

export function bladTittel(bladtype: Blad): string {
    switch (bladtype) {
        case Blad.A:
            return 'Nei, jeg er registrert på blad A'
        case Blad.B:
            return 'Ja, jeg er registrert på blad B'
        case Blad.Ingen:
            return 'Nei, jeg er ikke registrert'
    }
}

export function overstyrtBladSvar(bladtype: Blad): string {
    switch (bladtype) {
        case Blad.A:
        case Blad.Ingen:
            return 'Nei, jeg er registrert på blad A eller ikke registrert'
        case Blad.B:
            return 'Ja, jeg er registrert på blad B'
    }
}

export function lottHyreBeskrivelse(lottOgHyreSvar: LottOgHyre): string {
    switch (lottOgHyreSvar) {
        case LottOgHyre.BEGGE:
            return 'Du får fast lønn og i tillegg en andel av inntektene fra fangsten'
        case LottOgHyre.HYRE:
            return 'Du får fast lønn fra arbeidsgiveren din, som en vanlig ansatt'
        case LottOgHyre.LOTT:
            return 'Du får en andel av inntektene fra fangsten, ikke fast lønn'
    }
}

export function lottOgHyreTittel(lottOgHyreTittel: LottOgHyre): string {
    switch (lottOgHyreTittel) {
        case LottOgHyre.BEGGE:
            return 'Både hyre og lott'
        case LottOgHyre.HYRE:
            return 'Hyre'
        case LottOgHyre.LOTT:
            return 'Lott'
    }
}
