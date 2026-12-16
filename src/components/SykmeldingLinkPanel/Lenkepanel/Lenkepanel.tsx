import { ReactElement } from 'react'
import { BodyShort, LinkCard, Box, Tag, List } from '@navikt/ds-react'

import { getReadableSykmeldingLength, getSykmeldingTitle } from '../../../utils/sykmeldingUtils'
import { getDescription } from '../../../utils/periodeUtils'
import { Sykmelding } from '../../../types/sykmelding/sykmelding'

import LenkePanelTag from './LenkepanelEtikett'
import LenkepanelIcon from './LenkepanelIcon'

interface LenkepanelProps {
    sykmelding: Sykmelding
    nySykmelding: boolean
}

export default function Lenkepanel({ sykmelding, nySykmelding }: LenkepanelProps): ReactElement {
    const { status, behandlingsutfallStatus, arbeidsgiverNavn, id, papirsykmelding } = {
        status: sykmelding.sykmeldingStatus.statusEvent,
        behandlingsutfallStatus: sykmelding.behandlingsutfall.status,
        arbeidsgiverNavn: sykmelding.sykmeldingStatus.arbeidsgiver?.orgNavn ?? '',
        id: sykmelding.id,
        papirsykmelding: sykmelding.papirsykmelding ?? false,
    }
    const sykmeldingPeriod: string = getReadableSykmeldingLength(sykmelding)
    const [tagFarge, tagTekst] = LenkePanelTag(status, behandlingsutfallStatus) ?? []

    return (
        <LinkCard
            data-color={nySykmelding ? 'warning' : 'accent'}
            style={nySykmelding ? { backgroundColor: 'var(--ax-bg-moderateA)' } : { backgroundColor: 'transparent' }}
        >
            <Box asChild borderRadius="12" padding="space-8">
                <LinkCard.Icon>
                    <LenkepanelIcon behandlingsutfall={behandlingsutfallStatus} isPaper={papirsykmelding} />
                </LinkCard.Icon>
            </Box>
            <LinkCard.Title as={'h3'}>
                <LinkCard.Anchor href={`/sykmeldinger/${id}`}>{getSykmeldingTitle(sykmelding)}</LinkCard.Anchor>
            </LinkCard.Title>
            <LinkCard.Description>
                <BodyShort>{sykmeldingPeriod}</BodyShort>
                <List as={'ul'}>
                    {sykmelding.sykmeldingsperioder.map((periode, index) => (
                        <List.Item key={index}>{getDescription(periode, arbeidsgiverNavn)}</List.Item>
                    ))}
                </List>
            </LinkCard.Description>
            {tagFarge && !nySykmelding && (
                <LinkCard.Footer>
                    <Tag size="small" data-color={tagFarge}>
                        {tagTekst}
                    </Tag>
                </LinkCard.Footer>
            )}
        </LinkCard>
    )
}
