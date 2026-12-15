import { NextApiRequest, NextApiResponse } from 'next'

import { beskyttetApi } from '../../../auth/beskyttetApi'
import { proxyKallTilBackend } from '../../../proxy/backendproxy'
import { getServerEnv } from '../../../utils/env'

const tillatteApier = ['GET /api/v1/sykepenger/maxdate']

const handler = beskyttetApi(async (req: NextApiRequest, res: NextApiResponse) => {
    await proxyKallTilBackend({
        req,
        res,
        tillatteApier,
        backend: 'sykepengedager-informasjon',
        hostname: 'sykepengedager-informasjon.team-esyfo',
        backendClientId: getServerEnv().SYKEPENGEDAGER_INFORMASJON_CLIENT_ID,
        https: false,
        tillatteQueryParams: ['isoformat', 'testperson'],
    })
})

export const config = {
    api: {
        bodyParser: false,
        externalResolver: true,
    },
}

export default handler
