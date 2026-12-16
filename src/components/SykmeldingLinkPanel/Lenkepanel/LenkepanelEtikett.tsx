import { RegelStatus, StatusEvent } from '../../../types/sykmelding/sykmelding'

type TagUtforming = [farge: 'warning' | 'danger' | 'success' | 'info', tekst: string]

export default function LenkePanelTag(status: StatusEvent, behandlingsutfall: RegelStatus): TagUtforming | null {
    switch (status) {
        case 'APEN':
            return ['warning', 'Avvist av Nav']
        case 'AVBRUTT':
            return ['danger', 'Avbrutt av deg']
        case 'SENDT':
            return ['success', 'Sendt til arbeidsgiver']
        case 'UTGATT':
            return ['info', 'Utgått']
        case 'BEKREFTET':
            if (behandlingsutfall === 'INVALID') {
                return ['warning', 'Avvist av Nav']
            } else {
                return ['success', 'Sendt til Nav']
            }
        default:
            return null
    }
}
