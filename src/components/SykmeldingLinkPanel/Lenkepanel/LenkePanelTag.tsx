import { RegelStatus, StatusEvent } from '../../../types/sykmelding/sykmelding'

type TagUtforming = [farge: 'warning' | 'danger' | 'success' | 'info', tekst: string]

export default function LenkePanelTag(status: StatusEvent, behandlingsutfall: RegelStatus): TagUtforming | null {
    switch (status) {
        case 'AVBRUTT':
            return ['danger', 'Avbrutt av deg']
        case 'SENDT':
            return ['success', 'Sendt til arbeidsgiver']
        case 'UTGATT':
            return ['info', 'Utgått']
        case 'APEN':
            return behandlingsutfall === 'INVALID' ? ['warning', 'Avvist av Nav'] : null
        case 'BEKREFTET':
            return behandlingsutfall === 'INVALID' ? ['warning', 'Avvist av Nav'] : ['success', 'Sendt til Nav']
        default:
            return null
    }
}
