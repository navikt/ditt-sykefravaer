import { describe, expect, it } from 'vitest'

import { UriktigeOpplysningerType } from '../types/sykmelding/sykmeldingBrukerSvar'
import { ArbeidssituasjonType, Blad, LottOgHyre } from '../types/sykmelding/sykmeldingCommon'
import { FormValues } from '../components/SendSykmelding/SendSykmeldingForm'
import { SendSykmeldingBlad, SendSykmeldingValues, YesOrNo } from '../server/api-models/SendSykmeldingValues'

import { mapToSendSykmeldingValues } from './toSendSykmeldingUtils'
import { toDate } from './dateUtils'

describe('toSendSykmeldingUtils', () => {
    describe('ARBEIDSTAKER', () => {
        it('skal mappe sykmelding for arbeidstaker med egenmeldingsdager', () => {
            const formValues: FormValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSTAKER,
                arbeidsgiverOrgnummer: '12345',
                riktigNarmesteLeder: YesOrNo.YES,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: [
                    {
                        harPerioder: YesOrNo.YES,
                        datoer: [toDate('2023-09-05'), toDate('2023-09-06')],
                        hasClickedVidere: true,
                    },
                    {
                        harPerioder: YesOrNo.YES,
                        datoer: [toDate('2023-08-23')],
                        hasClickedVidere: true,
                    },
                    {
                        harPerioder: YesOrNo.NO,
                        datoer: [],
                        hasClickedVidere: null,
                    },
                ],
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSTAKER,
                arbeidsgiverOrgnummer: '12345',
                riktigNarmesteLeder: YesOrNo.YES,
                egenmeldingsdager: ['2023-09-05', '2023-09-06', '2023-08-23'],
                harEgenmeldingsdager: YesOrNo.YES,
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for arbeidstaker uten egenmeldingsdager (ble aldri spurt)', () => {
            const formValues: FormValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSTAKER,
                arbeidsgiverOrgnummer: '12345',
                riktigNarmesteLeder: YesOrNo.YES,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSTAKER,
                arbeidsgiverOrgnummer: '12345',
                riktigNarmesteLeder: YesOrNo.YES,
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for arbeidstaker uten egenmeldingsdager', () => {
            const formValues: FormValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSTAKER,
                arbeidsgiverOrgnummer: '12345',
                riktigNarmesteLeder: YesOrNo.YES,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: [
                    {
                        harPerioder: YesOrNo.NO,
                        datoer: null,
                        hasClickedVidere: true,
                    },
                ],
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSTAKER,
                arbeidsgiverOrgnummer: '12345',
                riktigNarmesteLeder: YesOrNo.YES,
                harEgenmeldingsdager: YesOrNo.NO,
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for arbeidstaker uten egenmeldingsdager, selv om listen har egenmeldingsdager', () => {
            const formValues: FormValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSTAKER,
                arbeidsgiverOrgnummer: '12345',
                riktigNarmesteLeder: YesOrNo.YES,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: [
                    {
                        harPerioder: YesOrNo.NO,
                        datoer: null,
                        hasClickedVidere: true,
                    },
                    {
                        harPerioder: YesOrNo.YES,
                        datoer: [toDate('2023-09-05'), toDate('2023-09-06')],
                        hasClickedVidere: true,
                    },
                ],
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSTAKER,
                arbeidsgiverOrgnummer: '12345',
                riktigNarmesteLeder: YesOrNo.YES,
                harEgenmeldingsdager: YesOrNo.NO,
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for arbeidstaker med uriktigeOpplysninger', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.NO,
                uriktigeOpplysninger: [
                    UriktigeOpplysningerType.SYKMELDINGSGRAD_FOR_HOY,
                    UriktigeOpplysningerType.DIAGNOSE,
                ],
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSTAKER,
                arbeidsgiverOrgnummer: '67890',
                riktigNarmesteLeder: YesOrNo.NO,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.NO,
                uriktigeOpplysninger: [
                    UriktigeOpplysningerType.SYKMELDINGSGRAD_FOR_HOY,
                    UriktigeOpplysningerType.DIAGNOSE,
                ],
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSTAKER,
                arbeidsgiverOrgnummer: '67890',
                riktigNarmesteLeder: YesOrNo.NO,
            }

            expect(mapToValues).toEqual(expectValues)
        })
    })

    describe('FISKER', () => {
        it('skal mappe sykmelding for fisker med blad A på HYRE med egenmeldingsdager', () => {
            const formValues: FormValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.FISKER,
                arbeidsgiverOrgnummer: '12345',
                riktigNarmesteLeder: YesOrNo.YES,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: [
                    {
                        harPerioder: YesOrNo.YES,
                        datoer: [toDate('2023-09-05'), toDate('2023-09-06')],
                        hasClickedVidere: true,
                    },
                    {
                        harPerioder: YesOrNo.YES,
                        datoer: [toDate('2023-08-23')],
                        hasClickedVidere: true,
                    },
                    {
                        harPerioder: YesOrNo.NO,
                        datoer: [],
                        hasClickedVidere: null,
                    },
                ],
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: Blad.A,
                    lottOgHyre: LottOgHyre.HYRE,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.FISKER,
                arbeidsgiverOrgnummer: '12345',
                egenmeldingsdager: ['2023-09-05', '2023-09-06', '2023-08-23'],
                harEgenmeldingsdager: YesOrNo.YES,
                fisker: {
                    blad: SendSykmeldingBlad.A,
                    lottOgHyre: LottOgHyre.HYRE,
                },
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for fisker med blad A på LOTT (næringsdrivende med forsikringsspørsmål)', () => {
            const formValues: FormValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.FISKER,
                arbeidsgiverOrgnummer: '12345',
                riktigNarmesteLeder: YesOrNo.YES,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.YES,
                egenmeldingsperioder: [{ fom: toDate('2023-03-09'), tom: toDate('2023-03-12') }],
                harForsikring: YesOrNo.YES,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: Blad.A,
                    lottOgHyre: LottOgHyre.LOTT,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.FISKER,
                harForsikring: YesOrNo.YES,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.YES,
                fisker: {
                    blad: SendSykmeldingBlad.A,
                    lottOgHyre: LottOgHyre.LOTT,
                },
                egenmeldingsperioder: [
                    {
                        fom: '2023-03-09',
                        tom: '2023-03-12',
                    },
                ],
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for fisker med blad Ingen til blad A', () => {
            const formValues: FormValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.FISKER,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: Blad.Ingen,
                    lottOgHyre: LottOgHyre.HYRE,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.FISKER,
                arbeidsgiverOrgnummer: null,
                harEgenmeldingsdager: undefined,
                egenmeldingsdager: undefined,
                uriktigeOpplysninger: undefined,
                fisker: {
                    blad: SendSykmeldingBlad.A,
                    lottOgHyre: LottOgHyre.HYRE,
                },
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for fisker med blad Ingen på LOTT (næringsdrivende flyt)', () => {
            const formValues: FormValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.FISKER,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.YES,
                egenmeldingsperioder: [{ fom: toDate('2023-03-09'), tom: toDate('2023-03-12') }],
                harForsikring: YesOrNo.YES,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: Blad.Ingen,
                    lottOgHyre: LottOgHyre.LOTT,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.FISKER,
                harForsikring: YesOrNo.YES,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.YES,
                fisker: {
                    blad: SendSykmeldingBlad.A,
                    lottOgHyre: LottOgHyre.LOTT,
                },
                egenmeldingsperioder: [
                    {
                        fom: '2023-03-09',
                        tom: '2023-03-12',
                    },
                ],
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for fisker med blad B på LOTT (ingen ekstra spørsmål)', () => {
            const formValues: FormValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.FISKER,
                arbeidsgiverOrgnummer: '12345',
                riktigNarmesteLeder: YesOrNo.YES,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.YES,
                egenmeldingsperioder: [{ fom: toDate('2023-03-09'), tom: toDate('2023-03-12') }],
                harForsikring: YesOrNo.YES,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: Blad.B,
                    lottOgHyre: LottOgHyre.LOTT,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.FISKER,
                fisker: {
                    blad: SendSykmeldingBlad.B,
                    lottOgHyre: LottOgHyre.LOTT,
                },
            }

            expect(mapToValues).toEqual(expectValues)
        })

        const gamleSvar = {
            erOpplysningeneRiktige: YesOrNo.YES,
            uriktigeOpplysninger: null,
            arbeidssituasjon: ArbeidssituasjonType.FISKER,
            arbeidsgiverOrgnummer: '12345',
            riktigNarmesteLeder: YesOrNo.YES,
            sykFoerSykmeldingen: YesOrNo.YES,
            harBruktEgenmelding: YesOrNo.YES,
            egenmeldingsperioder: [{ fom: toDate('2023-03-09'), tom: toDate('2023-03-12') }],
            harForsikring: YesOrNo.YES,
            egenmeldingsdager: [
                {
                    harPerioder: YesOrNo.YES,
                    datoer: [toDate('2023-09-05')],
                    hasClickedVidere: true,
                },
            ],
            egenmeldingsdagerHitPrevious: null,
            arbeidsledig: null,
            erSykmeldtFraFlereArbeidsforhold: null,
        } satisfies Omit<FormValues, 'fisker'>

        it('skal ikke sende egenmeldingsdager, nærmeste leder eller næringsdrivende-svar for blad B på HYRE', () => {
            const mapToValues = mapToSendSykmeldingValues({
                ...gamleSvar,
                fisker: { blad: Blad.B, lottOgHyre: LottOgHyre.HYRE },
            })

            expect(mapToValues).toStrictEqual({
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: undefined,
                arbeidssituasjon: ArbeidssituasjonType.FISKER,
                arbeidsgiverOrgnummer: '12345',
                fisker: {
                    blad: SendSykmeldingBlad.B,
                    lottOgHyre: LottOgHyre.HYRE,
                },
            })
        })

        it.each([Blad.A, Blad.Ingen])(
            'skal sende egenmeldingsdager, men ikke nærmeste leder eller næringsdrivende-svar for blad %s på HYRE',
            (blad) => {
                const mapToValues = mapToSendSykmeldingValues({
                    ...gamleSvar,
                    fisker: { blad, lottOgHyre: LottOgHyre.HYRE },
                })

                expect(mapToValues).toStrictEqual({
                    erOpplysningeneRiktige: YesOrNo.YES,
                    uriktigeOpplysninger: undefined,
                    arbeidssituasjon: ArbeidssituasjonType.FISKER,
                    arbeidsgiverOrgnummer: '12345',
                    harEgenmeldingsdager: YesOrNo.YES,
                    egenmeldingsdager: ['2023-09-05'],
                    fisker: {
                        blad: SendSykmeldingBlad.A,
                        lottOgHyre: LottOgHyre.HYRE,
                    },
                })
            },
        )

        it('skal sende arbeidstaker-svar med egenmeldingsdager for blad A på BEGGE', () => {
            const mapToValues = mapToSendSykmeldingValues({
                ...gamleSvar,
                fisker: { blad: Blad.A, lottOgHyre: LottOgHyre.BEGGE },
            })

            expect(mapToValues).toStrictEqual({
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: undefined,
                arbeidssituasjon: ArbeidssituasjonType.FISKER,
                arbeidsgiverOrgnummer: '12345',
                harEgenmeldingsdager: YesOrNo.YES,
                egenmeldingsdager: ['2023-09-05'],
                fisker: {
                    blad: SendSykmeldingBlad.A,
                    lottOgHyre: LottOgHyre.BEGGE,
                },
            })
        })

        it('skal sende arbeidstaker-svar uten egenmeldingsdager for blad B på BEGGE', () => {
            const mapToValues = mapToSendSykmeldingValues({
                ...gamleSvar,
                fisker: { blad: Blad.B, lottOgHyre: LottOgHyre.BEGGE },
            })

            expect(mapToValues).toStrictEqual({
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: undefined,
                arbeidssituasjon: ArbeidssituasjonType.FISKER,
                arbeidsgiverOrgnummer: '12345',
                fisker: {
                    blad: SendSykmeldingBlad.B,
                    lottOgHyre: LottOgHyre.BEGGE,
                },
            })
        })

        it('skal ikke sende arbeidstaker-svar for blad A på LOTT', () => {
            const mapToValues = mapToSendSykmeldingValues({
                ...gamleSvar,
                fisker: { blad: Blad.A, lottOgHyre: LottOgHyre.LOTT },
            })

            expect(mapToValues).not.toHaveProperty('arbeidsgiverOrgnummer')
            expect(mapToValues).not.toHaveProperty('riktigNarmesteLeder')
            expect(mapToValues).not.toHaveProperty('harEgenmeldingsdager')
            expect(mapToValues).not.toHaveProperty('egenmeldingsdager')
        })
    })

    describe('FRILANSER eller NAERINGSDRIVENDE', () => {
        it('skal mappe sykmelding for frilanser med egenmeldingsperioder', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.FRILANSER,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.YES,
                egenmeldingsperioder: [{ fom: toDate('2023-03-09'), tom: toDate('2023-03-12') }],
                harForsikring: YesOrNo.YES,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.FRILANSER,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.YES,
                egenmeldingsperioder: [
                    {
                        fom: '2023-03-09',
                        tom: '2023-03-12',
                    },
                ],
                harForsikring: YesOrNo.YES,
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for frilanser uten egenmeldingsperioder', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.FRILANSER,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.NO,
                egenmeldingsperioder: [{ fom: null, tom: null }],
                harForsikring: YesOrNo.NO,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.FRILANSER,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.NO,
                harForsikring: YesOrNo.NO,
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for frilanser uten egenmeldingsperioder der man først svarer ja deretter nei', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.FRILANSER,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.NO,
                egenmeldingsperioder: [
                    { fom: toDate('2023-03-09'), tom: toDate('2023-03-12') },
                    { fom: null, tom: null },
                ],
                harForsikring: YesOrNo.NO,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.FRILANSER,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.NO,
                harForsikring: YesOrNo.NO,
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for næringsdrivende med uriktigeOpplysninger', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.NO,
                uriktigeOpplysninger: [UriktigeOpplysningerType.ANDRE_OPPLYSNINGER],
                arbeidssituasjon: ArbeidssituasjonType.NAERINGSDRIVENDE,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.NO,
                egenmeldingsperioder: null,
                harForsikring: YesOrNo.NO,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.NO,
                uriktigeOpplysninger: [UriktigeOpplysningerType.ANDRE_OPPLYSNINGER],
                arbeidssituasjon: ArbeidssituasjonType.NAERINGSDRIVENDE,
                sykFoerSykmeldingen: YesOrNo.YES,
                harBruktEgenmelding: YesOrNo.NO,
                harForsikring: YesOrNo.NO,
            }

            expect(mapToValues).toEqual(expectValues)
        })
    })

    describe('ARBEIDSLEDIG eller PERMITTERT', () => {
        it('skal mappe sykmelding for arbeidsledig med tidligere arbeidsgiver', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSLEDIG,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: {
                    arbeidsledigFraOrgnummer: '98989898',
                },
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSLEDIG,
                arbeidsledig: {
                    arbeidsledigFraOrgnummer: '98989898',
                },
            }

            expect(mapToValues).toEqual(expectValues)
        })
        it('skal mappe sykmelding for arbeidsledig uten tidligere arbeidsgiver', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSLEDIG,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSLEDIG,
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for arbeidsledig når skjemaverdi er "ingen"', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSLEDIG,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: {
                    arbeidsledigFraOrgnummer: 'ingen',
                },
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.ARBEIDSLEDIG,
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for permittert med tidligere arbeidsgiver', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.PERMITTERT,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: {
                    arbeidsledigFraOrgnummer: '12121212',
                },
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.PERMITTERT,
                arbeidsledig: {
                    arbeidsledigFraOrgnummer: '12121212',
                },
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for permittert uten tidligere arbeidsgiver', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: null,
                arbeidssituasjon: ArbeidssituasjonType.PERMITTERT,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: {
                    arbeidsledigFraOrgnummer: null,
                },
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.PERMITTERT,
            }

            expect(mapToValues).toEqual(expectValues)
        })
    })

    describe('ANNET', () => {
        it('skal mappe sykmelding for annet med uriktigeOpplysninger', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.NO,
                uriktigeOpplysninger: [UriktigeOpplysningerType.ANDRE_OPPLYSNINGER],
                arbeidssituasjon: ArbeidssituasjonType.ANNET,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.NO,
                uriktigeOpplysninger: [UriktigeOpplysningerType.ANDRE_OPPLYSNINGER],
                arbeidssituasjon: ArbeidssituasjonType.ANNET,
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal mappe sykmelding for annet med uriktigeOpplysninger når man først svarer nei, deretter endrer til ja', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: [UriktigeOpplysningerType.ANDRE_OPPLYSNINGER],
                arbeidssituasjon: ArbeidssituasjonType.ANNET,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                harBruktEgenmelding: null,
                sykFoerSykmeldingen: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.ANNET,
            }

            expect(mapToValues).toEqual(expectValues)
        })
    })

    describe('VERNEPLIKTIG', () => {
        it('skal mappe sykmelding for vernepliktig med uriktigeOpplysninger', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.NO,
                uriktigeOpplysninger: [UriktigeOpplysningerType.ANDRE_OPPLYSNINGER],
                arbeidssituasjon: ArbeidssituasjonType.VERNEPLIKTIG,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.NO,
                uriktigeOpplysninger: [UriktigeOpplysningerType.ANDRE_OPPLYSNINGER],
                arbeidssituasjon: ArbeidssituasjonType.VERNEPLIKTIG,
            }

            expect(mapToValues).toEqual(expectValues)
        })

        it('skal ikke ta med uriktigeOpplysninger når man svarer ja', () => {
            const formValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                uriktigeOpplysninger: [UriktigeOpplysningerType.ANDRE_OPPLYSNINGER],
                arbeidssituasjon: ArbeidssituasjonType.VERNEPLIKTIG,
                arbeidsgiverOrgnummer: null,
                riktigNarmesteLeder: null,
                sykFoerSykmeldingen: null,
                harBruktEgenmelding: null,
                egenmeldingsperioder: null,
                harForsikring: null,
                egenmeldingsdager: null,
                egenmeldingsdagerHitPrevious: null,
                fisker: {
                    blad: null,
                    lottOgHyre: null,
                },
                arbeidsledig: null,
                erSykmeldtFraFlereArbeidsforhold: null,
            }

            const mapToValues = mapToSendSykmeldingValues(formValues)
            const expectValues: SendSykmeldingValues = {
                erOpplysningeneRiktige: YesOrNo.YES,
                arbeidssituasjon: ArbeidssituasjonType.VERNEPLIKTIG,
            }

            expect(mapToValues).toEqual(expectValues)
        })
    })
})
