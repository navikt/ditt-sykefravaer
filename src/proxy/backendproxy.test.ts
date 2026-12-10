import { describe, expect, it } from 'vitest'

import { tillatteApier } from '../pages/api/narmesteleder/[[...path]]'

import { harKunTillatteQueryParams } from './backendproxy'

describe('narmesteleder-proxy', () => {
    it('har ingen nettleservendte stier med /internal, siden ingressen blokkerer dem', () => {
        expect(tillatteApier.length).toBeGreaterThan(0)
        tillatteApier.forEach((api) => expect(api).not.toContain('/internal'))
    })
})

describe('harKunTillatteQueryParams', () => {
    const sti = '/veilarboppfolging/api/v2/oppfolging'

    it('tillater alle query-parametere når ingen liste er satt', () => {
        expect(harKunTillatteQueryParams(`${sti}?aktorId=123`)).toBe(true)
    })

    it('tillater sti uten query og med tillatte parametere', () => {
        expect(harKunTillatteQueryParams(sti, ['testperson'])).toBe(true)
        expect(harKunTillatteQueryParams(`${sti}?testperson=frisk`, ['testperson'])).toBe(true)
    })

    it('avviser parametere som ikke er tillatt, også URL-enkodede', () => {
        expect(harKunTillatteQueryParams(`${sti}?aktorId=123`, ['testperson'])).toBe(false)
        expect(harKunTillatteQueryParams(`${sti}?fnr=123`, ['testperson'])).toBe(false)
        expect(harKunTillatteQueryParams(`${sti}?testperson=frisk&aktorId=123`, ['testperson'])).toBe(false)
        expect(harKunTillatteQueryParams(`${sti}?%61ktorId=123`, ['testperson'])).toBe(false)
        expect(harKunTillatteQueryParams(`${sti}?aktorId=123`, [])).toBe(false)
    })
})
