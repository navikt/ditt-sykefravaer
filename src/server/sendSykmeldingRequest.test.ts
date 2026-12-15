import { Readable } from 'node:stream'

import { logger } from '@navikt/next-logger'
import type { NextApiRequest, NextApiResponse } from 'next'
import { expect, it, vi } from 'vitest'

import { sendSykmeldingHandler } from '../pages/api/flex-sykmeldinger-backend/SendSykmeldingRequest'

vi.mock('@navikt/next-logger', () => ({
    logger: { error: vi.fn() },
}))

vi.mock('@navikt/oasis', () => ({
    requestOboToken: vi.fn().mockResolvedValue({ ok: true, token: 'testtoken' }),
}))

vi.mock('../utils/env', () => ({
    getServerEnv: () => ({ FLEX_SYKMELDINGER_BACKEND_CLIENT_ID: 'test-klient' }),
}))

it('returnerer 400 og logger kun feilmelding ved parsing av ugyldig JSON', async () => {
    const forespørsel = Object.assign(Readable.from(['ugyldig testinnhold']), {
        method: 'POST',
        headers: { authorization: 'Bearer testtoken' },
        query: {},
    }) as unknown as NextApiRequest
    const json = vi.fn()
    const status = vi.fn().mockReturnValue({ json })
    const respons = { status } as unknown as NextApiResponse

    await sendSykmeldingHandler(forespørsel, respons, 'test-id')

    expect(status).toHaveBeenCalledWith(400)
    expect(json).toHaveBeenCalledWith({ error: 'Invalid JSON in request body' })
    expect(logger.error).toHaveBeenNthCalledWith(1, 'Kunne ikke parse JSON i forespørselen')
})
