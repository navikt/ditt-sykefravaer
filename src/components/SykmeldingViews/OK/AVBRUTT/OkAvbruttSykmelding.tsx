import { ReactElement } from 'react'
import { Box, Button, Detail, Heading } from '@navikt/ds-react'
import Alert from '../../../alert/Alert'
import { PencilWritingIcon } from '@navikt/aksel-icons'

import { Sykmelding } from '../../../../types/sykmelding/sykmelding'
import { toReadableDate } from '../../../../utils/dateUtils'
import HintToNextOlderSykmelding from '../../../ForceOrder/HintToNextOlderSykmelding'
import SykmeldingSykmeldtSection from '../../../Sykmelding/SykmeldingerSykmeldt/SykmeldingSykmeldtSection'

interface OkAvbruttSykmeldingProps {
    sykmelding: Sykmelding
    reopen: () => void
}

function OkAvbruttSykmelding({ sykmelding, reopen }: OkAvbruttSykmeldingProps): ReactElement {
    return (
        <div className="sykmelding-container">
            <div className="mb-4">
                <Alert variant="info">
                    <Heading size="small" level="2">
                        {sykmelding.egenmeldt ? 'Egenmelding' : 'Sykmelding'}en ble avbrutt av deg
                    </Heading>
                    <Detail>{toReadableDate(sykmelding.sykmeldingStatus.timestamp)}</Detail>
                </Alert>
            </div>
            {!Boolean(sykmelding.egenmeldt) && (
                <div className="mb-8">
                    <div className="mb-4">
                        <Button
                            size="small"
                            variant="secondary"
                            onClick={() => {
                                reopen()
                            }}
                            icon={<PencilWritingIcon aria-hidden />}
                        >
                            GJØR UTFYLLINGEN PÅ NYTT
                        </Button>
                    </div>
                </div>
            )}
            <SykmeldingSykmeldtSection sykmelding={sykmelding} />

            <Box marginBlock="space-32 space-0">
                <HintToNextOlderSykmelding />
            </Box>
        </div>
    )
}

export default OkAvbruttSykmelding
