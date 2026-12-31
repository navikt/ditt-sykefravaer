import { PropsWithChildren, ReactElement, useMemo, useState } from 'react'
import { BodyShort, Heading, List, Select } from '@navikt/ds-react'

import { sortSykmeldingerByArbeidsgiver, sykmeldingByDateAsc } from '../../utils/sykmeldingSortUtils'
import { Sykmelding } from '../../types/sykmelding/sykmelding'

import Lenkepanel from './Lenkepanel/Lenkepanel'
import styles from './SykmeldingLinkPanel.module.css'
import Alert from '../alert/Alert'

export enum SortBy {
    DATE = 'DATE',
    ARBEIDSGIVER = 'ARBEIDSGIVER',
}

interface LenkepanelContainerProps extends PropsWithChildren {
    sykmeldinger: Sykmelding[]
    type: 'NYE_SYKMELDINGER' | 'TIDLIGERE_SYKMELDINGER' | 'UNDER_BEHANDLING'
    title: string
    defaultSortBy?: SortBy
}

export default function SykmeldingLinkPanel({
    sykmeldinger,
    type,
    title,
    defaultSortBy = SortBy.DATE,
}: LenkepanelContainerProps): ReactElement | null {
    const [sortBy, setSortBy] = useState<SortBy>(defaultSortBy)
    const sykmeldingerSortedByArbeidsgiver = useMemo(() => sortSykmeldingerByArbeidsgiver(sykmeldinger), [sykmeldinger])

    const sykmeldingerSortedByDate = useMemo(() => {
        const sykmeldings = [...sykmeldinger].sort(sykmeldingByDateAsc).reverse()

        return type === 'NYE_SYKMELDINGER' ? sykmeldings.reverse() : sykmeldings
    }, [sykmeldinger, type])

    if (sykmeldinger.length === 0) {
        if (type === 'TIDLIGERE_SYKMELDINGER' || type === 'UNDER_BEHANDLING') {
            return null
        }

        if (type === 'NYE_SYKMELDINGER') {
            return (
                <>
                    <BodyShort className="my-8">
                        Du har ingen nye sykmeldinger
                        <Alert variant="error" role="status">
                            Vi har problemer med baksystemene for øyeblikket.
                        </Alert>
                    </BodyShort>
                </>
            )
        }
    }

    return (
        <section aria-labelledby={type} className={styles.lenkepanelContainer}>
            <header className={styles.lenkepanelContainerHeader}>
                <Heading size="medium" level="2" id={type}>
                    {title}
                </Heading>
                {type === 'TIDLIGERE_SYKMELDINGER' && (
                    <Select
                        value={sortBy}
                        label="Sorter etter"
                        onChange={(event) => setSortBy(event.target.value as SortBy)}
                    >
                        <option value={SortBy.DATE}>Dato</option>
                        <option value={SortBy.ARBEIDSGIVER}>Arbeidsgiver</option>
                    </Select>
                )}
            </header>
            <List as={'ol'} className={styles.lenkepanelContainerSykmeldinger}>
                {sortBy === SortBy.DATE &&
                    sykmeldingerSortedByDate.map((sykmelding, index) => (
                        <List.Item key={index}>
                            <Lenkepanel sykmelding={sykmelding} nySykmelding={type === 'NYE_SYKMELDINGER'} />
                        </List.Item>
                    ))}
                {sortBy === SortBy.ARBEIDSGIVER &&
                    sykmeldingerSortedByArbeidsgiver.map((sykmelding, index) => (
                        <List.Item key={index}>
                            <Lenkepanel sykmelding={sykmelding} nySykmelding={type === 'NYE_SYKMELDINGER'} />
                        </List.Item>
                    ))}
            </List>
        </section>
    )
}
