import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NextApiRequest, NextApiResponse } from 'next'
import { proxyApiRouteRequest } from '@navikt/next-api-proxy'

import { tillatteApier } from '../pages/api/narmesteleder/[[...path]]'

import { harKunTillatteQueryParams, proxyKallTilBackend } from './backendproxy'

vi.mock('@navikt/next-api-proxy', () => ({ proxyApiRouteRequest: vi.fn() }))
vi.mock('@navikt/oasis', () => ({ requestOboToken: vi.fn().mockResolvedValue({ ok: true, token: 'tokenx' }) }))

describe('narmesteleder-proxy', () => {
    it('har ingen nettleservendte stier med /internal, siden ingressen blokkerer dem', () => {
        expect(tillatteApier.length).toBeGreaterThan(0)
        tillatteApier.forEach((api) => expect(api).not.toContain('/internal'))
    })
})

describe('harKunTillatteQueryParams', () => {
    const sti = '/veilarboppfolging/api/v2/oppfolging'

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

describe('proxyKallTilBackend', () => {
    const lagRes = () => {
        const res = { status: vi.fn(), send: vi.fn() }
        res.status.mockReturnValue(res)
        return res as unknown as NextApiResponse & typeof res
    }

    const kall = (url: string, res: NextApiResponse) =>
        proxyKallTilBackend({
            req: { url, method: 'GET', headers: { authorization: 'Bearer idporten' } } as NextApiRequest,
            res,
            tillatteApier: ['GET /api/v1/sykmeldinger'],
            backend: 'flex-sykmeldinger-backend',
            hostname: 'flex-sykmeldinger-backend',
            backendClientId: 'client-id',
            https: false,
            tillatteQueryParams: ['kunApen', 'testperson'],
        })

    beforeEach(() => vi.mocked(proxyApiRouteRequest).mockClear())

    it('avviser kall med query-parametere utenfor listen uten å kalle backend', async () => {
        const res = lagRes()
        await kall('/api/flex-sykmeldinger-backend/api/v1/sykmeldinger?fnr=12345678910', res)

        expect(res.status).toHaveBeenCalledWith(404)
        expect(proxyApiRouteRequest).not.toHaveBeenCalled()
    })

    it('videresender kall med tillatte query-parametere', async () => {
        const res = lagRes()
        await kall('/api/flex-sykmeldinger-backend/api/v1/sykmeldinger?kunApen=true', res)

        expect(res.status).not.toHaveBeenCalled()
        expect(proxyApiRouteRequest).toHaveBeenCalledWith(
            expect.objectContaining({ path: '/api/v1/sykmeldinger?kunApen=true', bearerToken: 'tokenx' }),
        )
    })
})
