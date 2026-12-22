import { nyeSykmeldinger } from '../../src/data/mock/mock-db/scenarios/grunnleggende'
import { toReadableDatePeriod } from '../../src/utils/dateUtils'

import { gotoScenario } from '../utils/user-actions'
import { test, expect } from '../utils/fixtures'

test.describe('Sykmeldinger landingsside', () => {
    test('skal feile med feilmelding ved API-feil', async ({ page }) => {
        await gotoScenario('feilmelding')(page)

        await expect(page.locator('text=Vi har problemer med baksystemene for øyeblikket.')).toBeVisible()
    })

    test('skal ikke vise noen sykmeldinger', async ({ page }) => {
        await gotoScenario('ingenSykmeldinger')(page)

        await expect(page.locator('text=Du har ingen nye sykmeldinger')).toBeVisible()
    })

    test('skal bare vise nye sykmeldinger', async ({ page }) => {
        await gotoScenario('allTypeSykmelding')(page)

        await expect(page.locator('text=Du har ingen nye sykmeldinger')).toBeVisible()
        await expect(page.locator('text=Tidligere sykmeldinger')).toBeVisible()

        await expect(page.getByText('Sendt til Nav', { exact: true })).toBeVisible()
        await expect(page.getByText('Sendt til arbeidsgiver', { exact: true })).toBeVisible()
        await expect(page.getByText('Avbrutt av deg', { exact: true })).toBeVisible()
        await expect(page.getByText('Avvist av Nav', { exact: true })).toBeVisible()
        await expect(page.getByText('Utgått', { exact: true })).toBeVisible()
    })

    test('skal vise bare nye sykmeldinger, sortert stigende etter dato', async ({ page }) => {
        const [nyeste, eldste, mellomste] = nyeSykmeldinger().sykmeldinger

        await gotoScenario('nyeSykmeldinger')(page)

        const seksjon = page.getByRole('region', { name: 'Nye sykmeldinger' })
        const [eldstePeriode] = eldste.sykmeldingsperioder
        const [mellomstePeriode] = mellomste.sykmeldingsperioder
        const [nyestePeriode] = nyeste.sykmeldingsperioder

        await expect(seksjon.getByRole('link')).toHaveText([
            `Papirsykmelding for ${toReadableDatePeriod(eldstePeriode.fom, eldstePeriode.tom)}`,
            `Sykmelding for ${toReadableDatePeriod(mellomstePeriode.fom, mellomstePeriode.tom)}`,
            `Sykmelding for ${toReadableDatePeriod(nyestePeriode.fom, nyestePeriode.tom)}`,
        ])
    })

    test('skal vise under behandling i egen seksjon', async ({ page }) => {
        await gotoScenario('harUnderBehandling')(page)

        const behandlingSection = page.getByRole('region', { name: 'Under behandling' })
        const sykmeldingerList = behandlingSection.locator('a')

        await expect(sykmeldingerList).toHaveCount(1)
        await expect(sykmeldingerList.nth(0)).toHaveText('Sykmelding for 8. - 15. januar 2026')
    })

    test('skal vise nye og tidligere sykmeldinger', async ({ page }) => {
        await gotoScenario('normal')(page)

        const newSection = page.getByRole('region', { name: 'Nye sykmeldinger' })
        const previousSection = page.getByRole('region', { name: 'Tidligere sykmeldinger' })

        await expect(newSection.locator('a')).toHaveCount(1)
        await expect(previousSection.locator('a')).toHaveCount(2)
    })

    test('skal vise APEN men eldre enn 12 måneder sykmelding i tidligere-seksjonen', async ({ page }) => {
        await gotoScenario('apenMenGammelSykmelding')(page)

        await expect(page.locator('text=Du har ingen nye sykmeldinger')).toBeVisible()

        const previousSection = page.getByRole('region', { name: 'Tidligere sykmeldinger' })
        await expect(previousSection.locator('a')).toHaveCount(1)
    })

    test('skal ikke kaste feil ved mottak av AVVIST sykmelding med ugyldig data', async ({ page }) => {
        await gotoScenario('avvistData')(page)

        const newSection = page.getByRole('region', { name: 'Nye sykmeldinger' })
        await expect(newSection.getByText('Avvist av Nav', { exact: true })).toBeVisible()
    })
})
