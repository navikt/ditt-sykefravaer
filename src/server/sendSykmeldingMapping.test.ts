import { describe, expect, it } from 'vitest'

import { ArbeidssituasjonType, LottOgHyre, YesOrNo } from '../types/sykmelding/sykmeldingCommon'
import { StatusEvent } from '../types/sykmelding/sykmelding'
import { UriktigeOpplysningerType } from '../types/sykmelding/sykmeldingBrukerSvar'
import { defaultArbeidsgivere, SykmeldingBuilder } from '../data/mock/mock-db/data-creators'

import { mapSendSykmeldingValuesToV3Api } from './sendSykmeldingMapping'
import { MuterbarSykmelding } from './api-models/sykmelding/MuterbarSykmelding'
import { Brukerinformasjon } from './api-models/Brukerinformasjon'
import { SendSykmeldingBlad } from './api-models/SendSykmeldingValues'

describe('sendSykmeldingMapping', () => {
    const brukerinformasjon: Brukerinformasjon = {
        arbeidsgivere: defaultArbeidsgivere.slice(0, 2),
    }
    const sykmeldingApen = (): MuterbarSykmelding =>
        new SykmeldingBuilder().status(StatusEvent.APEN).enkelPeriode({ offset: 0, days: 7 }).build()

    it('skal mappe et minimalt resultat riktig', () => {
        const sykmelding = sykmeldingApen()
        const mappedResult = mapSendSykmeldingValuesToV3Api(
            {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.ANNET,
            },
            sykmelding,
            brukerinformasjon,
        )

        expect(mappedResult).toEqual({
            erOpplysningeneRiktige: {
                sporsmaltekst: 'Stemmer opplysningene?',
                svar: 'JA',
            },
            arbeidssituasjon: {
                sporsmaltekst: 'Jeg er sykmeldt som',
                svar: 'ANNET',
            },
            arbeidsgiverOrgnummer: null,
            egenmeldingsperioder: null,
            sykFoerSykmeldingen: null,
            harBruktEgenmelding: null,
            harForsikring: null,
            riktigNarmesteLeder: null,
            uriktigeOpplysninger: null,
            harBruktEgenmeldingsdager: null,
            egenmeldingsdager: null,
            fisker: null,
            arbeidsledig: null,
        })
    })

    it('skal mappe PERMITTERT til ARBEIDSLEDIG', () => {
        const sykmelding = sykmeldingApen()
        const mappedResult = mapSendSykmeldingValuesToV3Api(
            {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.PERMITTERT,
            },
            sykmelding,
            brukerinformasjon,
        )

        expect(mappedResult).toEqual({
            erOpplysningeneRiktige: {
                sporsmaltekst: 'Stemmer opplysningene?',
                svar: 'JA',
            },
            arbeidssituasjon: {
                sporsmaltekst: 'Jeg er sykmeldt som',
                svar: 'ARBEIDSLEDIG',
            },
            arbeidsgiverOrgnummer: null,
            egenmeldingsperioder: null,
            sykFoerSykmeldingen: null,
            harBruktEgenmelding: null,
            harForsikring: null,
            riktigNarmesteLeder: null,
            uriktigeOpplysninger: null,
            harBruktEgenmeldingsdager: null,
            egenmeldingsdager: null,
            fisker: null,
            arbeidsledig: null,
        })
    })

    it('skal mappe VERNEPLIKTIG uendret', () => {
        const sykmelding = sykmeldingApen()
        const mappedResult = mapSendSykmeldingValuesToV3Api(
            {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.VERNEPLIKTIG,
            },
            sykmelding,
            brukerinformasjon,
        )

        expect(mappedResult).toEqual({
            erOpplysningeneRiktige: {
                sporsmaltekst: 'Stemmer opplysningene?',
                svar: 'JA',
            },
            arbeidssituasjon: {
                sporsmaltekst: 'Jeg er sykmeldt som',
                svar: 'VERNEPLIKTIG',
            },
            arbeidsgiverOrgnummer: null,
            egenmeldingsperioder: null,
            sykFoerSykmeldingen: null,
            harBruktEgenmelding: null,
            harForsikring: null,
            riktigNarmesteLeder: null,
            uriktigeOpplysninger: null,
            harBruktEgenmeldingsdager: null,
            egenmeldingsdager: null,
            fisker: null,
            arbeidsledig: null,
        })
    })

    it('skal mappe uriktigeOpplysninger riktig', () => {
        const sykmelding = sykmeldingApen()
        const mappedResult = mapSendSykmeldingValuesToV3Api(
            {
                erOpplysningeneRiktige: YesOrNo.NO,
                uriktigeOpplysninger: [UriktigeOpplysningerType.DIAGNOSE, UriktigeOpplysningerType.ARBEIDSGIVER],
                arbeidssituasjon: ArbeidssituasjonType.ANNET,
            },
            sykmelding,
            brukerinformasjon,
        )

        expect(mappedResult).toEqual({
            erOpplysningeneRiktige: {
                sporsmaltekst: 'Stemmer opplysningene?',
                svar: 'NEI',
            },
            uriktigeOpplysninger: {
                sporsmaltekst: 'Hvilke opplysninger stemmer ikke?',
                svar: ['DIAGNOSE', 'ARBEIDSGIVER'],
            },
            arbeidssituasjon: {
                sporsmaltekst: 'Jeg er sykmeldt som',
                svar: 'ANNET',
            },
            arbeidsgiverOrgnummer: null,
            egenmeldingsperioder: null,
            sykFoerSykmeldingen: null,
            harBruktEgenmelding: null,
            harForsikring: null,
            riktigNarmesteLeder: null,
            harBruktEgenmeldingsdager: null,
            egenmeldingsdager: null,
            fisker: null,
            arbeidsledig: null,
        })
    })

    it('skal mappe et normalt arbeidssituasjon-resultat riktig', () => {
        const sykmelding = sykmeldingApen()
        const mappedResult = mapSendSykmeldingValuesToV3Api(
            {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSTAKER,
                arbeidsgiverOrgnummer: '110110110',
                riktigNarmesteLeder: YesOrNo.YES,
            },
            sykmelding,
            brukerinformasjon,
        )

        expect(mappedResult).toEqual({
            erOpplysningeneRiktige: {
                sporsmaltekst: 'Stemmer opplysningene?',
                svar: 'JA',
            },
            arbeidssituasjon: {
                sporsmaltekst: 'Jeg er sykmeldt som',
                svar: 'ARBEIDSTAKER',
            },
            arbeidsgiverOrgnummer: {
                sporsmaltekst: 'Hvilken arbeidsgiver er du sykmeldt fra?',
                svar: '110110110',
            },
            riktigNarmesteLeder: {
                sporsmaltekst: 'Er det Station Officer Steele som skal følge deg opp på jobben mens du er syk?',
                svar: 'JA',
            },
            egenmeldingsperioder: null,
            sykFoerSykmeldingen: null,
            harBruktEgenmelding: null,
            harForsikring: null,
            uriktigeOpplysninger: null,
            harBruktEgenmeldingsdager: null,
            egenmeldingsdager: null,
            fisker: null,
            arbeidsledig: null,
        })
    })

    it('skal mappe en arbeidssituasjon med inaktivt arbeidsgiver-resultat riktig', () => {
        const sykmelding = sykmeldingApen()
        const mappedResult = mapSendSykmeldingValuesToV3Api(
            {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSTAKER,
                arbeidsgiverOrgnummer: '110110110',
            },
            sykmelding,
            {
                ...brukerinformasjon,
                arbeidsgivere: [{ ...defaultArbeidsgivere[0], aktivtArbeidsforhold: false, naermesteLeder: null }],
            },
        )

        expect(mappedResult).toEqual({
            erOpplysningeneRiktige: {
                sporsmaltekst: 'Stemmer opplysningene?',
                svar: 'JA',
            },
            arbeidssituasjon: {
                sporsmaltekst: 'Jeg er sykmeldt som',
                svar: 'ARBEIDSTAKER',
            },
            arbeidsgiverOrgnummer: {
                sporsmaltekst: 'Hvilken arbeidsgiver er du sykmeldt fra?',
                svar: '110110110',
            },
            riktigNarmesteLeder: null,
            egenmeldingsperioder: null,
            sykFoerSykmeldingen: null,
            harBruktEgenmelding: null,
            harForsikring: null,
            uriktigeOpplysninger: null,
            harBruktEgenmeldingsdager: null,
            egenmeldingsdager: null,
            fisker: null,
            arbeidsledig: null,
        })
    })

    it('skal mappe en frilanser med egenmeldingsperioder og forsikring riktig', () => {
        const sykmelding = sykmeldingApen()
        const mappedResult = mapSendSykmeldingValuesToV3Api(
            {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.FRILANSER,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.YES,
                egenmeldingsperioder: [
                    { fom: '2021-04-10', tom: '2021-04-11' },
                    { fom: '2021-04-12', tom: '2021-04-13' },
                ],
                harForsikring: YesOrNo.YES,
            },
            sykmelding,
            brukerinformasjon,
        )

        expect(mappedResult).toEqual({
            erOpplysningeneRiktige: {
                sporsmaltekst: 'Stemmer opplysningene?',
                svar: 'JA',
            },
            arbeidssituasjon: {
                sporsmaltekst: 'Jeg er sykmeldt som',
                svar: 'FRILANSER',
            },
            sykFoerSykmeldingen: {
                sporsmaltekst: 'Var du syk og borte fra jobb før du ble sykmeldt 1. januar 2026?',
                svar: 'JA',
            },
            harBruktEgenmelding: {
                sporsmaltekst: 'Ga du beskjed til Nav om at du var syk, før du fikk sykmelding?',
                svar: 'JA',
            },
            egenmeldingsperioder: {
                sporsmaltekst: 'Når ga du beskjed?',
                svar: [
                    { fom: '2021-04-10', tom: '2021-04-11' },
                    { fom: '2021-04-12', tom: '2021-04-13' },
                ],
            },
            harForsikring: {
                sporsmaltekst: 'Har du forsikring som gjelder for de første 16 dagene av sykefraværet?',
                svar: 'JA',
            },
            arbeidsgiverOrgnummer: null,
            riktigNarmesteLeder: null,
            uriktigeOpplysninger: null,
            harBruktEgenmeldingsdager: null,
            egenmeldingsdager: null,
            fisker: null,
            arbeidsledig: null,
        })
    })

    describe('fisker', () => {
        it('skal mappe en fisker med blad A+Lott (næringsdrivende m/forsikring) med egenmeldingsperioder og forsikring riktig', () => {
            const sykmelding = sykmeldingApen()
            const mappedResult = mapSendSykmeldingValuesToV3Api(
                {
                    erOpplysningeneRiktige: YesOrNo.YES,
                    arbeidssituasjon: ArbeidssituasjonType.FISKER,
                    fisker: {
                        blad: SendSykmeldingBlad.A,
                        lottOgHyre: LottOgHyre.LOTT,
                    },
                    sykFoerSykmeldingen: YesOrNo.YES,
                    harBruktEgenmelding: YesOrNo.YES,
                    egenmeldingsperioder: [
                        { fom: '2021-04-10', tom: '2021-04-11' },
                        { fom: '2021-04-12', tom: '2021-04-13' },
                    ],
                    harForsikring: YesOrNo.YES,
                },
                sykmelding,
                brukerinformasjon,
            )

            expect(mappedResult).toEqual({
                erOpplysningeneRiktige: {
                    sporsmaltekst: 'Stemmer opplysningene?',
                    svar: 'JA',
                },
                arbeidssituasjon: {
                    sporsmaltekst: 'Jeg er sykmeldt som',
                    svar: 'FISKER',
                },
                sykFoerSykmeldingen: {
                    sporsmaltekst: 'Var du syk og borte fra jobb før du ble sykmeldt 1. januar 2026?',
                    svar: 'JA',
                },
                harBruktEgenmelding: {
                    sporsmaltekst: 'Ga du beskjed til Nav om at du var syk, før du fikk sykmelding?',
                    svar: 'JA',
                },
                egenmeldingsperioder: {
                    sporsmaltekst: 'Når ga du beskjed?',
                    svar: [
                        { fom: '2021-04-10', tom: '2021-04-11' },
                        { fom: '2021-04-12', tom: '2021-04-13' },
                    ],
                },
                harForsikring: {
                    sporsmaltekst: 'Har du forsikring som gjelder for de første 16 dagene av sykefraværet?',
                    svar: 'JA',
                },
                fisker: {
                    blad: {
                        sporsmaltekst: 'Er du registrert på blad B i Fiskerregisteret?',
                        svar: 'A',
                    },
                    lottOgHyre: {
                        sporsmaltekst: 'Hvordan får du betalt for fisket?',
                        svar: 'LOTT',
                    },
                },
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                uriktigeOpplysninger: null,
                harBruktEgenmeldingsdager: null,
                egenmeldingsdager: null,
                arbeidsledig: null,
            })
        })

        it('skal mappe en fisker med blad A+Hyre (arbeidstaker)', () => {
            const sykmelding = sykmeldingApen()
            const mappedResult = mapSendSykmeldingValuesToV3Api(
                {
                    erOpplysningeneRiktige: YesOrNo.YES,
                    arbeidssituasjon: ArbeidssituasjonType.FISKER,
                    fisker: {
                        blad: SendSykmeldingBlad.A,
                        lottOgHyre: LottOgHyre.HYRE,
                    },
                    arbeidsgiverOrgnummer: '110110110',
                    riktigNarmesteLeder: YesOrNo.YES,
                    harEgenmeldingsdager: YesOrNo.YES,
                    egenmeldingsdager: ['2021-04-10', '2021-04-11'],
                },
                sykmelding,
                brukerinformasjon,
            )

            expect(mappedResult).toEqual({
                erOpplysningeneRiktige: {
                    sporsmaltekst: 'Stemmer opplysningene?',
                    svar: 'JA',
                },
                arbeidssituasjon: {
                    sporsmaltekst: 'Jeg er sykmeldt som',
                    svar: 'FISKER',
                },
                fisker: {
                    blad: {
                        sporsmaltekst: 'Er du registrert på blad B i Fiskerregisteret?',
                        svar: 'A',
                    },
                    lottOgHyre: {
                        sporsmaltekst: 'Hvordan får du betalt for fisket?',
                        svar: 'HYRE',
                    },
                },
                arbeidsgiverOrgnummer: {
                    sporsmaltekst: 'Hvilken arbeidsgiver er du sykmeldt fra?',
                    svar: '110110110',
                },
                riktigNarmesteLeder: {
                    sporsmaltekst: 'Er det Station Officer Steele som skal følge deg opp på jobben mens du er syk?',
                    svar: 'JA',
                },
                harBruktEgenmeldingsdager: {
                    sporsmaltekst: 'Brukte du egenmelding hos Pontypandy Fire Service',
                    svar: 'JA',
                },
                egenmeldingsdager: {
                    sporsmaltekst: 'Velg dagene du brukte egenmelding',
                    svar: ['2021-04-10', '2021-04-11'],
                },
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                uriktigeOpplysninger: null,
                arbeidsledig: null,
            })
        })

        it('skal mappe egenmeldingsdager uten arbeidsgivernavn for fisker med hyre', () => {
            const sykmelding = sykmeldingApen()
            const mappedResult = mapSendSykmeldingValuesToV3Api(
                {
                    erOpplysningeneRiktige: YesOrNo.YES,
                    arbeidssituasjon: ArbeidssituasjonType.FISKER,
                    fisker: {
                        blad: SendSykmeldingBlad.A,
                        lottOgHyre: LottOgHyre.HYRE,
                    },
                    arbeidsgiverOrgnummer: null,
                    harEgenmeldingsdager: YesOrNo.YES,
                    egenmeldingsdager: ['2021-04-10'],
                },
                sykmelding,
                brukerinformasjon,
            )

            expect(mappedResult).toEqual({
                erOpplysningeneRiktige: {
                    sporsmaltekst: 'Stemmer opplysningene?',
                    svar: 'JA',
                },
                arbeidssituasjon: {
                    sporsmaltekst: 'Jeg er sykmeldt som',
                    svar: 'FISKER',
                },
                fisker: {
                    blad: {
                        sporsmaltekst: 'Er du registrert på blad B i Fiskerregisteret?',
                        svar: 'A',
                    },
                    lottOgHyre: {
                        sporsmaltekst: 'Hvordan får du betalt for fisket?',
                        svar: 'HYRE',
                    },
                },
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                harBruktEgenmeldingsdager: {
                    sporsmaltekst: 'Brukte du egenmelding',
                    svar: 'JA',
                },
                egenmeldingsdager: {
                    sporsmaltekst: 'Velg dagene du brukte egenmelding',
                    svar: ['2021-04-10'],
                },
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                uriktigeOpplysninger: null,
                arbeidsledig: null,
            })
        })
    })

    describe('Arbeidsledig', () => {
        it('skal mappe en arbeidsledig riktig', () => {
            const sykmelding = sykmeldingApen()
            const mappedResult = mapSendSykmeldingValuesToV3Api(
                {
                    erOpplysningeneRiktige: YesOrNo.YES,
                    arbeidssituasjon: ArbeidssituasjonType.ARBEIDSLEDIG,
                    arbeidsledig: {
                        arbeidsledigFraOrgnummer: '121212121',
                    },
                },
                sykmelding,
                brukerinformasjon,
            )

            expect(mappedResult).toEqual({
                erOpplysningeneRiktige: {
                    sporsmaltekst: 'Stemmer opplysningene?',
                    svar: 'JA',
                },
                arbeidssituasjon: {
                    sporsmaltekst: 'Jeg er sykmeldt som',
                    svar: 'ARBEIDSLEDIG',
                },
                arbeidsledig: {
                    arbeidsledigFraOrgnummer: {
                        sporsmaltekst: 'Hvilken arbeidsgiver har du blitt arbeidsledig fra?',
                        svar: '121212121',
                    },
                },
                fisker: null,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                harBruktEgenmeldingsdager: null,
                egenmeldingsdager: null,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                uriktigeOpplysninger: null,
            })
        })

        it('skal mappe en arbeidsledig uten tidligere arbeidsgiver riktig', () => {
            const sykmelding = sykmeldingApen()
            const mappedResult = mapSendSykmeldingValuesToV3Api(
                {
                    erOpplysningeneRiktige: YesOrNo.YES,
                    arbeidssituasjon: ArbeidssituasjonType.ARBEIDSLEDIG,
                },
                sykmelding,
                brukerinformasjon,
            )

            expect(mappedResult).toEqual({
                erOpplysningeneRiktige: {
                    sporsmaltekst: 'Stemmer opplysningene?',
                    svar: 'JA',
                },
                arbeidssituasjon: {
                    sporsmaltekst: 'Jeg er sykmeldt som',
                    svar: 'ARBEIDSLEDIG',
                },
                arbeidsledig: null,
                fisker: null,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                harBruktEgenmeldingsdager: null,
                egenmeldingsdager: null,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                uriktigeOpplysninger: null,
            })
        })
    })
})
