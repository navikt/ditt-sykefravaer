import { ReactElement } from 'react'
import { BodyShort, Detail } from '@navikt/ds-react'
import Alert from '../alert/Alert'

import { Behandlingsutfall, SykmeldingStatus } from '../../types/sykmelding/sykmelding'
import { toReadableDate } from '../../utils/dateUtils'

interface StatusBannerProps {
    sykmeldingStatus: SykmeldingStatus
    behandlingsutfall: Behandlingsutfall
    isEgenmeldingsKvittering?: boolean
    egenmeldt?: boolean | null
}

function StatusBanner({
    sykmeldingStatus,
    behandlingsutfall,
    isEgenmeldingsKvittering,
    egenmeldt = false,
}: StatusBannerProps): ReactElement | null {
    if (behandlingsutfall.status === 'INVALID') {
        if (sykmeldingStatus.statusEvent === 'BEKREFTET') {
            return (
                <Alert variant="info">
                    {`Du bekreftet at du har lest at sykmeldingen er avvist den ${toReadableDate(
                        sykmeldingStatus.timestamp,
                    )}`}
                </Alert>
            )
        }
    }

    if (sykmeldingStatus.statusEvent === 'SENDT') {
        return (
            <Alert variant="success" role="status">
                <BodyShort className="font-ax-bold mb-6">
                    {isEgenmeldingsKvittering
                        ? `Egenmeldingsdagene ble sendt til ${sykmeldingStatus.arbeidsgiver?.orgNavn}.`
                        : `Sykmeldingen ble sendt til ${sykmeldingStatus.arbeidsgiver?.orgNavn}.`}
                    {' Du finner den på Ditt sykefravær. Du får en melding fra oss hvis vi trenger noe mer fra deg.'}
                </BodyShort>
                <Detail>{'Sendt: ' + toReadableDate(sykmeldingStatus.timestamp)}</Detail>
            </Alert>
        )
    }

    if (sykmeldingStatus.statusEvent === 'BEKREFTET') {
        return (
            <Alert variant="success" role="status">
                <BodyShort className="font-ax-bold mb-6">
                    {egenmeldt ? 'Egenmeldingen ble sendt til Nav.' : 'Sykmeldingen ble sendt til Nav.'}
                    {' Du finner den på Ditt sykefravær. Du får en melding fra oss hvis vi trenger noe mer fra deg.'}
                </BodyShort>
                <Detail>{'Sendt: ' + toReadableDate(sykmeldingStatus.timestamp)}</Detail>
            </Alert>
        )
    }

    return null
}

export default StatusBanner
