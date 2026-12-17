import { ReactElement } from 'react'
import { LinkCard, Box, Tag, List, BodyShort } from '@navikt/ds-react'
import { StethoscopeIcon } from '@navikt/aksel-icons'
import Link from 'next/link'

import { getSykmeldingTitle } from '../../../utils/sykmeldingUtils'
import { getDescription } from '../../../utils/periodeUtils'
import { Sykmelding } from '../../../types/sykmelding/sykmelding'
import LenkePanelTag from './LenkePanelTag'

interface LenkepanelProps {
    sykmelding: Sykmelding
    nySykmelding: boolean
}

export default function Lenkepanel({ sykmelding, nySykmelding }: LenkepanelProps): ReactElement {
    const { status, behandlingsutfallStatus, arbeidsgiverNavn, id } = {
        status: sykmelding.sykmeldingStatus.statusEvent,
        behandlingsutfallStatus: sykmelding.behandlingsutfall.status,
        arbeidsgiverNavn: sykmelding.sykmeldingStatus.arbeidsgiver?.orgNavn ?? '',
        id: sykmelding.id,
    }
    const [tagFarge, tagTekst] = LenkePanelTag(status, behandlingsutfallStatus) ?? [undefined, undefined]

    return (
        <LinkCard
            data-color={nySykmelding ? 'warning' : 'accent'}
            style={nySykmelding ? { backgroundColor: 'var(--ax-bg-moderateA)' } : { backgroundColor: 'transparent' }}
        >
            <Box asChild borderRadius="12" padding="space-8">
                <LinkCard.Icon>
                    <StethoscopeIcon title="a11y-title" fontSize="2.5rem" />
                </LinkCard.Icon>
            </Box>
            <LinkCard.Title as={'h3'}>
                <LinkCard.Anchor asChild>
                    <Link href={`/sykmeldinger/${id}`}>{getSykmeldingTitle(sykmelding)}</Link>
                </LinkCard.Anchor>
            </LinkCard.Title>
            <LinkCard.Description>
                {sykmelding.sykmeldingsperioder.length === 1 ? (
                    <BodyShort>{getDescription(sykmelding.sykmeldingsperioder[0], arbeidsgiverNavn)}</BodyShort>
                ) : (
                    <List as={'ul'}>
                        {sykmelding.sykmeldingsperioder.map((periode, index) => (
                            <List.Item key={index}>{getDescription(periode, arbeidsgiverNavn)}</List.Item>
                        ))}
                    </List>
                )}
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
