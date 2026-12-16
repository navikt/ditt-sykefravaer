import { beforeEach, describe, expect, it, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { FormProvider, useForm } from 'react-hook-form'
import { ReactElement } from 'react'

import { render, screen } from '../../../../../utils/test/testUtils'
import { logUmamiEvent } from '../../../../umami/umami'

import FiskerArbeidsgiverField from './FiskerArbeidsgiverField'

vi.mock('../../../../umami/umami', () => ({ logUmamiEvent: vi.fn() }))

const arbeidsgivere = [{ navn: 'Enkeltpersonforetak', orgnummer: '987654321', aktivtArbeidsforhold: true }]

function FiskerArbeidsgiverFieldInForm(): ReactElement {
    const form = useForm()
    return (
        <FormProvider {...form}>
            <FiskerArbeidsgiverField arbeidsgivere={arbeidsgivere} />
        </FormProvider>
    )
}

describe('FiskerArbeidsgiverField', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('sender ikke orgnummer til umami', async () => {
        render(<FiskerArbeidsgiverFieldInForm />)

        await userEvent.click(screen.getByRole('radio', { name: /Enkeltpersonforetak/ }))
        await userEvent.click(screen.getByRole('radio', { name: 'Riktig arbeidsgiver vises ikke her' }))

        expect(logUmamiEvent).toHaveBeenNthCalledWith(
            1,
            expect.objectContaining({ data: expect.objectContaining({ svar: 'valgt' }) }),
        )
        expect(logUmamiEvent).toHaveBeenNthCalledWith(
            2,
            expect.objectContaining({ data: expect.objectContaining({ svar: 'ikke-oppgitt' }) }),
        )
        expect(JSON.stringify(vi.mocked(logUmamiEvent).mock.calls)).not.toContain('987654321')
    })
})
