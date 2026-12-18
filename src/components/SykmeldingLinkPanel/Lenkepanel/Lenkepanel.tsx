import { ReactElement } from 'react'
import { LinkCard, Box, Tag, List, BodyShort } from '@navikt/ds-react'
import Link from 'next/link'
import LenkepanelIkon from './LenkePanelIkon'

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
    const avslaattSykmelding = tagFarge === 'warning'
    const visTag = tagFarge && (!nySykmelding || avslaattSykmelding)

    return (
        <LinkCard
            data-color={nySykmelding ? 'warning' : 'accent'}
            style={{ backgroundColor: nySykmelding ? 'rgb(255 164 0 / 12%)' : 'transparent' }}
        >
            <Box asChild borderRadius="12" padding="space-8">
                <LinkCard.Icon>{LenkepanelIkon(nySykmelding, avslaattSykmelding)}</LinkCard.Icon>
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
            {visTag && (
                <LinkCard.Footer>
                    <Tag size="small" data-color={tagFarge}>
                        {tagTekst}
                    </Tag>
                </LinkCard.Footer>
            )}
        </LinkCard>
    )
}
